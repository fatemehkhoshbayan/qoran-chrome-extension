import type { ReactNode } from 'react';

export interface ILayoutProps {
  children: ReactNode;
  onOpenSettings?: () => void;
  isSettingsOpen?: boolean;
  hideFooter?: boolean;
}

export interface IHeaderProps {
  onOpenSettings?: () => void;
  isSettingsOpen?: boolean;
}
