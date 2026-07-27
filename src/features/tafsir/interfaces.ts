import type { IVerse } from '@/services';

export interface ITafsirBoxProps {
  verse: IVerse;
  showTafsir: boolean;
  onToggleTafsir: () => void;
  isLoggedIn: boolean;
  onLoginRequired?: () => void;
}

export interface ITafsirPanelProps {
  tafsirHtml: string;
}
