import { useQuery } from '@tanstack/react-query';
import type { IVerse } from './verse.types';
import verseServices from './verse.services';
import QueryKeys from '@/services/enums';

export function useVerse(verseKey?: string, translationId?: number) {
  const { isPending, data, error, refetch } = useQuery<{ verse: IVerse }>({
    queryKey: [QueryKeys.VERSE, verseKey || 'random', translationId ?? 'default'],
    queryFn: () => verseServices.getVerse(verseKey, translationId),
    placeholderData: previousData => previousData,
    staleTime: verseKey ? Infinity : 0,
  });

  return { isPending, data: data?.verse, error, refetch };
}
