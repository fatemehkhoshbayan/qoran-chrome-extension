export interface IVerseAudio {
  url: string;
  segments?: Array<Array<number>>;
}

export interface IVerseTranslation {
  id: number;
  resource_id?: number;
  resource_name?: string | number;
  text: string;
  language_name: string;
}

type VerseData = {
  id: number;
};

export interface IVerseTafsir {
  verses: Record<string, VerseData>;
  resource_id: number;
  resource_name: string;
  language_id: number;
  translated_name: Record<string, string>;
  text: string;
}

export interface IVerse {
  id: number;
  verse_number: number;
  verse_key: string;
  hizb_number: number;
  rub_el_hizb_number: number;
  ruku_number: number;
  manzil_number: number;
  sajdah_number: number;
  text_uthmani: string;
  chapter_id: number;
  chapter_name: string;
  page_number: number;
  juz_number: number;
  translations: IVerseTranslation[];
  audio?: IVerseAudio;
  tafsir?: IVerseTafsir;
}
