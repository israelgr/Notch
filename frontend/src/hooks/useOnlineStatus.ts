import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';

/**
 * Hook to detect online/offline status
 * Shows toast notifications when status changes
 */
export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const handleOnline = useCallback(() => {
    setIsOnline(true);
    toast.success('Back online', { id: 'online-status' });
  }, []);

  const handleOffline = useCallback(() => {
    setIsOnline(false);
    toast.error('You are offline', {
      id: 'online-status',
      duration: Infinity,
    });
  }, []);

  useEffect(() => {
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [handleOnline, handleOffline]);

  return isOnline;
}

export default useOnlineStatus;
