import {
  useState,
  useRef,
  useEffect,
  FormEvent,
  KeyboardEvent,
  ChangeEvent,
} from 'react';
import { motion } from 'framer-motion';
import { Send, AlertCircle } from 'lucide-react';
import { MESSAGE_MAX_LENGTH } from '../../../../utils/constants';
import { formatCharacterCount } from '../../../../utils/formatters';
import styles from './MessageInput.module.scss';

export interface MessageInputProps {
  onSend: (content: string) => Promise<void>;
  disabled?: boolean;
  placeholder?: string;
  maxLength?: number;
}

function MessageInput({
  onSend,
  disabled = false,
  placeholder = 'Type a message...',
  maxLength = MESSAGE_MAX_LENGTH,
}: MessageInputProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${Math.min(
        textAreaRef.current.scrollHeight,
        150
      )}px`;
    }
  }, [value]);

  const validate = (text: string): string | null => {
    if (text.length > maxLength) {
      return `Message too long (${text.length}/${maxLength})`;
    }
    return null;
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setError(validate(newValue));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();

    if (!trimmed || error || disabled || isSending) return;

    try {
      setIsSending(true);
      await onSend(trimmed);
      setValue('');
      setError(null);
    } catch (err) {
      // Error handling is done by parent component
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const isDisabled = disabled || isSending;
  const canSend = value.trim() && !error && !isDisabled;
  const showCharCount = value.length > maxLength * 0.7;

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputWrapper}>
        <textarea
          ref={textAreaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          placeholder={placeholder}
          className={`${styles.textarea} ${error ? styles.hasError : ''}`}
          aria-label="Message input"
          aria-invalid={!!error}
          aria-describedby={error ? 'input-error' : undefined}
          rows={1}
        />

        <div className={styles.inputFooter}>
          {error && (
            <motion.span
              id="input-error"
              className={styles.errorMessage}
              role="alert"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle size={14} />
              {error}
            </motion.span>
          )}

          {showCharCount && !error && (
            <span
              className={`${styles.charCount} ${
                value.length > maxLength * 0.9 ? styles.warning : ''
              }`}
              aria-live="polite"
            >
              {formatCharacterCount(value.length, maxLength)}
            </span>
          )}
        </div>
      </div>

      <motion.button
        type="submit"
        disabled={!canSend}
        className={styles.sendButton}
        whileHover={canSend ? { scale: 1.05 } : undefined}
        whileTap={canSend ? { scale: 0.95 } : undefined}
        aria-label="Send message"
      >
        <Send size={20} />
      </motion.button>
    </form>
  );
}

export default MessageInput;
