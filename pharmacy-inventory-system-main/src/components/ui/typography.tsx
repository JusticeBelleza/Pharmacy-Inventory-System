import { cva } from 'class-variance-authority';
import { cn } from '@/lib';
import type { VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';

export const typographyVariants = cva(
  '',
  {
    variants: {
      variant: {
        heading1: 'text-4xl md:text-5xl',
        heading2: 'text-3xl md:text-4xl',
        heading3: 'text-2xl md:text-3xl',
        heading4: 'text-xl md:text-2xl',
        paragraph: 'text-base md:text-lg',
        small: 'text-sm md:text-base',
        mini: 'text-xs md:text-sm',
        code: 'text-base md:text-lg',
      },
      weight: {
        regular: 'font-normal',
        medium: 'font-medium',
        bold: 'font-bold',
      },
    },
    defaultVariants: {
      variant: 'paragraph',
      weight: 'regular',
    },
  },
);

const variantElementMap = {
  heading1: 'h1',
  heading2: 'h2',
  heading3: 'h3',
  heading4: 'h4',
  paragraph: 'p',
  small: 'span',
  mini: 'span',
  code: 'code',
} as const;

export function Typography({
  className,
  variant = 'paragraph',
  weight = 'regular',
  ...props
}: HTMLAttributes<HTMLElement> & VariantProps<typeof typographyVariants>) {
  const Comp = variantElementMap[variant || 'paragraph'];

  return (
    <Comp
      data-slot='typography'
      data-variant={variant}
      data-weight={weight}
      className={cn(typographyVariants({ variant, weight, className }))}
      {...props}
    />
  );
}
