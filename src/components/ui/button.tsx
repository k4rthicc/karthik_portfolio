import {cva, type VariantProps} from 'class-variance-authority';
import Link from 'next/link';
import type {ComponentProps} from 'react';
import {cn} from '@/lib/utils';

/** shadcn/ui-style button, styled to the site's tokens. Actions are pills. */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[14px] font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.2,0.7,0.1,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-disc focus-visible:ring-offset-2 focus-visible:ring-offset-page active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary: 'bg-disc text-white hover:bg-[color-mix(in_oklab,var(--disc)_86%,white)]',
        ink: 'bg-ink text-page hover:opacity-90',
        ghost: 'border border-line text-ink hover:border-ink/40 hover:bg-line/50',
      },
      size: {sm: 'h-9 px-4', md: 'h-11 px-5', lg: 'h-12 px-6 text-[15px]'},
    },
    defaultVariants: {variant: 'primary', size: 'md'},
  },
);

type Props = ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

export function ButtonLink({className, variant, size, ...props}: Props) {
  return <Link className={cn(buttonVariants({variant, size}), className)} {...props} />;
}
