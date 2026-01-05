import express, { Request, Response } from "express";
import { z } from "zod";
import mongoose from "mongoose";
import { Conversation } from "../models/Conversation";
import { getChatCompletion, analyzeSentiment } from "../services/openai";
import { IConversationListItem, IMessage, SendMessageResponse } from "../types";

function isValidObjectId(id: string | undefined): id is string {
    return !!id && mongoose.Types.ObjectId.isValid(id);
}

const router = express.Router();

router.get('/healthCheck', (_req: Request, res: Response) => {
    res.send('Hello world!');
});

router.get('/conversations', async (_req: Request, res: Response) => {
    try {
        const conversations = await Conversation.find()
            .sort({ updatedAt: -1 })
            .select('title messages updatedAt');

        const list: IConversationListItem[] = conversations.map(c => {
            const lastMsg = c.messages[c.messages.length - 1];
            return {
                id: c._id.toString(),
                title: c.title,
                lastMessage: lastMsg ? lastMsg.content.slice(0, 100) : undefined,
                updatedAt: c.updatedAt,
            };
        });

        res.json(list);
    } catch (error) {
        console.error('Error fetching conversations:', error);
        res.status(500).json({ error: 'Failed to fetch conversations' });
    }
});

const createConversationSchema = z.object({
    title: z.string().optional(),
});

router.post('/conversations', async (req: Request, res: Response) => {
    try {
        const parsed = createConversationSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({ error: parsed.error.errors });
            return;
        }

        const conversation = new Conversation({
            title: parsed.data.title || 'New Conversation',
            messages: [],
        });

        await conversation.save();

        res.status(201).json({
            id: conversation._id.toString(),
            title: conversation.title,
            messages: [],
            createdAt: conversation.createdAt,
            updatedAt: conversation.updatedAt,
        });
    } catch (error) {
        console.error('Error creating conversation:', error);
        res.status(500).json({ error: 'Failed to create conversation' });
    }
});

router.get('/conversations/:id', async (req: Request, res: Response) => {
    try {
        const id = req.params['id'];
        if (!isValidObjectId(id)) {
            res.status(400).json({ error: 'Invalid conversation ID' });
            return;
        }

        const conversation = await Conversation.findById(id);

        if (!conversation) {
            res.status(404).json({ error: 'Conversation not found' });
            return;
        }

        const messages: IMessage[] = conversation.messages.map(m => ({
            id: (m as any)._id.toString(),
            content: m.content,
            role: m.role,
            timestamp: m.timestamp,
        }));

        res.json({
            id: conversation._id.toString(),
            title: conversation.title,
            messages,
            createdAt: conversation.createdAt,
            updatedAt: conversation.updatedAt,
        });
    } catch (error) {
        console.error('Error fetching conversation:', error);
        res.status(500).json({ error: 'Failed to fetch conversation' });
    }
});

router.delete('/conversations/:id', async (req: Request, res: Response) => {
    try {
        const id = req.params['id'];
        if (!isValidObjectId(id)) {
            res.status(400).json({ error: 'Invalid conversation ID' });
            return;
        }

        const result = await Conversation.findByIdAndDelete(id);

        if (!result) {
            res.status(404).json({ error: 'Conversation not found' });
            return;
        }

        res.status(204).send();
    } catch (error) {
        console.error('Error deleting conversation:', error);
        res.status(500).json({ error: 'Failed to delete conversation' });
    }
});

const sendMessageSchema = z.object({
    content: z.string().min(1, "Message content is required"),
});

router.post('/conversations/:id/messages', async (req: Request, res: Response) => {
    try {
        const id = req.params['id'];
        if (!isValidObjectId(id)) {
            res.status(400).json({ error: 'Invalid conversation ID' });
            return;
        }

        const parsed = sendMessageSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({ error: parsed.error.errors });
            return;
        }

        const conversation = await Conversation.findById(id);

        if (!conversation) {
            res.status(404).json({ error: 'Conversation not found' });
            return;
        }

        const userMessage = {
            content: parsed.data.content,
            role: 'user' as const,
            timestamp: new Date(),
        };
        conversation.messages.push(userMessage);

        if (conversation.messages.length === 1) {
            const titlePreview = parsed.data.content.slice(0, 50);
            conversation.title = titlePreview + (parsed.data.content.length > 50 ? '...' : '');
        }

        const [aiResponse, sentiment] = await Promise.all([
            getChatCompletion(conversation.messages),
            analyzeSentiment(parsed.data.content),
        ]);

        console.log('━'.repeat(50));
        console.log(`[Sentiment Analysis] Score: ${sentiment}/100`);
        console.log(`  Message: "${parsed.data.content.slice(0, 100)}${parsed.data.content.length > 100 ? '...' : ''}"`);
        console.log('━'.repeat(50));

        const assistantMessage = {
            content: aiResponse,
            role: 'assistant' as const,
            timestamp: new Date(),
        };
        conversation.messages.push(assistantMessage);

        await conversation.save();

        const savedMessages = conversation.messages;
        const userMsgSaved = savedMessages[savedMessages.length - 2]!;
        const assistantMsgSaved = savedMessages[savedMessages.length - 1]!;

        const response: SendMessageResponse = {
            userMessage: {
                id: (userMsgSaved as any)._id.toString(),
                content: userMsgSaved.content,
                role: userMsgSaved.role,
                timestamp: userMsgSaved.timestamp,
            },
            assistantMessage: {
                id: (assistantMsgSaved as any)._id.toString(),
                content: assistantMsgSaved.content,
                role: assistantMsgSaved.role,
                timestamp: assistantMsgSaved.timestamp,
            },
            sentiment,
        };

        res.json(response);
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

export default router;
