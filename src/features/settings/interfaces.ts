import type { ReactNode } from 'react';
import type { ILanguageOption } from '@/services';

export interface ILanguagePickerSheetProps {
  languages: ILanguageOption[];
  selectedLanguage: ILanguageOption | null;
  isUpdating: boolean;
  onSelect: (language: ILanguageOption) => void;
  onClose: () => void;
}

export interface ISettingsPanelProps {
  selectedLanguage: ILanguageOption | null;
  onBack: () => void;
  onOpenLanguagePicker: () => void;
}

export interface ISettingsRowProps {
  icon: ReactNode;
  label: string;
  subtitle?: string;
  badge?: string;
  disabled?: boolean;
  onClick?: () => void;
}
