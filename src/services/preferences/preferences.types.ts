export const DEFAULT_TRANSLATION_ID = 85;

export interface ILanguageOption {
  id: number;
  name: string;
  native_name: string;
  iso_code: string;
  direction: string;
  defaultTranslation: {
    id: number;
    name: string;
    author_name: string;
  };
}

export interface IUserPreferences {
  translationId?: number;
  languageIso?: string;
}

export interface IUpdatePreferencesPayload {
  translationId: number;
  languageIso: string;
}
