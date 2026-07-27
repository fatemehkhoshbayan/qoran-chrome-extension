import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { IVerse, IVerseTranslation } from './verse.types';
import verseServices from './verse.services';
import QueryKeys from '@/services/enums';

function isEnglishTranslation(translation: IVerseTranslation): boolean {
  return translation.language_name?.toLowerCase() === 'english';
}

function pickEnglish(translations: IVerseTranslation[] | undefined): IVerseTranslation | undefined {
  if (!translations?.length) return undefined;
  return translations.find(isEnglishTranslation) ?? translations[0];
}

function pickPreferred(
  translations: IVerseTranslation[] | undefined,
  preferredTranslationId: number,
  english?: IVerseTranslation,
): IVerseTranslation | undefined {
  if (!translations?.length) return undefined;

  return (
    translations.find(
      t =>
        t.resource_id === preferredTranslationId &&
        t.text !== english?.text &&
        !isEnglishTranslation(t),
    ) ??
    translations.find(t => !isEnglishTranslation(t) && t.text !== english?.text) ??
    translations.find(t => t.text !== english?.text) ??
    undefined
  );
}

export function useVerse(verseKey?: string, preferredTranslationId?: number) {
  const englishQuery = useQuery<{ verse: IVerse }>({
    queryKey: [QueryKeys.VERSE, verseKey || 'random', 'english'],
    queryFn: () => verseServices.getVerse(verseKey),
    placeholderData: previousData => previousData,
    staleTime: verseKey ? Infinity : 0,
  });

  const resolvedKey = verseKey || englishQuery.data?.verse?.verse_key;

  const preferredQuery = useQuery<{ verse: IVerse }>({
    queryKey: [QueryKeys.VERSE, resolvedKey, preferredTranslationId],
    queryFn: () => verseServices.getVerse(resolvedKey, preferredTranslationId),
    enabled: Boolean(preferredTranslationId && resolvedKey),
    staleTime: Infinity,
  });

  const verse = useMemo(() => {
    const base = englishQuery.data?.verse;
    if (!base) return undefined;

    const englishTranslation = pickEnglish(base.translations);

    if (!preferredTranslationId) {
      return {
        ...base,
        translations: englishTranslation ? [englishTranslation] : [],
      };
    }

    const preferredTranslation = pickPreferred(
      preferredQuery.data?.verse?.translations,
      preferredTranslationId,
      englishTranslation,
    );

    const translations = [englishTranslation, preferredTranslation].filter(
      (t): t is IVerseTranslation => Boolean(t?.text),
    );

    return { ...base, translations };
  }, [englishQuery.data, preferredQuery.data, preferredTranslationId]);

  return {
    isPending:
      englishQuery.isPending ||
      (Boolean(preferredTranslationId) && preferredQuery.isPending && !preferredQuery.data),
    data: verse,
    error: englishQuery.error ?? preferredQuery.error,
    refetch: () => {
      void englishQuery.refetch();
      if (preferredTranslationId) void preferredQuery.refetch();
    },
  };
}
