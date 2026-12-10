import { useId, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SparkleStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('h-3.5 w-3.5 shrink-0 text-[#FB3602]', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
    >
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
    </svg>
  );
}

export function EyebrowPill({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#161616] px-3.5 py-1.5 text-xs font-medium text-white',
        className
      )}
    >
      <SparkleStar />
      <span>{label}</span>
    </span>
  );
}

interface WeblanceButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

export function WeblanceButton({
  href,
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  children,
  className,
}: WeblanceButtonProps) {
  const classes = cn(
    'group inline-flex items-center justify-between gap-3 rounded-[14px] bg-[#FB3602] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#e02f00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB3602]/60',
    fullWidth ? 'w-full' : 'w-auto',
    disabled && 'pointer-events-none opacity-60',
    className
  );

  const badge = (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-[#FB3602] transition-transform duration-200 group-hover:translate-x-0.5">
      <ArrowRight className="h-4 w-4" />
    </span>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        <span>{children}</span>
        {badge}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{children}</span>
      {badge}
    </button>
  );
}

export function CircularSeal({ className }: { className?: string }) {
  const pathId = useId();

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex h-24 w-24 shrink-0 items-center justify-center select-none',
        className
      )}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#FB3602" />
        <circle cx="60" cy="60" r="24" fill="#FFFFFF" />
        <text
          fill="#FFFFFF"
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="1.8"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            FIXED QUOTES · 1-DAY SUPPORT ·
          </textPath>
        </text>
      </svg>
      <span className="pointer-events-none absolute flex h-8 w-8 items-center justify-center">
        <SparkleStar className="h-4 w-4 text-[#FB3602]" />
      </span>
    </div>
  );
}
