import { useState } from 'react';
import DOMPurify from 'dompurify';
import { useTheme } from '@/theme';
import { useTafsirText } from './useTafsirText';
import type { ITafsirPanelProps } from './interfaces';

const PREVIEW_WORD_COUNT = 26;

/** Rendered inline inside the verse card when the "Show Tafsir" action is toggled on. */
export default function TafsirPanel({ tafsirHtml }: ITafsirPanelProps) {
  const { tokens, typography } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const tafsirText = useTafsirText(tafsirHtml);

  if (!tafsirText) {
    return (
      <div
        className="px-5 pt-4 pb-5"
        style={{ borderTop: `1px solid ${tokens.border}`, background: tokens.tafsirBg }}
      >
        <p style={{ ...typography.tafsirText, color: tokens.transFg }}>
          Tafsir is not available for this verse.
        </p>
      </div>
    );
  }

  const words = tafsirText.split(' ').filter(Boolean);
  const hasMore = words.length > PREVIEW_WORD_COUNT;
  const preview = words.slice(0, PREVIEW_WORD_COUNT).join(' ');

  return (
    <div
      className="animate-in fade-in px-5 pt-4 pb-5 duration-200"
      style={{ borderTop: `1px solid ${tokens.border}`, background: tokens.tafsirBg }}
    >
      <p
        className="mb-2 uppercase"
        style={{ ...typography.tafsirLabel, color: tokens.tafsirLabel }}
      >
        Tafsir
      </p>

      {expanded ? (
        <div
          className="prose prose-sm max-w-none"
          style={{ ...typography.tafsirText, color: tokens.arabicFg, opacity: 0.8 }}
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(tafsirHtml) }}
        />
      ) : (
        <p style={{ ...typography.tafsirText, color: tokens.arabicFg, opacity: 0.8 }}>
          {preview}
          {hasMore ? '…' : ''}
        </p>
      )}

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded(previous => !previous)}
          className="mt-3 text-xs font-medium hover:underline"
          style={{ color: tokens.tafsirLabel }}
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}
