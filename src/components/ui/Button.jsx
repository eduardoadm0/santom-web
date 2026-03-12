import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Button = forwardRef(({ className, variant = 'primary', size = 'default', asChild = false, href, children, ...props }, ref) => {
  const Comp = href ? 'a' : 'button';
  
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-santom-accent disabled:pointer-events-none disabled:opacity-50 overflow-hidden relative group";
  
  const variants = {
    primary: "bg-santom-dark text-white hover:scale-[1.03] shadow-soft hover:shadow-glow",
    secondary: "bg-white text-santom-dark border border-santom-border hover:bg-santom-light hover:scale-[1.03]",
    outline: "border-2 border-white text-white hover:bg-white hover:text-santom-dark hover:scale-[1.03]",
    ghost: "hover:bg-santom-light text-santom-dark",
    link: "text-santom-blue underline-offset-4 hover:underline"
  };
  
  const sizes = {
    default: "h-11 px-6 py-2 text-sm",
    sm: "h-9 px-4 text-xs",
    lg: "h-14 px-8 text-base",
    icon: "h-11 w-11"
  };

  return (
    <Comp
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      ref={ref}
      href={href}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* Shine effect for primary button */}
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0 rounded-full" />
      )}
      {/* Slide effect overlay for secondary/outline */}
      {(variant === 'secondary' || variant === 'outline') && (
        <div className="absolute inset-0 bg-santom-dark/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0 rounded-full" />
      )}
    </Comp>
  );
});

Button.displayName = 'Button';
export { Button };
