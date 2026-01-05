import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare } from 'lucide-react';
import { Button } from '../../../common/Button';
import { ConfirmDialog } from '../../../common/ConfirmDialog';
import { ConversationItem } from '../ConversationItem';
import { getDateCategory } from '../../../../utils/formatters';
import type { ConversationSummary } from '../../../../types';
import styles from './Sidebar.module.scss';

export interface SidebarProps {
  conversations: ConversationSummary[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
  isLoading?: boolean;
}

function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  isLoading = false,
}: SidebarProps) {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const groupedConversations = useMemo(() => {
    const groups = new Map<string, ConversationSummary[]>();
    const dateOrder = ['Today', 'Yesterday', 'This Week', 'This Month', 'Older'];

    conversations.forEach((conv) => {
      const category = getDateCategory(conv.updatedAt);
      if (!groups.has(category)) {
        groups.set(category, []);
      }
      groups.get(category)!.push(conv);
    });

    return dateOrder
      .filter((category) => groups.has(category))
      .map((category) => ({
        label: category,
        conversations: groups.get(category)!,
      }));
  }, [conversations]);

  const handleDeleteClick = (id: string) => {
    setDeleteTarget(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      setIsDeleting(true);
      await onDeleteConversation(deleteTarget);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteTarget(null);
  };

  return (
    <>
      <motion.aside
        className={styles.sidebar}
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <div className={styles.header}>
          <Button
            variant="primary"
            onClick={onNewConversation}
            leftIcon={<Plus size={18} />}
            fullWidth
            disabled={isLoading}
          >
            New Chat
          </Button>
        </div>

        <div className={styles.conversationList}>
          {conversations.length === 0 ? (
            <div className={styles.emptyState}>
              <MessageSquare size={32} className={styles.emptyIcon} />
              <p className={styles.emptyTitle}>No conversations yet</p>
              <p className={styles.emptyDescription}>
                Start a new chat to begin
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {groupedConversations.map(({ label, conversations: group }) => (
                <motion.div
                  key={label}
                  className={styles.dateGroup}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className={styles.dateLabel}>{label}</h3>
                  {group.map((conv, index) => (
                    <ConversationItem
                      key={conv.id}
                      conversation={conv}
                      isActive={conv.id === activeConversationId}
                      onSelect={() => onSelectConversation(conv.id)}
                      onDelete={() => handleDeleteClick(conv.id)}
                      delay={index * 0.05}
                    />
                  ))}
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </motion.aside>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        title="Delete conversation?"
        message="This action cannot be undone. All messages will be permanently deleted."
        confirmLabel="Delete"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  );
}

export default Sidebar;
