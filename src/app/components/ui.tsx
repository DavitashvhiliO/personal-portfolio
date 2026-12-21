import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'group/btn relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md t-label whitespace-nowrap select-none ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out)] ' +
  'active:scale-[0.97] active:duration-100 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover',
  secondary: 'bg-secondary text-fg hover:bg-secondary-hover',
  outline: 'bg-canvas text-fg border border-line-strong shadow-xs hover:bg-hover',
  ghost: 'text-fg hover:bg-hover',
};

const sizes: Record<Size, string> = {
  md: 'h-11 sm:h-9 px-3.5 sm:px-4',
  lg: 'h-11 sm:h-10 px-6',
};

/** Icon that nudges along its own direction on hover. */
function BtnIcon({ icon: Icon, nudge }: { icon: LucideIcon; nudge?: 'x' | 'y' | 'xy' }) {
  const move =
    nudge === 'x'
      ? 'group-hover/btn:translate-x-0.5'
      : nudge === 'y'
        ? 'group-hover/btn:translate-y-0.5'
        : nudge === 'xy'
          ? 'group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5'
          : '';
  return (
    <Icon
      aria-hidden
      size={16}
      strokeWidth={1.33}
      className={cx('shrink-0 transition-transform duration-300 ease-[var(--ease-out)]', move)}
    />
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  nudge?: 'x' | 'y' | 'xy';
  children?: ReactNode;
  className?: string;
}

export const Button = forwardRef<HTMLButtonElement, CommonProps & ComponentPropsWithoutRef<'button'>>(
  ({ variant = 'outline', size = 'md', icon, nudge, children, className, ...rest }, ref) => (
    <button ref={ref} type="button" className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {icon && <BtnIcon icon={icon} nudge={nudge} />}
    </button>
  ),
);
Button.displayName = 'Button';

export const LinkButton = forwardRef<HTMLAnchorElement, CommonProps & ComponentPropsWithoutRef<'a'>>(
  ({ variant = 'outline', size = 'md', icon, nudge, children, className, ...rest }, ref) => (
    <a ref={ref} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {icon && <BtnIcon icon={icon} nudge={nudge} />}
    </a>
  ),
);
LinkButton.displayName = 'LinkButton';

export const IconButton = forwardRef<
  HTMLButtonElement,
  { icon: LucideIcon; label: string; variant?: Variant; className?: string; children?: ReactNode } & ComponentPropsWithoutRef<'button'>
>(({ icon: Icon, label, variant = 'outline', className, children, ...rest }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={label}
    title={label}
    className={cx(base, variants[variant], 'size-11 sm:size-9 p-0', className)}
    {...rest}
  >
    {children ?? <Icon aria-hidden size={16} strokeWidth={1.33} />}
  </button>
));
IconButton.displayName = 'IconButton';

/** Status badge: Live (pulsing brand dot) or Neutral. */
export function Badge({ tone = 'live', children, className }: { tone?: 'live' | 'neutral'; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-sm border border-line bg-canvas px-2 py-1 t-caption text-fg',
        className,
      )}
    >
      <span className="relative flex size-2">
        {tone === 'live' && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--status-success)] opacity-60 [animation-duration:2s]" />
        )}
        <span
          className={cx(
            'relative size-2 rounded-full',
            tone === 'live' ? 'bg-[var(--status-success)]' : 'bg-[var(--status-neutral)]',
          )}
        />
      </span>
      {children}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-line bg-secondary px-3 py-1 t-caption text-fg transition-colors duration-300 hover:border-line-strong hover:bg-secondary-hover">
      {children}
    </span>
  );
}
