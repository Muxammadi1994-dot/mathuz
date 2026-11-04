'use client';

import { useEffect } from 'react';

/** Excalidraw sets <html lang> to its own UI language (English when it has no Uzbek); keep the page's language. */
export function useKeepLang(locale: string) {
  useEffect(() => {
    const el = document.documentElement;
    const fix = () => {
      if (el.lang !== locale) el.lang = locale;
    };
    fix();
    const mo = new MutationObserver(fix);
    mo.observe(el, { attributes: true, attributeFilter: ['lang'] });
    return () => mo.disconnect();
  }, [locale]);
}
