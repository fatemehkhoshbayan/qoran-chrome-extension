import { BookMarked, Star } from 'lucide-react';
import { useSession, useBookmarks } from '@/services';
import { useTheme } from '@/theme';

export default function Footer() {
  const { isLoggedIn } = useSession();
  const { bookmarks } = useBookmarks(isLoggedIn);
  const { tokens, typography, isDark } = useTheme();

  return (
    <footer
      className="flex shrink-0 transition-colors duration-500"
      style={{ background: tokens.footerBg, borderTop: `1px solid ${tokens.footerBorder}` }}
    >
      <a
        href="https://quran.com"
        target="_blank"
        rel="noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 py-3.5 transition-opacity hover:opacity-60 active:opacity-40"
        style={{
          ...typography.footerLink,
          color: tokens.footerFg,
          borderRight: `1px solid ${tokens.footerBorder}`,
        }}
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
            style={{
              ...typography.favoriteCount,
              background: tokens.divGlow,
              color: isDark ? tokens.pageBg : '#fff',
            }}
          >
            {bookmarks.length}
          </span>
        )}
      </button>
    </footer>
  );
}
