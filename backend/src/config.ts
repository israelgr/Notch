import fs from 'node:fs';
import dotenv from 'dotenv';
import { z } from "zod";

const configFile = fs.readFileSync('local.env').toString();
const configUnparsed = dotenv.parse(configFile);

const configSchema = z.object({
    PORT: z.number({ coerce: true }),
    OPENAI_API_KEY: z.string().min(1, "OpenAI API key is required"),
    MONGODB_URI: z.string().min(1, "MongoDB URI is required"),
});

export const config = configSchema.parse(configUnparsed);
