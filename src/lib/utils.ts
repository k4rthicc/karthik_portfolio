import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Values the brief didn't give: written as `TBD: …` in content, shown as a dashed chip. */
export const isTbd = (s: string) => s.startsWith('TBD:');
