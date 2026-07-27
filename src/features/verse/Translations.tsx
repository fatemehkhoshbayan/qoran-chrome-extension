import { useTheme } from '@/theme';
import type { ITranslationsProps } from './interfaces';

function stripTranslationHtml(text?: string): string {
  if (!text) return '';
  return text.replace(/<[^>]*>/g, '').trim();
}

function isRtlLanguage(languageName?: string): boolean {
  return /arabic|persian|urdu|hebrew|pashto/i.test(languageName ?? '');
}

export default function Translations({ verse }: ITranslationsProps) {
  const { tokens, typography } = useTheme();

  return (
    <div className="px-5 pt-3 pb-5">
      <p style={{ ...typography.translation, color: tokens.transFg }}>
        {stripTranslationHtml(verse.translations?.[0]?.text)}
      </p>

      {verse.translations?.[1]?.text && (
        <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${tokens.border}` }}>
          <p className="mb-1.5 uppercase" style={{ ...typography.reference, color: tokens.metaFg }}>
            {verse.translations[1].language_name}
          </p>
          <p
            style={{
              ...typography.translation,
              color: tokens.transFg,
              direction: isRtlLanguage(verse.translations[1].language_name) ? 'rtl' : 'ltr',
              textAlign: isRtlLanguage(verse.translations[1].language_name) ? 'right' : 'left',
            }}
          >
            {stripTranslationHtml(verse.translations[1].text)}
          </p>
        </div>
      )}

      <p className="mt-2" style={{ ...typography.reference, color: tokens.metaFg }}>
        {verse.chapter_name} · {verse.chapter_id}:{verse.verse_number}
      </p>
    </div>
  );
}
