import React, { ReactNode } from 'react';

export const Container: React.FC<{ children: ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export const GradientText: React.FC<{ children: ReactNode }> = ({ children }) => (
  <span className="bg-gradient-to-r from-[var(--accent-green)] via-[var(--gold)] to-[var(--accent-red)] bg-clip-text text-transparent">
    {children}
  </span>
);

export const GlassmorphicCard: React.FC<{
  children: ReactNode;
  className?: string;
  hover?: boolean;
}> = ({ children, className = '', hover = true }) => (
  <div className={`rounded-2xl border border-subtle robotic-panel ${hover ? 'transition-all duration-300 hover:border-accent-green hover:shadow-[0_8px_40px_rgba(0,230,118,0.06)]' : ''} ${className}`}>
    {children}
  </div>
);

export const Button: React.FC<{
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
}> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  target,
  type = 'button',
}) => {
  const baseStyles =
    'font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center';

  const variants = {
    primary: 'bg-accent-green text-black hover:brightness-95',
    secondary: 'robotic-panel text-foreground border border-subtle hover:brightness-105',
    outline: 'border-2 border-subtle text-foreground hover:bg-accent-green/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const Element = href ? 'a' : 'button';

  return (
    <Element
      href={href}
      target={target}
      type={href ? undefined : type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Element>
  );
};

export const Badge: React.FC<{ children: ReactNode; variant?: 'success' | 'warning' | 'danger' }> = ({
  children,
  variant = 'success',
}) => {
  const variants = {
    success: 'bg-accent-green/20 text-accent-green border border-accent-green/30',
    warning: 'bg-gold-300/20 text-gold-300 border border-gold-300/30',
    danger: 'bg-accent-red/20 text-accent-red border border-accent-red/30',
  };

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

export const SectionTitle: React.FC<{ children: ReactNode; subtitle?: string }> = ({
  children,
  subtitle,
}) => (
  <div className="mb-12 text-center">
    <h2 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">{children}</h2>
    {subtitle && <p className="text-lg text-muted">{subtitle}</p>}
  </div>
);
