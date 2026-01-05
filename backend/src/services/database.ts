import mongoose from 'mongoose';
import { config } from '../config';

export async function connectDatabase(): Promise<void> {
    try {
        await mongoose.connect(config.MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        throw error;
    }
}

export async function disconnectDatabase(): Promise<void> {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
}
