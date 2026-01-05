import OpenAI from 'openai';
import { config } from '../config';
import { IMessageDoc } from '../models/Conversation';

const openai = new OpenAI({
    apiKey: config.OPENAI_API_KEY,
    timeout: 30000, // 30 seconds
    maxRetries: 2,
});

const SYSTEM_PROMPT = `You are a helpful, friendly AI assistant for Notch Chat.
IMPORTANT: You MUST end every single response with a DIFFERENT emoji signature.
Never use the same emoji twice in a row. Choose from a wide variety of emojis
(animals, objects, nature, expressions, food, sports, etc.) to sign off your messages.
Example endings: "...happy to help! 🌟" or "...let me know! 🦋" or "...great question! 🎨"
Be concise, helpful, and friendly.`;

export async function getChatCompletion(messages: IMessageDoc[]): Promise<string> {
    try {
        const openAIMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map(m => ({
                role: m.role as 'user' | 'assistant',
                content: m.content,
            })),
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: openAIMessages,
            max_tokens: 1000,
            temperature: 0.7,
        });

        return completion.choices[0]?.message?.content || 'I could not generate a response. 🤔';
    } catch (error) {
        console.error('[OpenAI] Chat completion failed:', error);
        throw new Error('Failed to get AI response. Please try again.');
    }
}

export async function analyzeSentiment(userMessage: string): Promise<number> {
    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are a sentiment analysis tool. Analyze the sentiment of user messages and report a score.',
                },
                {
                    role: 'user',
                    content: userMessage,
                },
            ],
            tools: [
                {
                    type: 'function',
                    function: {
                        name: 'report_sentiment',
                        description: 'Report the sentiment score of the user message',
                        parameters: {
                            type: 'object',
                            properties: {
                                sentiment_score: {
                                    type: 'number',
                                    description: 'Sentiment score from 0-100 where 0 is very negative and 100 is very positive',
                                },
                                reasoning: {
                                    type: 'string',
                                    description: 'Brief explanation for the sentiment score',
                                },
                            },
                            required: ['sentiment_score'],
                        },
                    },
                },
            ],
            tool_choice: { type: 'function', function: { name: 'report_sentiment' } },
        });

        const toolCall = completion.choices[0]?.message?.tool_calls?.[0];
        if (toolCall && 'function' in toolCall && toolCall.function.name === 'report_sentiment') {
            let args;
            try {
                args = JSON.parse(toolCall.function.arguments);
            } catch {
                console.error('[OpenAI] Failed to parse sentiment function arguments');
                return 50; // Return neutral sentiment on parse failure
            }
            const score = Math.min(100, Math.max(0, Math.round(args.sentiment_score)));
            return score;
        }

        return 50; // Default neutral sentiment
    } catch (error) {
        console.error('[OpenAI] Sentiment analysis failed:', error);
        return 50; // Return neutral sentiment on API failure
    }
}
