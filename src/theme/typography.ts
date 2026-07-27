import type { CSSProperties } from 'react';

/**
 * Centralized font-size scale for the app. Reference these by name (e.g.
 * `typography.arabicVerse`) instead of hardcoding `fontSize`/`lineHeight`
 * literals inline, so the whole app's type scale can be tuned from one place.
 */
export const typography: Record<string, CSSProperties> = {
  headerEyebrow: { fontSize: '10px', letterSpacing: '0.13em', fontWeight: 600 },
  headerGreeting: { fontSize: '13.5px', fontWeight: 500 },
  dateRibbon: { fontSize: '11px', letterSpacing: '0.07em', fontWeight: 500 },
  footerLink: { fontSize: '12px', fontWeight: 500 },
  favoriteCount: { fontSize: '10px', fontWeight: 700 },
  authLabel: { fontSize: '11px', fontWeight: 500 },
  authError: { fontSize: '10px' },

  bismillah: { fontSize: '24px',fontWeight: 700, lineHeight: 1.6, letterSpacing: '0.03em' },
  badgeLabel: { fontSize: '11px', letterSpacing: '0.14em', fontWeight: 700 },
  badgeMeta: { fontSize: '10px', letterSpacing: '0.05em' },
  verseNumber: { fontSize: '12px', fontWeight: 600 },
  arabicVerse: { fontSize: '30px', lineHeight: 2.2, wordSpacing: '0.06em' },
  translation: { fontSize: '13.5px', lineHeight: 1.8, fontStyle: 'italic' },
  reference: { fontSize: '11px', letterSpacing: '0.06em' },

  tafsirLabel: { fontSize: '9.5px', letterSpacing: '0.14em', fontWeight: 700 },
  tafsirText: { fontSize: '13px', lineHeight: 1.8 },
  actionLabel: { fontSize: '14px', fontWeight: 600 },
  settingsTitle: { fontSize: '16px', fontWeight: 500 },
  settingsSection: { fontSize: '12px', letterSpacing: '0.04em', fontWeight: 600 },
  settingsLabel: { fontSize: '15px', fontWeight: 500 },
  settingsSubtitle: { fontSize: '12px' },
  settingsBadge: { fontSize: '12px', fontWeight: 500 },
};

export type TypographyKey = keyof typeof typography;
