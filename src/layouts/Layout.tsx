import { useTheme } from '@/theme';
import type { ILayoutProps } from './interfaces';
import Header from './Header';
import Footer from './Footer';

function Layout({
  children,
  onOpenSettings,
  isSettingsOpen = false,
  hideFooter = false,
}: ILayoutProps) {
  const { tokens, typography } = useTheme();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      className="flex h-screen flex-col overflow-hidden transition-colors duration-500"
      style={{ background: tokens.pageBg }}
    >
      <Header onOpenSettings={onOpenSettings} isSettingsOpen={isSettingsOpen} />

      <div
        className="shrink-0 py-1.5 text-center transition-colors duration-500"
        style={{ ...typography.dateRibbon, background: tokens.ribbon, color: tokens.ribbonFg }}
      >
        {today}
      </div>

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-3">{children}</main>

      {!hideFooter && <Footer />}
    </div>
  );
}

export default Layout;
