import { ChevronRight } from 'lucide-react';
import { useTheme } from '@/theme';
import type { ISettingsRowProps } from './interfaces';

export function SettingsRow({
  icon,
  label,
  subtitle,
  badge,
  disabled = false,
  onClick,
}: ISettingsRowProps) {
  const { tokens, typography } = useTheme();

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-opacity disabled:cursor-default"
      style={{
        borderBottom: `0.5px solid ${tokens.border}`,
        opacity: disabled ? 0.55 : 1,
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span style={{ color: disabled ? tokens.metaFg : tokens.accent }}>{icon}</span>
        <span
          style={{ ...typography.settingsLabel, color: disabled ? tokens.metaFg : tokens.arabicFg }}
        >
          {label}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {badge ? (
          <span
            className="rounded-full px-2.5 py-1"
            style={{
              ...typography.settingsBadge,
              background: tokens.ghostActive,
              color: tokens.metaFg,
            }}
          >
            {badge}
          </span>
        ) : (
          subtitle && (
            <span
              className="max-w-32 truncate"
              style={{ ...typography.settingsSubtitle, color: tokens.metaFg }}
            >
              {subtitle}
            </span>
          )
        )}
        {!disabled && !badge && (
          <ChevronRight size={16} style={{ color: tokens.metaFg }} aria-hidden />
        )}
      </div>
    </button>
  );
}
