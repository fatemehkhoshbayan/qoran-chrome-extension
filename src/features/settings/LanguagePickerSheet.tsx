import { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { useTheme } from '@/theme';
import type { ILanguagePickerSheetProps } from './interfaces';

export default function LanguagePickerSheet({
  languages,
  selectedLanguage,
  isUpdating,
  onSelect,
  onClose,
}: ILanguagePickerSheetProps) {
  const { tokens, typography } = useTheme();
  const [query, setQuery] = useState('');

  const filteredLanguages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return languages;

    return languages.filter(language => {
      const haystack = [
        language.name,
        language.native_name,
        language.defaultTranslation.name,
        language.defaultTranslation.author_name,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [languages, query]);

  return (
    <div
      className="absolute inset-0 z-20 flex flex-col justify-end"
      style={{ background: 'rgba(0,0,0,0.45)' }}
      onClick={onClose}
      role="presentation"
    >
      <div
        className="flex max-h-[78%] flex-col overflow-hidden rounded-t-2xl"
        style={{ background: tokens.card }}
        onClick={event => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Translation language"
      >
        <div className="mx-auto mt-3 h-1 w-9 rounded-full" style={{ background: tokens.border }} />

        <p
          className="px-5 pt-4 pb-3"
          style={{ ...typography.settingsTitle, color: tokens.arabicFg }}
        >
          Translation language
        </p>

        <div className="px-5 pb-3">
          <div
            className="flex items-center gap-2 rounded-xl px-3 py-2"
            style={{ background: tokens.pageBg, border: `0.5px solid ${tokens.border}` }}
          >
            <Search size={16} style={{ color: tokens.metaFg }} aria-hidden />
            <input
              type="text"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search languages"
              className="w-full bg-transparent text-sm outline-none"
              style={{ color: tokens.arabicFg }}
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 scrollbar-none overflow-y-auto pb-4">
          {filteredLanguages.map(language => {
            const isSelected =
              selectedLanguage?.defaultTranslation.id === language.defaultTranslation.id;

            return (
              <button
                key={language.defaultTranslation.id}
                type="button"
                disabled={isUpdating}
                onClick={() => {
                  onSelect(language);
                  onClose();
                }}
                className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  borderTop: `0.5px solid ${tokens.border}`,
                  background: isSelected ? tokens.ghostActive : 'transparent',
                }}
              >
                <div className="min-w-0">
                  <p style={{ ...typography.settingsLabel, color: tokens.arabicFg }}>
                    {language.name}
                  </p>
                  <p style={{ ...typography.settingsSubtitle, color: tokens.metaFg }}>
                    {isSelected ? language.defaultTranslation.name : language.native_name}
                  </p>
                </div>
                {isSelected && <Check size={18} style={{ color: tokens.accent }} aria-hidden />}
              </button>
            );
          })}

          {filteredLanguages.length === 0 && (
            <p className="px-5 py-6 text-center text-sm" style={{ color: tokens.metaFg }}>
              No languages match your search.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
