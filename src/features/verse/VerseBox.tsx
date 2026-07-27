import { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { useSession, authServices, useVerse } from '@/services';
import { useTheme } from '@/theme';
import TafsirBox from '../tafsir/TafsirBox';
import VerseCard from './VerseCard';
import type { IVerseBoxProps } from './interfaces';

export default function VerseBox({ verseKey, translationId }: IVerseBoxProps) {
  const { isLoggedIn } = useSession();
  const { tokens } = useTheme();
  const { data: verse, isPending, error } = useVerse(verseKey, translationId);
  const [showTafsir, setShowTafsir] = useState(false);
  const [lastVerseKey, setLastVerseKey] = useState(verse?.verse_key);

  // Collapse the tafsir panel whenever the displayed verse changes.
  // Adjusted during render (rather than in an effect) to avoid an extra
  // render pass; see https://react.dev/learn/you-might-not-need-an-effect
  if (verse?.verse_key !== lastVerseKey) {
    setLastVerseKey(verse?.verse_key);
    setShowTafsir(false);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="min-h-0 flex-1 scrollbar-none overflow-y-auto">
        {error && (
          <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
            <TriangleAlert className="h-10 w-10" style={{ color: tokens.error }} aria-hidden />
            <p className="max-w-55 text-sm" style={{ color: tokens.transFg }}>
              We couldn't load the verse. Check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
              style={{ background: tokens.primary, color: tokens.primaryFg }}
            >
              Try Again
            </button>
          </div>
        )}

        {isPending && !verse && (
          <div className="flex animate-pulse flex-col items-center gap-3 py-16 text-center">
            <span
              className="rounded-full px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase"
              style={{ background: tokens.badgeBg, color: tokens.badgeFg }}
            >
              Loading…
            </span>
            <p className="text-sm" style={{ color: tokens.transFg }}>
              Seeking verse…
            </p>
          </div>
        )}

        {verse && (
          <VerseCard
            verse={verse}
            isLoggedIn={isLoggedIn}
            showTafsir={showTafsir}
            onFavoriteGuest={() => authServices.login().catch(() => {})}
          />
        )}
      </div>

      {verse && (
        <TafsirBox
          key={verse.verse_key}
          verse={verse}
          showTafsir={showTafsir}
          onToggleTafsir={() => setShowTafsir(previous => !previous)}
          isLoggedIn={isLoggedIn}
          onLoginRequired={() => authServices.login().catch(() => {})}
        />
      )}
    </div>
  );
}
