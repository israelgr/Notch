import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, Trash2 } from 'lucide-react';
import { formatTime } from '../../../../utils/formatters';
import type { Message } from '../../../../types';
import styles from './MessageBubble.module.scss';

export interface MessageBubbleProps {
  message: Message;
  onRetry?: () => void;
  onDelete?: () => void;
}

function MessageBubble({ message, onRetry, onDelete }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isFailed = message.status === 'failed';
  const isSending = message.status === 'sending';

  const wrapperClasses = [
    styles.wrapper,
    isUser && styles.user,
    isFailed && styles.failed,
    isSending && styles.sending,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.div
      className={wrapperClasses}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className={styles.bubble}>
        <span className={styles.roleLabel}>{isUser ? 'You' : 'Assistant'}</span>
        <div className={styles.content}>{message.content}</div>
        <div className={styles.footer}>
          <span className={styles.timestamp}>
            {isSending ? 'Sending...' : formatTime(message.timestamp)}
          </span>

          {isFailed && (
            <div className={styles.failedActions}>
              <span className={styles.failedText}>
                <AlertCircle size={14} />
                Failed to send
              </span>
              {onRetry && (
                <button
                  type="button"
                  className={styles.retryButton}
                  onClick={onRetry}
                  aria-label="Retry sending message"
                >
                  <RefreshCw size={14} />
                  Retry
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={onDelete}
                  aria-label="Delete failed message"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default MessageBubble;
