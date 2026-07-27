import type { IVerse } from '@/services';

export interface INavigationControlsProps {
  verseKey: string;
  setVerseKey: (verseKey: string) => void;
}

export interface IVerseBoxProps {
  verseKey: string;
  translationId?: number;
}

export interface IVerseCardProps {
  verse: IVerse;
  isLoggedIn: boolean;
  showTafsir: boolean;
  onFavoriteGuest?: () => void;
}

export interface IBadgeRowProps {
  verse: IVerse;
  isLoggedIn: boolean;
  onFavoriteGuest?: () => void;
}

export interface ITranslationsProps {
  verse: IVerse;
}
