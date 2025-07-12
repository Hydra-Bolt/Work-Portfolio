import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';
import React from 'react';

const cardVariants = cva(
  'rounded-lg transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'bg-card border border-border',
        elevated: 'bg-card border border-border shadow-lg hover:shadow-xl',
        ghost: 'bg-transparent',
        outline: 'border border-border bg-transparent',
      },
      size: {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
      },
      hover: {
        none: '',
        lift: 'hover:scale-105',
        glow: 'hover:shadow-primary/20 hover:shadow-lg',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      hover: 'none',
    }
  }
);

interface CardProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

/**
 * Card component with consistent theming and animation variants
 */
export const Card: React.FC<CardProps> = ({
  className,
  variant,
  size,
  hover,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(cardVariants({ variant, size, hover }), className)}
      {...props}
    >
      {children}
    </div>
  );
};
