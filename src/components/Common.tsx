import React, { ReactNode } from 'react';

export const Container: React.FC<{ children: ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export const GradientText: React.FC<{ children: ReactNode }> = ({ children }) => (
  <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 bg-clip-text text-transparent">
    {children}
  </span>
);

export const GlassmorphicCard: React.FC<{
  children: ReactNode;
  className?: string;
  hover?: boolean;
}> = ({ children, className = '', hover = true }) => (
  <div
    className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl ${
      hover ? 'transition-all duration-300 hover:border-gold-500/50 hover:bg-white/10' : ''
    } ${className}`}
  >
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
    primary: 'bg-gradient-to-r from-gold-500 to-gold-600 text-black hover:from-gold-400 hover:to-gold-500',
    secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20',
    outline: 'border-2 border-gold-500 text-gold-400 hover:bg-gold-500/10',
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
    success: 'bg-green-500/20 text-green-400 border border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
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
    <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">{children}</h2>
    {subtitle && <p className="text-lg text-gray-400">{subtitle}</p>}
  </div>
);
