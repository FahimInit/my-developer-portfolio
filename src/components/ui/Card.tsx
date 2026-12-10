import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line-subtle bg-elevated transition-colors duration-200',
        interactive && 'hover:border-line-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
