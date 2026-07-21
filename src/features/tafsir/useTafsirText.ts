import { useMemo } from 'react';

/** Strips HTML tags from a tafsir resource's rich text, returning plain, whitespace-normalized text. */
export function useTafsirText(tafsirHtml: string): string {
  return useMemo(() => {
    if (!tafsirHtml) {
      return '';
    }

    if (typeof window === 'undefined') {
      return tafsirHtml
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    const parser = new DOMParser();
    const parsed = parser.parseFromString(tafsirHtml, 'text/html');
    return parsed.body.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }, [tafsirHtml]);
}
