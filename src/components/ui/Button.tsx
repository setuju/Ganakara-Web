import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', ...props }, ref) => {
    const baseStyle = "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary: "bg-brand text-white hover:bg-brand-hover shadow-sm",
      secondary: "bg-surface text-ink border border-card-border hover:bg-surface-border/50 dark:bg-card dark:text-foreground dark:border-card-border dark:hover:bg-surface-border/20",
      ghost: "text-ink-muted hover:bg-surface hover:text-ink dark:hover:bg-surface-border/20",
      danger: "bg-semantic-expense text-white hover:bg-red-600 shadow-sm",
    };

    return (
      <button ref={ref} className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />
    );
  }
);
Button.displayName = 'Button';
