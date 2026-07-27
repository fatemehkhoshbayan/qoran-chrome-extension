import { useState } from 'react';
import { Heart } from 'lucide-react';
import { useAddBookmark, useRemoveBookmark, useBookmarks } from '@/services';
import { useTheme } from '@/theme';
import type { IBadgeRowProps } from './interfaces';

export default function BadgeRow({ verse, isLoggedIn, onFavoriteGuest }: IBadgeRowProps) {
  const { tokens, typography } = useTheme();
  const { addBookmark, isPending: isAdding } = useAddBookmark();
  const { removeBookmark, isPending: isRemoving } = useRemoveBookmark();
  const { bookmarks } = useBookmarks(isLoggedIn);

  const [burst, setBurst] = useState(false);

  const favoriteBookmark = bookmarks.find(
    b => b.key === verse.chapter_id && b.verseNumber === verse.verse_number,
  );
  const isFavorite = Boolean(favoriteBookmark);

  function handleFavoriteClick() {
    if (!isLoggedIn) {
      onFavoriteGuest?.();
      return;
    }
    if (isFavorite && favoriteBookmark) {
      removeBookmark(favoriteBookmark.id);
      return;
    }
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
    addBookmark({ key: verse.chapter_id, verseNumber: verse.verse_number });
  }

  return (
    <div
      className="flex items-center justify-between px-4 pt-1 pb-3"
      style={{ borderBottom: `1px solid ${tokens.border}` }}
    >
      <div
        className="flex h-8 w-8 items-center justify-center rounded-full"
        style={{ ...typography.verseNumber, background: tokens.numBg, color: tokens.numFg }}
      >
        {verse.verse_number}
      </div>

      <div className="flex flex-col items-center gap-0.5">
        <span
          className="font-heading rounded-full px-4 py-1"
          style={{ ...typography.badgeLabel, background: tokens.badgeBg, color: tokens.badgeFg }}
        >
          {verse.chapter_name?.toUpperCase()}
        </span>
        <span style={{ ...typography.badgeMeta, color: tokens.metaFg }}>
          Chapter {verse.chapter_id} · Juz {verse.juz_number}
        </span>
      </div>
      <button
        type="button"
        onClick={handleFavoriteClick}
        disabled={isAdding || isRemoving}
        className="relative flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ background: isFavorite ? tokens.favoriteBg : 'transparent' }}
        aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
      >
        <Heart
          size={16}
          aria-hidden
          style={{
            fill: isFavorite ? tokens.favorite : 'transparent',
            color: isFavorite ? tokens.favorite : tokens.transFg,
            transform: burst ? 'scale(1.5)' : 'scale(1)',
            transition: 'transform 0.28s cubic-bezier(.34,1.56,.64,1), fill 0.18s, color 0.18s',
          }}
        />
        {burst && (
          <span
            className="absolute inset-0 animate-ping rounded-full"
            style={{ background: `${tokens.favorite}22` }}
          />
        )}
      </button>
    </div>
  );
}
