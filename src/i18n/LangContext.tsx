import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { strings, type Lang, type Strings } from './strings';

interface LangValue {
  lang: Lang;
  t: Strings;
  dir: 'ltr' | 'rtl';
  /** Attributes for text written in the OTHER language (e.g. the name line in the second script). */
  alt: { lang: Lang; dir: 'ltr' | 'rtl' };
  toggle: () => void;
}

const LangContext = createContext<LangValue | null>(null);

const readLang = (): Lang => {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return document.documentElement.lang === 'ar' ? 'ar' : 'en';
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);
  const value = useMemo<LangValue>(
    () => ({
      lang,
      t: strings[lang],
      dir,
      alt: lang === 'ar' ? { lang: 'en', dir: 'ltr' } : { lang: 'ar', dir: 'rtl' },
      toggle,
    }),
    [lang, dir, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
