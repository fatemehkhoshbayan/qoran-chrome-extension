import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface IIconButtonProps {
  icon: ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  title?: string;
  disabled?: boolean;
  size?: number;
  background?: string;
  color?: string;
  className?: string;
}

/** Circular, icon-only button used for header actions, the favorite heart, and Prev/Next nav. */
function IconButton({
  icon,
  onClick,
  ariaLabel,
  title,
  disabled,
  size = 32,
  background,
  color,
  className,
}: IIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title ?? ariaLabel}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full transition-all active:scale-90 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      style={{ width: size, height: size, background, color }}
    >
      {icon}
    </button>
  );
}

export default IconButton;
