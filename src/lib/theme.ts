'use client';

import {useEffect, useState} from 'react';

export const THEME_KEY = 'ka-theme';

/** Runs in <head> before paint: dark by default, the visitor's saved choice if any. */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t='dark';try{var s=localStorage.getItem('${THEME_KEY}');if(s==='light'||s==='dark')t=s}catch(e){}d.dataset.theme=t;})();`;

export function useTheme() {
  const [dark, setDark] = useState(true);

  // The head script already applied the theme; read it after hydration.
  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== 'light');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0e1015' : '#e8ebf1');
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch {
      /* not persisted; fine */
    }
  };

  return [dark, toggle] as const;
}
