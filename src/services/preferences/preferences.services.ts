import { axiosGet } from '@/hook/useAxios';
import preferencesEndpoints from './preferences.endpoints';
import type {
  ILanguageOption,
  IUpdatePreferencesPayload,
  IUserPreferences,
} from './preferences.types';

const preferencesServices = {
  getLanguages: async (): Promise<{ languages: ILanguageOption[] }> => {
    const response = await axiosGet.get<{ languages: ILanguageOption[] }>(
      preferencesEndpoints.languages,
    );
    return response.data;
  },

  getPreferences: async (): Promise<IUserPreferences> => {
    const response = await axiosGet.get<IUserPreferences>(preferencesEndpoints.preferences);
    return response.data;
  },

  updatePreferences: async (payload: IUpdatePreferencesPayload): Promise<IUserPreferences> => {
    const response = await axiosGet.put<IUserPreferences>(
      preferencesEndpoints.preferences,
      payload,
    );
    return response.data;
  },
};

export default preferencesServices;
