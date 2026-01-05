import { motion } from 'framer-motion';
import styles from './LoadingIndicator.module.scss';

export interface LoadingIndicatorProps {
  text?: string;
  className?: string;
}

function LoadingIndicator({
  text = 'Thinking...',
  className = '',
}: LoadingIndicatorProps) {
  return (
    <motion.div
      className={`${styles.wrapper} ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className={styles.bubble}>
        <div className={styles.dots}>
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className={styles.dot}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: index * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
        <span className={styles.text}>{text}</span>
      </div>
    </motion.div>
  );
}

export default LoadingIndicator;
