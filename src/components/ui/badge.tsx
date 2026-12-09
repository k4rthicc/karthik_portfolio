import {cn} from '@/lib/utils';
import type {ReactNode} from 'react';

/** shadcn/ui-style badge. Technical parts are crisp (4px), not pills. */
export function Badge({children, className, tone = 'line'}: {children: ReactNode; className?: string; tone?: 'line' | 'accent'}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[4px] px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em]',
        tone === 'accent' ? 'bg-disc/15 text-[color-mix(in_oklab,var(--disc)_70%,var(--ink))]' : 'border border-line text-mute',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Tbd({children}: {children: string}) {
  return (
    <span className="inline-flex items-center rounded-[4px] border border-dashed border-sun/70 px-2 py-0.5 font-mono text-[11px] tracking-[0.04em] text-sun" title="Placeholder: add your real number">
      {children.replace(/^TBD:\s*/, '+ ')}
    </span>
  );
}
