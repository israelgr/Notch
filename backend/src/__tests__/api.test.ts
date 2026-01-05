import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import controller from '../controller';
import { Conversation } from '../models/Conversation';

// Mock OpenAI service
jest.mock('../services/openai', () => ({
    getChatCompletion: jest.fn().mockResolvedValue('Hello! This is a test response. 🌟'),
    analyzeSentiment: jest.fn().mockResolvedValue(75),
}));

const app = express();
app.use(express.json());
app.use(controller);

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

beforeEach(async () => {
    await Conversation.deleteMany({});
});

describe('Conversations API', () => {
    describe('GET /healthCheck', () => {
        it('should return Hello world!', async () => {
            const res = await request(app).get('/healthCheck');
            expect(res.status).toBe(200);
            expect(res.text).toBe('Hello world!');
        });
    });

    describe('POST /conversations', () => {
        it('should create a new conversation', async () => {
            const res = await request(app)
                .post('/conversations')
                .send({ title: 'Test Conversation' });

            expect(res.status).toBe(201);
            expect(res.body).toHaveProperty('id');
            expect(res.body.title).toBe('Test Conversation');
            expect(res.body.messages).toEqual([]);
        });

        it('should create conversation with default title if not provided', async () => {
            const res = await request(app)
                .post('/conversations')
                .send({});

            expect(res.status).toBe(201);
            expect(res.body.title).toBe('New Conversation');
        });
    });

    describe('GET /conversations', () => {
        it('should list all conversations', async () => {
            await Conversation.create({ title: 'Conv 1' });
            await Conversation.create({ title: 'Conv 2' });

            const res = await request(app).get('/conversations');

            expect(res.status).toBe(200);
            expect(res.body).toHaveLength(2);
            expect(res.body[0]).toHaveProperty('id');
            expect(res.body[0]).toHaveProperty('title');
        });

        it('should return empty array when no conversations', async () => {
            const res = await request(app).get('/conversations');

            expect(res.status).toBe(200);
            expect(res.body).toEqual([]);
        });
    });

    describe('GET /conversations/:id', () => {
        it('should return conversation with messages', async () => {
            const conv = await Conversation.create({
                title: 'Test Conv',
                messages: [
                    { content: 'Hello', role: 'user', timestamp: new Date() },
                    { content: 'Hi there! 🌟', role: 'assistant', timestamp: new Date() },
                ],
            });

            const res = await request(app).get(`/conversations/${conv._id}`);

            expect(res.status).toBe(200);
            expect(res.body.title).toBe('Test Conv');
            expect(res.body.messages).toHaveLength(2);
        });

        it('should return 404 for non-existent conversation', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/conversations/${fakeId}`);

            expect(res.status).toBe(404);
            expect(res.body.error).toBe('Conversation not found');
        });
    });

    describe('DELETE /conversations/:id', () => {
        it('should delete a conversation', async () => {
            const conv = await Conversation.create({ title: 'To Delete' });

            const res = await request(app).delete(`/conversations/${conv._id}`);

            expect(res.status).toBe(204);

            const found = await Conversation.findById(conv._id);
            expect(found).toBeNull();
        });

        it('should return 404 for non-existent conversation', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).delete(`/conversations/${fakeId}`);

            expect(res.status).toBe(404);
        });
    });

    describe('POST /conversations/:id/messages', () => {
        it('should send message and receive AI response', async () => {
            const conv = await Conversation.create({ title: 'Chat Conv' });

            const res = await request(app)
                .post(`/conversations/${conv._id}/messages`)
                .send({ content: 'Hello AI!' });

            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('userMessage');
            expect(res.body).toHaveProperty('assistantMessage');
            expect(res.body).toHaveProperty('sentiment');
            expect(res.body.userMessage.content).toBe('Hello AI!');
            expect(res.body.userMessage.role).toBe('user');
            expect(res.body.assistantMessage.role).toBe('assistant');
            expect(res.body.sentiment).toBe(75);
        });

        it('should update conversation title from first message', async () => {
            const conv = await Conversation.create({ title: 'New Conversation' });

            await request(app)
                .post(`/conversations/${conv._id}/messages`)
                .send({ content: 'My first message here' });

            const updated = await Conversation.findById(conv._id);
            expect(updated?.title).toBe('My first message here');
        });

        it('should return 400 for empty message', async () => {
            const conv = await Conversation.create({ title: 'Test' });

            const res = await request(app)
                .post(`/conversations/${conv._id}/messages`)
                .send({ content: '' });

            expect(res.status).toBe(400);
        });

        it('should return 404 for non-existent conversation', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app)
                .post(`/conversations/${fakeId}/messages`)
                .send({ content: 'Hello' });

            expect(res.status).toBe(404);
        });
    });
});
