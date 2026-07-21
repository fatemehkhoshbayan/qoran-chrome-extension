import { useState } from 'react';
import { Heart } from 'lucide-react';
import {
  useAddBookmark,
  useBookmarks,
  useRemoveBookmark,
} from '@/services/bookmarks/bookmarks.hooks';
import type { IVerse } from '@/services/verse/verse.types';
import { useTheme } from '@/theme';
import { DividerOrnament, GeoHeader } from '@/ui';
import { TafsirPanel } from '@/features/tafsir/TafsirPanel';

interface IVerseCardProps {
  verse: IVerse;
  isLoggedIn: boolean;
  showTafsir: boolean;
  onFavoriteGuest?: () => void;
}

function VerseCard({ verse, isLoggedIn, showTafsir, onFavoriteGuest }: IVerseCardProps) {
  const { tokens, typography } = useTheme();
  const [burst, setBurst] = useState(false);

  const { bookmarks } = useBookmarks(isLoggedIn);
  const { addBookmark, isPending: isAdding } = useAddBookmark();
  const { removeBookmark, isPending: isRemoving } = useRemoveBookmark();

  const favoritedBookmark = bookmarks.find(
    b => b.key === verse.chapter_id && b.verseNumber === verse.verse_number,
  );
  const isFavorited = Boolean(favoritedBookmark);

  function handleFavoriteClick() {
    if (!isLoggedIn) {
      onFavoriteGuest?.();
      return;
    }
    if (isFavorited && favoritedBookmark) {
      removeBookmark(favoritedBookmark.id);
      return;
    }
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
    addBookmark({ key: verse.chapter_id, verseNumber: verse.verse_number });
  }

  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl transition-colors duration-500"
      style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, boxShadow: tokens.cardShadow }}
    >
      {/* Geometric header zone */}
      <div className="relative h-[88px] shrink-0 overflow-hidden">
        <GeoHeader bg={tokens.geoBg} fg={tokens.geoFg} />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-0.5">
          <p className="font-arabic" style={{ ...typography.bismillah, color: tokens.bismillahFg, direction: 'rtl' }}>
            بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
          style={{ background: `linear-gradient(to bottom, transparent, ${tokens.card})` }}
        />
      </div>

      {/* Badge row */}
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
          style={{ background: isFavorited ? tokens.favoriteBg : 'transparent' }}
          aria-label={isFavorited ? 'Remove from favorites' : 'Save to favorites'}
          title={isFavorited ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart
            size={16}
            aria-hidden
            style={{
              fill: isFavorited ? tokens.favorite : 'transparent',
              color: isFavorited ? tokens.favorite : tokens.transFg,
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

      {/* Arabic verse text */}
      <div className="px-5 pt-6 pb-4" style={{ direction: 'rtl', textAlign: 'right' }}>
        <p className="font-arabic" style={{ ...typography.arabicVerse, color: tokens.arabicFg }}>
          {verse.text_uthmani}
        </p>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-2 px-5 py-0.5">
        <div className="h-px flex-1" style={{ background: tokens.border }} />
        <DividerOrnament color={tokens.divGlow} />
        <div className="h-px flex-1" style={{ background: tokens.border }} />
      </div>

      {/* Translation */}
      <div className="px-5 pt-3 pb-5">
        <p style={{ ...typography.translation, color: tokens.transFg }}>{verse.translations?.[0]?.text}</p>
        <p className="mt-2" style={{ ...typography.reference, color: tokens.metaFg }}>
          {verse.chapter_name} · {verse.chapter_id}:{verse.verse_number}
        </p>
      </div>

      {showTafsir && <TafsirPanel tafsirHtml={verse.tafsir?.text ?? ''} />}
    </div>
  );
}

export default VerseCard;
