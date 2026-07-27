import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import QueryKeys from '@/services/enums';
import preferencesServices from './preferences.services';
import type { ILanguageOption } from './preferences.types';
import { DEFAULT_TRANSLATION_ID } from './preferences.types';

export function useLanguages(isLoggedIn: boolean) {
  return useQuery({
    queryKey: [QueryKeys.LANGUAGES],
    queryFn: () => preferencesServices.getLanguages(),
    enabled: isLoggedIn,
    staleTime: Infinity,
  });
}

export function usePreferences(isLoggedIn: boolean) {
  const queryClient = useQueryClient();

  const languagesQuery = useLanguages(isLoggedIn);

  const preferencesQuery = useQuery({
    queryKey: [QueryKeys.PREFERENCES],
    queryFn: () => preferencesServices.getPreferences(),
    enabled: isLoggedIn,
  });

  const updateMutation = useMutation({
    mutationFn: (language: ILanguageOption) =>
      preferencesServices.updatePreferences({
        translationId: language.defaultTranslation.id,
        languageIso: language.iso_code,
      }),
    onMutate: async language => {
      await queryClient.cancelQueries({ queryKey: [QueryKeys.PREFERENCES] });
      const previous = queryClient.getQueryData([QueryKeys.PREFERENCES]);
      queryClient.setQueryData([QueryKeys.PREFERENCES], {
        translationId: language.defaultTranslation.id,
        languageIso: language.iso_code,
      });
      return { previous };
    },
    onError: (_error, _language, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData([QueryKeys.PREFERENCES], context.previous);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QueryKeys.PREFERENCES] });
      queryClient.invalidateQueries({ queryKey: [QueryKeys.VERSE] });
    },
  });

  const savedTranslationId = preferencesQuery.data?.translationId;
  const savedLanguageIso = preferencesQuery.data?.languageIso;

  // English is always primary; only request a second translation when the
  // user explicitly chose a non-English preference.
  const preferredTranslationId =
    isLoggedIn &&
    savedTranslationId != null &&
    savedLanguageIso !== 'en' &&
    savedTranslationId !== DEFAULT_TRANSLATION_ID
      ? savedTranslationId
      : undefined;

  const selectedLanguage =
    languagesQuery.data?.languages.find(
      language => language.defaultTranslation.id === savedTranslationId,
    ) ??
    languagesQuery.data?.languages.find(
      language => language.iso_code === savedLanguageIso,
    ) ??
    languagesQuery.data?.languages.find(language => language.iso_code === 'en') ??
    null;

  return {
    languages: languagesQuery.data?.languages ?? [],
    preferredTranslationId,
    selectedLanguage,
    selectLanguage: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    isLoading: languagesQuery.isPending || preferencesQuery.isPending,
    isError: languagesQuery.isError || preferencesQuery.isError,
  };
}
