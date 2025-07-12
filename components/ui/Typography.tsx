import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';
import React from 'react';

const typographyVariants = cva(
  'text-foreground',
  {
    variants: {
      variant: {
        h1: 'text-6xl font-bold leading-tight tracking-tight',
        h2: 'text-5xl font-bold leading-tight tracking-tight',
        h3: 'text-4xl font-semibold leading-tight tracking-normal',
        h4: 'text-3xl font-semibold leading-snug tracking-normal',
        h5: 'text-2xl font-medium leading-snug',
        h6: 'text-xl font-medium leading-normal',
        body: 'text-2xl leading-relaxed',
        bodySmall: 'text-xl leading-relaxed',
        caption: 'text-base leading-normal',
        small: 'text-sm leading-normal font-medium',
      },
      textColor: {
        primary: 'text-foreground',
        secondary: 'text-text-secondary',
        accent: 'text-primary',
        muted: 'text-muted-foreground',
      },
      weight: {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
      }
    },
    defaultVariants: {
      variant: 'body',
      textColor: 'primary',
    }
  }
);

interface TypographyProps 
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType;
  gradient?: boolean;
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
}

/**
 * Typography component with consistent styling and semantic HTML elements
 * Supports gradient text, custom weights, and proper accessibility
 */
export const Typography: React.FC<TypographyProps> = ({
  className,
  variant,
  color,
  textColor,
  weight,
  as,
  gradient,
  children,
  ...props
}) => {
  const Component = as || getDefaultElement(variant);
  const finalTextColor = color || textColor;
  
  return (
    <Component
      className={cn(
        typographyVariants({ variant, textColor: finalTextColor, weight }),
        gradient && 'bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Maps typography variants to appropriate semantic HTML elements
 */
function getDefaultElement(variant: TypographyProps['variant']): React.ElementType {
  switch (variant) {
    case 'h1': return 'h1';
    case 'h2': return 'h2';
    case 'h3': return 'h3';
    case 'h4': return 'h4';
    case 'h5': return 'h5';
    case 'h6': return 'h6';
    case 'caption':
    case 'small': return 'span';
    default: return 'p';
  }
}
