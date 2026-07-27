import { ChevronLeft, Languages, Mic, TextCursorInput } from 'lucide-react';
import { useTheme } from '@/theme';
import { SettingsRow } from './SettingsRow';
import type { ISettingsPanelProps } from './interfaces';

export default function SettingsPanel({
  selectedLanguage,
  onBack,
  onOpenLanguagePicker,
}: ISettingsPanelProps) {
  const { tokens, typography } = useTheme();

  const translationSubtitle = selectedLanguage
    ? `${selectedLanguage.name} · ${selectedLanguage.defaultTranslation.name}`
    : 'English';

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div
        className="flex shrink-0 items-center gap-2 px-4 py-3"
        style={{ background: tokens.header }}
      >
        <button
          type="button"
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-opacity hover:opacity-80"
          style={{ background: tokens.headerIcon, color: tokens.headerMuted }}
          aria-label="Back to reading"
        >
          <ChevronLeft size={18} />
        </button>
        <span style={{ ...typography.settingsTitle, color: tokens.headerFg }}>Settings</span>
      </div>

      <div className="min-h-0 flex-1 scrollbar-none overflow-y-auto px-4 py-4">
        <p
          className="mb-2 px-1 uppercase"
          style={{ ...typography.settingsSection, color: tokens.metaFg }}
        >
          Reading preferences
        </p>

        <div
          className="overflow-hidden rounded-xl"
          style={{ background: tokens.card, border: `0.5px solid ${tokens.border}` }}
        >
          <SettingsRow
            icon={<Languages size={20} />}
            label="Translation language"
            subtitle={translationSubtitle}
            onClick={onOpenLanguagePicker}
          />
          <SettingsRow icon={<Mic size={20} />} label="Reciter" badge="coming soon" disabled />
          <SettingsRow
            icon={<TextCursorInput size={20} />}
            label="Arabic script style"
            badge="coming soon"
            disabled
          />
        </div>
      </div>
    </div>
  );
}
