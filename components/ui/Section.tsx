import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';
import React from 'react';

const sectionVariants = cva(
  'w-full',
  {
    variants: {
      padding: {
        none: '',
        sm: 'px-4 md:px-8',
        md: 'px-5 md:px-20',
        lg: 'px-8 md:px-32',
      },
      spacing: {
        none: '',
        sm: 'mt-10',
        md: 'mt-20',
        lg: 'mt-32',
      }
    },
    defaultVariants: {
      padding: 'md',
      spacing: 'none',
    }
  }
);

interface SectionProps 
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: React.ElementType;
}

export const Section: React.FC<SectionProps> = ({
  className,
  padding,
  spacing,
  as: Component = 'section',
  children,
  ...props
}) => {
  return (
    <Component
      className={cn(sectionVariants({ padding, spacing }), className)}
      {...props}
    >
      {children}
    </Component>
  );
};
