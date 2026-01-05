import { ReactNode } from 'react';
import { OfflineBanner } from '../../common/OfflineBanner';
import styles from './AppLayout.module.scss';

export interface AppLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
}

function AppLayout({ sidebar, children }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <OfflineBanner />
      {sidebar}
      <main className={styles.main}>{children}</main>
    </div>
  );
}

export default AppLayout;
