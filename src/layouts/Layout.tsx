import type { ReactNode } from 'react';
import { BookMarked, Moon, Star, Sun } from 'lucide-react';
import quranLogo from '/public/logo.png';
import { AuthBar } from '@/features/auth/AuthBar';
import { useSession } from '@/services/auth/auth.hooks';
import { useBookmarks } from '@/services/bookmarks/bookmarks.hooks';
import { useTheme } from '@/theme';
import { IconButton } from '@/ui';

interface ILayoutProps {
  children: ReactNode;
}

function Layout({ children }: ILayoutProps) {
  const { isLoggedIn, user } = useSession();
  const { bookmarks } = useBookmarks(isLoggedIn);
  const { tokens, typography, isDark, toggleTheme } = useTheme();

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
      {/* ════════════════════ HEADER ════════════════════ */}
      <header
        className="flex shrink-0 items-center gap-2 px-4 py-3 transition-colors duration-500"
        style={{ background: tokens.header }}
      >
        <img src={quranLogo} alt="Daily Quran logo" className="h-8 w-8 shrink-0 rounded-lg object-contain" />

        <div className="min-w-0 flex-1">
          <p className="uppercase" style={{ ...typography.headerEyebrow, color: tokens.headerMuted }}>
            Daily Quran
          </p>
          <p className="truncate leading-tight" style={{ ...typography.headerGreeting, color: tokens.headerFg }}>
            {isLoggedIn && user ? `Salam, ${user.first_name}` : 'Salam, Guest'}
          </p>
        </div>

        <IconButton
          icon={isDark ? <Sun size={13} /> : <Moon size={13} />}
          onClick={toggleTheme}
          ariaLabel="Toggle theme"
          background={tokens.headerIcon}
          color={tokens.headerMuted}
          className="rounded-lg hover:opacity-80"
        />

        <AuthBar />
      </header>

      {/* ════════════════════ DATE RIBBON ════════════════════ */}
      <div
        className="shrink-0 py-1.5 text-center transition-colors duration-500"
        style={{ ...typography.dateRibbon, background: tokens.ribbon, color: tokens.ribbonFg }}
      >
        {today}
      </div>

      {/* ════════════════════ MAIN (only its child scrolls) ════════════════════ */}
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-3">{children}</main>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer
        className="flex shrink-0 transition-colors duration-500"
        style={{ background: tokens.footerBg, borderTop: `1px solid ${tokens.footerBorder}` }}
      >
        <a
          href="https://quran.com"
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 py-3.5 transition-opacity hover:opacity-60 active:opacity-40"
          style={{ ...typography.footerLink, color: tokens.footerFg, borderRight: `1px solid ${tokens.footerBorder}` }}
        >
          <BookMarked size={12} strokeWidth={2} />
          Explore the Holy Quran
        </a>
        <button
          type="button"
          onClick={() => chrome.tabs?.create({ url: 'https://quran.com/profile' })}
          disabled={!isLoggedIn}
          className="flex flex-1 items-center justify-center gap-1.5 py-3.5 transition-opacity hover:opacity-60 active:opacity-40 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ ...typography.footerLink, color: tokens.footerFg }}
        >
          <Star size={12} strokeWidth={2} />
          View Favorites
          {bookmarks.length > 0 && (
            <span
              className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full"
              style={{ ...typography.favoriteCount, background: tokens.divGlow, color: isDark ? tokens.pageBg : '#fff' }}
            >
              {bookmarks.length}
            </span>
          )}
        </button>
      </footer>
    </div>
  );
}

export default Layout;
