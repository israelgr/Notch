import { useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { MessageBubble } from '../MessageBubble';
import { MessageInput } from '../MessageInput';
import { MessageSkeleton } from '../MessageSkeleton';
import { LoadingIndicator } from '../LoadingIndicator';
import { ErrorState } from '../../../common/ErrorState';
import { EmptyState } from '../../../common/EmptyState';
import type { Message, LoadingState } from '../../../../types';
import styles from './ChatArea.module.scss';

export interface ChatAreaProps {
  conversationTitle: string;
  messages: Message[];
  onSendMessage: (content: string) => Promise<void>;
  onRetryMessage?: (messageId: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  loadingState: LoadingState;
  isSending: boolean;
  error: string | null;
  onRetryLoad?: () => void;
}

function ChatArea({
  conversationTitle,
  messages,
  onSendMessage,
  onRetryMessage,
  onDeleteMessage,
  loadingState,
  isSending,
  error,
  onRetryLoad,
}: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending, scrollToBottom]);

  const renderContent = () => {
    if (loadingState === 'loading') {
      return <MessageSkeleton count={3} />;
    }

    if (loadingState === 'error') {
      return (
        <div className={styles.centerContainer}>
          <ErrorState
            title="Couldn't load conversation"
            description={error || 'Something went wrong'}
            onRetry={onRetryLoad}
          />
        </div>
      );
    }

    if (messages.length === 0) {
      return (
        <div className={styles.centerContainer}>
          <EmptyState
            icon={<MessageSquare size={40} />}
            title="Start a conversation"
            description="Send a message to begin chatting with the AI assistant."
          />
        </div>
      );
    }

    return (
      <>
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              onRetry={
                msg.status === 'failed' && onRetryMessage
                  ? () => onRetryMessage(msg.id)
                  : undefined
              }
              onDelete={
                msg.status === 'failed' && onDeleteMessage
                  ? () => onDeleteMessage(msg.id)
                  : undefined
              }
            />
          ))}
        </AnimatePresence>
        {isSending && <LoadingIndicator />}
        <div ref={messagesEndRef} />
      </>
    );
  };

  return (
    <motion.div
      className={styles.chatArea}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <header className={styles.header}>
        <h1 className={styles.title}>{conversationTitle}</h1>
      </header>

      <div className={styles.messagesContainer}>{renderContent()}</div>

      <MessageInput
        onSend={onSendMessage}
        disabled={loadingState !== 'success' || isSending}
        placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
      />
    </motion.div>
  );
}

export default ChatArea;
