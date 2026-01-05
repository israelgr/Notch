export interface IMessage {
    id: string;
    content: string;
    role: 'user' | 'assistant';
    timestamp: Date;
}

export interface IConversation {
    id: string;
    title: string;
    messages: IMessage[];
    createdAt: Date;
    updatedAt: Date;
}

export interface IConversationListItem {
    id: string;
    title: string;
    lastMessage?: string;
    updatedAt: Date;
}

export interface SendMessageResponse {
    userMessage: IMessage;
    assistantMessage: IMessage;
    sentiment: number;
}
