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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QueryKeys.PREFERENCES] });
      queryClient.invalidateQueries({ queryKey: [QueryKeys.VERSE] });
    },
  });

  const translationId = isLoggedIn
    ? (preferencesQuery.data?.translationId ?? DEFAULT_TRANSLATION_ID)
    : undefined;

  const selectedLanguage =
    languagesQuery.data?.languages.find(
      language => language.defaultTranslation.id === translationId,
    ) ??
    languagesQuery.data?.languages.find(language => language.iso_code === 'en') ??
    null;

  return {
    languages: languagesQuery.data?.languages ?? [],
    translationId,
    selectedLanguage,
    selectLanguage: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    isLoading: languagesQuery.isPending || preferencesQuery.isPending,
    isError: languagesQuery.isError || preferencesQuery.isError,
  };
}
