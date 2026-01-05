import { motion } from 'framer-motion';
import { Skeleton } from '../../../common/Skeleton';
import styles from './MessageSkeleton.module.scss';

export interface MessageSkeletonProps {
  count?: number;
}

function MessageSkeleton({ count = 3 }: MessageSkeletonProps) {
  return (
    <div className={styles.container}>
      {Array.from({ length: count }).map((_, index) => {
        const isUser = index % 2 === 1;
        return (
          <motion.div
            key={index}
            className={`${styles.message} ${isUser ? styles.user : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={styles.bubble}>
              <Skeleton width="60px" height="12px" />
              <Skeleton width={isUser ? '180px' : '250px'} height="16px" />
              <Skeleton width={isUser ? '140px' : '200px'} height="16px" />
              <Skeleton width="50px" height="10px" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default MessageSkeleton;
