// =============================================================================
// Shared TypeScript Types
// =============================================================================

// Message types
export type MessageRole = 'user' | 'assistant';

export type MessageStatus = 'sending' | 'sent' | 'failed';

export interface Message {
  id: string;
  content: string;
  role: MessageRole;
  timestamp: string;
  status?: MessageStatus;
}

// Conversation types
export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

export interface ConversationSummary {
  id: string;
  title: string;
  createdAt?: string;  // Optional - not returned in list endpoint
  updatedAt: string;
}

// API Response types
export interface SendMessageResponse {
  userMessage: Message;
  assistantMessage: Message;
  sentimentScore: number;
}

export interface CreateConversationResponse {
  conversation: Conversation;
}

// UI State types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

// Component prop types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Form types
export interface FormFieldError {
  field: string;
  message: string;
}

// Toast types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

// Keyboard shortcut types
export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
  handler: () => void;
  description: string;
}
