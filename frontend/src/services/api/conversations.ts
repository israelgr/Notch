import { apiClient, APIError } from './client';
import type {
  Conversation,
  ConversationSummary,
  SendMessageResponse,
} from '../../types';

export async function fetchConversations(): Promise<ConversationSummary[]> {
  return apiClient.get<ConversationSummary[]>('/conversations');
}

export async function fetchConversation(id: string): Promise<Conversation> {
  return apiClient.get<Conversation>(`/conversations/${id}`);
}

export async function createConversation(): Promise<Conversation> {
  return apiClient.post<Conversation>('/conversations');
}

export async function deleteConversation(id: string): Promise<void> {
  return apiClient.delete(`/conversations/${id}`);
}

export async function sendMessage(
  conversationId: string,
  content: string
): Promise<SendMessageResponse> {
  return apiClient.post<SendMessageResponse>(
    `/conversations/${conversationId}/messages`,
    { content }
  );
}

export async function healthCheck(): Promise<{ status: string }> {
  return apiClient.get('/healthCheck');
}

export { APIError };
