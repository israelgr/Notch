import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import type { ConversationSummary } from '../../../../types';
import styles from './ConversationItem.module.scss';

export interface ConversationItemProps {
  conversation: ConversationSummary;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
  delay?: number;
}

function ConversationItem({
  conversation,
  isActive,
  onSelect,
  onDelete,
  delay = 0,
}: ConversationItemProps) {
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete();
  };

  return (
    <motion.button
      type="button"
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={onSelect}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2, delay }}
      whileHover={{ x: 4 }}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className={styles.title}>{conversation.title}</span>
      <button
        type="button"
        className={styles.deleteButton}
        onClick={handleDeleteClick}
        aria-label={`Delete conversation: ${conversation.title}`}
      >
        <Trash2 size={14} />
      </button>
    </motion.button>
  );
}

export default ConversationItem;
