import React from 'react';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: 'a';
    href: string;
  };

export type LiquidGlassButtonProps = ButtonAsButton | ButtonAsAnchor;

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export const LiquidGlassButton: React.FC<LiquidGlassButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const glassClass = variant === 'primary' ? 'liquid-glass' : 'liquid-glass-subtle';
  const baseClasses = [
    glassClass,
    SIZE_CLASSES[size],
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide text-white',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60',
    'disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = props;
    return (
      <a className={baseClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
};
