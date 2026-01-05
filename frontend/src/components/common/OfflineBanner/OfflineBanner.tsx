import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../../hooks/useOnlineStatus';
import styles from './OfflineBanner.module.scss';

export interface OfflineBannerProps {
  className?: string;
}

function OfflineBanner({ className = '' }: OfflineBannerProps) {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          className={`${styles.banner} ${className}`}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          role="alert"
          aria-live="assertive"
        >
          <WifiOff size={18} className={styles.icon} />
          <span className={styles.text}>
            You are offline. Some features may not work.
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default OfflineBanner;
