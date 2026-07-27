import { useTheme } from '@/theme';
import { DividerOrnament, GeoHeader } from '@/ui';
import TafsirPanel from '../tafsir/TafsirPanel';
import type { IVerseCardProps } from './interfaces';
import Translations from './Translations';
import BadgeRow from './BadgeRow';

function VerseCard({ verse, isLoggedIn, showTafsir, onFavoriteGuest }: IVerseCardProps) {
  const { tokens, typography } = useTheme();

  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl transition-colors duration-500"
      style={{
        background: tokens.card,
        border: `1px solid ${tokens.cardBorder}`,
        boxShadow: tokens.cardShadow,
      }}
    >
      {/* Geometric header zone */}
      <div className="relative h-22 shrink-0 overflow-hidden">
        <GeoHeader bg={tokens.geoBg} fg={tokens.geoFg} />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-0.5">
          <p
            className="font-arabic"
            style={{ ...typography.bismillah, color: tokens.bismillahFg, direction: 'rtl' }}
          >
            بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
          style={{ background: `linear-gradient(to bottom, transparent, ${tokens.card})` }}
        />
      </div>

      <BadgeRow verse={verse} isLoggedIn={isLoggedIn} onFavoriteGuest={onFavoriteGuest} />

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

      {/* Translations: English always first; preferred language second when set */}
      <Translations verse={verse} />

      {showTafsir && <TafsirPanel tafsirHtml={verse.tafsir?.text ?? ''} />}
    </div>
  );
}

export default VerseCard;
