import { useState } from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { useSession } from '@/services/auth/auth.hooks';
import authServices from '@/services/auth/auth.services';
import { useTheme } from '@/theme';

export function AuthBar() {
  const { isLoggedIn } = useSession();
  const { tokens, typography } = useTheme();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    setIsLoggingIn(true);
    setError(null);
    try {
      await authServices.login();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function handleLogout() {
    try {
      await authServices.logout();
    } catch {
      // storage is cleared by authServices.logout() regardless
    }
  }

  const liveMessage = isLoggingIn
    ? 'A sign-in tab has opened. Please complete login there.'
    : (error ?? '');

  return (
    <div className="flex flex-col items-end gap-1">
      {/* Screen-reader announcements for the async login flow */}
      <span role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </span>

      <button
        type="button"
        onClick={isLoggedIn ? handleLogout : handleLogin}
        disabled={isLoggingIn}
        aria-busy={isLoggingIn}
        aria-label={isLoggedIn ? 'Logout' : 'Login with Quran.com'}
        className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition-all hover:opacity-80 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ ...typography.authLabel, background: tokens.headerIcon, color: tokens.headerMuted }}
      >
        {isLoggingIn ? (
          <>
            <span
              className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent"
              aria-hidden
            />
            Waiting…
          </>
        ) : isLoggedIn ? (
          <>
            <LogOut size={11} aria-hidden />
            Logout
          </>
        ) : (
          <>
            <LogIn size={11} aria-hidden />
            Login
          </>
        )}
      </button>
      {error && (
        <p style={{ ...typography.authError, color: tokens.error }} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
