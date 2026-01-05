import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { AppLayout } from './components/layout/AppLayout';
import { Sidebar } from './components/features/sidebar/Sidebar';
import { ChatArea } from './components/features/chat/ChatArea';
import { WelcomeScreen } from './components/pages/WelcomeScreen';
import { useKeyboardShortcuts } from './hooks';
import {
  fetchConversations,
  fetchConversation,
  createConversation,
  deleteConversation,
  sendMessage,
  APIError,
} from './services/api';
import { generateConversationTitle } from './utils/formatters';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from './utils/constants';
import type { Message, ConversationSummary, LoadingState } from './types';

function App() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [conversationsLoading, setConversationsLoading] = useState(true);

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationTitle, setConversationTitle] = useState('');
  const [conversationLoadingState, setConversationLoadingState] = useState<LoadingState>('idle');
  const [conversationError, setConversationError] = useState<string | null>(null);

  const [isSending, setIsSending] = useState(false);

  const loadConversations = useCallback(async () => {
    try {
      setConversationsLoading(true);
      const convs = await fetchConversations();
      setConversations(convs);
    } catch (error) {
      const message = error instanceof APIError ? error.message : ERROR_MESSAGES.UNKNOWN_ERROR;
      toast.error(message);
    } finally {
      setConversationsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const loadConversation = useCallback(async (id: string) => {
    try {
      setConversationLoadingState('loading');
      setConversationError(null);
      const conv = await fetchConversation(id);
      setMessages(conv.messages);
      setConversationTitle(conv.title);
      setActiveConversationId(id);
      setConversationLoadingState('success');
    } catch (error) {
      const message = error instanceof APIError ? error.message : ERROR_MESSAGES.LOAD_FAILED;
      setConversationError(message);
      setConversationLoadingState('error');
    }
  }, []);

  const handleNewConversation = useCallback(async () => {
    try {
      const conv = await createConversation();
      setConversations(prev => [
        { id: conv.id, title: conv.title, createdAt: conv.createdAt, updatedAt: conv.updatedAt },
        ...prev,
      ]);
      setActiveConversationId(conv.id);
      setMessages([]);
      setConversationTitle(conv.title);
      setConversationLoadingState('success');
      toast.success(SUCCESS_MESSAGES.CONVERSATION_CREATED);
    } catch (error) {
      const message = error instanceof APIError ? error.message : ERROR_MESSAGES.CREATE_FAILED;
      toast.error(message);
    }
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    if (id !== activeConversationId) {
      loadConversation(id);
    }
  }, [activeConversationId, loadConversation]);

  const handleDeleteConversation = useCallback(async (id: string) => {
    try {
      await deleteConversation(id);
      setConversations(prev => prev.filter(c => c.id !== id));

      if (activeConversationId === id) {
        setActiveConversationId(null);
        setMessages([]);
        setConversationTitle('');
        setConversationLoadingState('idle');
      }

      toast.success(SUCCESS_MESSAGES.CONVERSATION_DELETED);
    } catch (error) {
      const message = error instanceof APIError ? error.message : ERROR_MESSAGES.DELETE_FAILED;
      toast.error(message);
      throw error; // Re-throw to handle in UI
    }
  }, [activeConversationId]);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!activeConversationId) return;

    setIsSending(true);

    // Optimistically add user message
    const tempId = `temp-${Date.now()}`;
    const tempUserMessage: Message = {
      id: tempId,
      content,
      role: 'user',
      timestamp: new Date().toISOString(),
      status: 'sending',
    };
    setMessages(prev => [...prev, tempUserMessage]);

    try {
      const response = await sendMessage(activeConversationId, content);

      // Replace temp message with actual messages
      setMessages(prev => [
        ...prev.filter(m => m.id !== tempId),
        { ...response.userMessage, status: 'sent' as const },
        response.assistantMessage,
      ]);

      // Update conversation title from first message if it's the default
      if (messages.length === 0) {
        const newTitle = generateConversationTitle(content);
        setConversationTitle(newTitle);
        // Update in the list
        setConversations(prev =>
          prev.map(c =>
            c.id === activeConversationId ? { ...c, title: newTitle } : c
          )
        );
      }

      // Refresh conversation list to update order
      await loadConversations();
    } catch (error) {
      // Mark message as failed
      setMessages(prev =>
        prev.map(m =>
          m.id === tempId ? { ...m, status: 'failed' as const } : m
        )
      );
      const message = error instanceof APIError ? error.message : ERROR_MESSAGES.SEND_FAILED;
      toast.error(message);
    } finally {
      setIsSending(false);
    }
  }, [activeConversationId, messages.length, loadConversations]);

  const handleRetryMessage = useCallback((messageId: string) => {
    const failedMessage = messages.find(m => m.id === messageId);
    if (failedMessage) {
      // Remove the failed message and resend
      setMessages(prev => prev.filter(m => m.id !== messageId));
      handleSendMessage(failedMessage.content);
    }
  }, [messages, handleSendMessage]);

  const handleDeleteMessage = useCallback((messageId: string) => {
    setMessages(prev => prev.filter(m => m.id !== messageId));
  }, []);

  const handleRetryLoad = useCallback(() => {
    if (activeConversationId) {
      loadConversation(activeConversationId);
    }
  }, [activeConversationId, loadConversation]);

  useKeyboardShortcuts([
    {
      key: 'n',
      ctrl: true,
      handler: handleNewConversation,
      description: 'New conversation',
    },
    {
      key: 'Escape',
      handler: () => {
        setActiveConversationId(null);
        setMessages([]);
        setConversationTitle('');
        setConversationLoadingState('idle');
      },
      description: 'Close conversation',
    },
  ]);

  return (
    <AppLayout
      sidebar={
        <Sidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelectConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={handleDeleteConversation}
          isLoading={conversationsLoading}
        />
      }
    >
      {activeConversationId ? (
        <ChatArea
          conversationTitle={conversationTitle}
          messages={messages}
          onSendMessage={handleSendMessage}
          onRetryMessage={handleRetryMessage}
          onDeleteMessage={handleDeleteMessage}
          loadingState={conversationLoadingState}
          isSending={isSending}
          error={conversationError}
          onRetryLoad={handleRetryLoad}
        />
      ) : (
        <WelcomeScreen
          onNewConversation={handleNewConversation}
          isLoading={conversationsLoading}
        />
      )}
    </AppLayout>
  );
}

export default App;
