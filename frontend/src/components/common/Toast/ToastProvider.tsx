import { Toaster } from 'react-hot-toast';
import styles from './Toast.module.scss';

export interface ToastProviderProps {
  children: React.ReactNode;
}

function ToastProvider({ children }: ToastProviderProps) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        containerClassName={styles.toastContainer}
        toastOptions={{
          duration: 4000,
          className: styles.toast,
          success: {
            className: `${styles.toast} ${styles.success}`,
            iconTheme: {
              primary: '#22c55e',
              secondary: '#ffffff',
            },
          },
          error: {
            className: `${styles.toast} ${styles.error}`,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#ffffff',
            },
          },
          loading: {
            className: `${styles.toast} ${styles.loading}`,
          },
        }}
      />
    </>
  );
}

export default ToastProvider;
