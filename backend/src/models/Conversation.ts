import mongoose, { Schema, Document } from 'mongoose';

export interface IMessageDoc {
    content: string;
    role: 'user' | 'assistant';
    timestamp: Date;
}

export interface IConversationDoc extends Document {
    title: string;
    messages: IMessageDoc[];
    createdAt: Date;
    updatedAt: Date;
}

const MessageSchema = new Schema<IMessageDoc>({
    content: { type: String, required: true },
    role: { type: String, enum: ['user', 'assistant'], required: true },
    timestamp: { type: Date, default: Date.now }
}, { _id: true });

const ConversationSchema = new Schema<IConversationDoc>({
    title: { type: String, default: 'New Conversation' },
    messages: [MessageSchema],
}, {
    timestamps: true
});

export const Conversation = mongoose.model<IConversationDoc>('Conversation', ConversationSchema);
