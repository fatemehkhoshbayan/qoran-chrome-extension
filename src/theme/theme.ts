export type ThemeMode = 'light' | 'dark';

export interface ThemeTokens {
  pageBg: string;
  card: string;
  cardShadow: string;
  cardBorder: string;
  header: string;
  headerFg: string;
  headerMuted: string;
  headerIcon: string;
  ribbon: string;
  ribbonFg: string;
  arabicFg: string;
  transFg: string;
  metaFg: string;
  border: string;
  badgeBg: string;
  badgeFg: string;
  numBg: string;
  numFg: string;
  tafsirBg: string;
  tafsirLabel: string;
  divGlow: string;
  primary: string;
  primaryFg: string;
  accent: string;
  accentFg: string;
  navDis: string;
  navDisFg: string;
  footerBg: string;
  footerFg: string;
  footerBorder: string;
  gradBtn: string;
  gradBtnFg: string;
  gradShadow: string;
  error: string;
  errorBg: string;
  favorite: string;
  favoriteBg: string;
  ghostBorder: string;
  ghostFg: string;
  ghostActive: string;
  geoFg: string;
  geoBg: string;
  bismillahFg: string;
}

// navy:       #0F2647   – header, nav buttons, primary surfaces
// gold:       #C9971E → #F3D98A (gradient) – CTA, active states, accents
// teal:       #4FB6B0   – secondary actions, surah badge, highlights
// terracotta: #D97757   – sparingly: decorative dots, error states
// pink:       #E8577B   – favorited heart
// cream:      #FBF6EC   – page bg, card bg, text on dark surfaces

export const lightTheme: ThemeTokens = {
  pageBg: '#FBF6EC',
  card: '#FBF6EC',
  cardShadow: '0 8px 32px rgba(15,38,71,0.12), 0 1px 4px rgba(15,38,71,0.07)',
  cardBorder: 'rgba(201,151,30,0.30)',
  header: '#0F2647',
  headerFg: '#FBF6EC',
  headerMuted: 'rgba(251,246,236,0.55)',
  headerIcon: 'rgba(251,246,236,0.12)',
  ribbon: 'rgba(15,38,71,0.05)',
  ribbonFg: 'rgba(15,38,71,0.52)',
  arabicFg: '#0F2647',
  transFg: '#4A5A6E',
  metaFg: 'rgba(15,38,71,0.38)',
  border: 'rgba(201,151,30,0.22)',
  badgeBg: '#4FB6B0',
  badgeFg: '#FBF6EC',
  numBg: 'linear-gradient(135deg, #C9971E, #F3D98A)',
  numFg: '#0F2647',
  tafsirBg: 'rgba(79,182,176,0.06)',
  tafsirLabel: '#4FB6B0',
  divGlow: '#C9971E',
  primary: '#0F2647',
  primaryFg: '#FBF6EC',
  accent: '#4FB6B0',
  accentFg: '#0F2647',
  navDis: '#E4DDD0',
  navDisFg: '#A8A09A',
  footerBg: '#F5EFE1',
  footerFg: '#4FB6B0',
  footerBorder: 'rgba(15,38,71,0.09)',
  gradBtn: 'linear-gradient(135deg, #C9971E 0%, #E8BE52 50%, #F3D98A 100%)',
  gradBtnFg: '#ffffff',
  gradShadow: '0 6px 20px rgba(201,151,30,0.35)',
  error: '#D97757',
  errorBg: 'rgba(217,119,87,0.10)',
  favorite: '#E8577B',
  favoriteBg: 'rgba(232,87,123,0.10)',
  ghostBorder: '#4FB6B0',
  ghostFg: '#4FB6B0',
  ghostActive: 'rgba(79,182,176,0.08)',
  geoFg: 'rgba(201,151,30,0.07)',
  geoBg: 'rgba(201,151,30,0.03)',
  bismillahFg: 'rgba(158,118,20,0.55)',
};

export const darkTheme: ThemeTokens = {
  pageBg: '#091830',
  card: '#0D2040',
  cardShadow: '0 8px 36px rgba(0,0,0,0.55), 0 1px 6px rgba(0,0,0,0.35)',
  cardBorder: 'rgba(201,151,30,0.22)',
  header: '#070F20',
  headerFg: '#FBF6EC',
  headerMuted: 'rgba(251,246,236,0.45)',
  headerIcon: 'rgba(251,246,236,0.09)',
  ribbon: 'rgba(79,182,176,0.06)',
  ribbonFg: 'rgba(243,217,138,0.45)',
  arabicFg: '#EDE8DC',
  transFg: '#8A9BB0',
  metaFg: 'rgba(243,217,138,0.38)',
  border: 'rgba(201,151,30,0.18)',
  badgeBg: 'rgba(79,182,176,0.18)',
  badgeFg: '#4FB6B0',
  numBg: 'linear-gradient(135deg, #7A5A10, #C9971E)',
  numFg: '#FBF6EC',
  tafsirBg: 'rgba(79,182,176,0.05)',
  tafsirLabel: '#4FB6B0',
  divGlow: '#C9971E',
  primary: '#F3D98A',
  primaryFg: '#0F2647',
  accent: '#4FB6B0',
  accentFg: '#0F2647',
  navDis: '#0D1E36',
  navDisFg: '#2A3D55',
  footerBg: '#070F20',
  footerFg: '#4FB6B0',
  footerBorder: 'rgba(79,182,176,0.10)',
  gradBtn: 'linear-gradient(135deg, #7A5A10 0%, #C9971E 50%, #E8BE52 100%)',
  gradBtnFg: '#0F2647',
  gradShadow: '0 6px 22px rgba(201,151,30,0.28)',
  error: '#D97757',
  errorBg: 'rgba(217,119,87,0.14)',
  favorite: '#F2809F',
  favoriteBg: 'rgba(242,128,159,0.16)',
  ghostBorder: '#4FB6B0',
  ghostFg: '#4FB6B0',
  ghostActive: 'rgba(79,182,176,0.10)',
  geoFg: 'rgba(201,151,30,0.07)',
  geoBg: 'rgba(201,151,30,0.03)',
  bismillahFg: 'rgba(201,151,30,0.48)',
};

export const themes: Record<ThemeMode, ThemeTokens> = {
  light: lightTheme,
  dark: darkTheme,
};
