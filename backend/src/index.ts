import corsMiddleware from 'cors';
import express from 'express';
import { json } from 'body-parser';
import controller from './controller';
import { config } from './config';
import { connectDatabase } from './services/database';

const port = config.PORT;

const allowedOrigins = process.env['ALLOWED_ORIGINS']?.split(',') || [
    'http://localhost:5173',  // Vite dev server
    'http://localhost:3000',
];

const app = express();
app.use(corsMiddleware({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'DELETE'],
}));
app.use(json({ limit: '100kb' }));
app.use(controller);

async function start() {
    try {
        await connectDatabase();
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

start();
