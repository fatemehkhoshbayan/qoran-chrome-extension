import { Moon, Settings, Sun } from 'lucide-react';
import quranLogo from '/public/logo.png';
import { AuthBar } from '@/features';
import { useSession } from '@/services';
import { useTheme } from '@/theme';
import { IconButton } from '@/ui';
import type { IHeaderProps } from './interfaces';

export default function Header({ onOpenSettings, isSettingsOpen = false }: IHeaderProps) {
  const { tokens, typography, isDark, toggleTheme } = useTheme();
  const { isLoggedIn, user } = useSession();

  return (
    <header
      className="flex shrink-0 items-center gap-2 px-4 py-3 transition-colors duration-500"
      style={{ background: tokens.header }}
    >
      <img
        src={quranLogo}
        alt="Daily Quran logo"
        className="h-8 w-8 shrink-0 rounded-lg object-contain"
      />

      <div className="min-w-0 flex-1">
        <p className="uppercase" style={{ ...typography.headerEyebrow, color: tokens.headerMuted }}>
          Daily Quran
        </p>
        <p
          className="truncate leading-tight"
          style={{ ...typography.headerGreeting, color: tokens.headerFg }}
        >
          {isLoggedIn && user ? `Salam, ${user.first_name}` : 'Salam, Guest'}
        </p>
      </div>

      {onOpenSettings && (
        <IconButton
          icon={<Settings size={13} />}
          onClick={onOpenSettings}
          ariaLabel={isSettingsOpen ? 'Close settings' : 'Open settings'}
          background={isSettingsOpen ? tokens.accent : tokens.headerIcon}
          color={isSettingsOpen ? tokens.accentFg : tokens.headerMuted}
          className="rounded-lg hover:opacity-80"
        />
      )}

      <IconButton
        icon={isDark ? <Sun size={13} /> : <Moon size={13} />}
        onClick={toggleTheme}
        ariaLabel="Toggle theme"
        background={tokens.headerIcon}
        color={tokens.headerMuted}
        className="rounded-lg hover:opacity-80"
      />

      <AuthBar />
    </header>
  );
}
