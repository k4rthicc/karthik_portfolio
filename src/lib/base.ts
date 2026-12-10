/** Site-relative path → path under the deploy prefix (e.g. /karthik_portfolio on GitHub Pages). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const withBase = (p: string) => (p.startsWith('/') && !p.startsWith('//') ? `${BASE}${p}` : p);
