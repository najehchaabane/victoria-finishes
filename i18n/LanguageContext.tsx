import React, { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { en, Dict } from './en';
import { fr } from './fr';

export type Lang = 'en' | 'fr';

const DICTS: Record<Lang, Dict> = { en, fr };
const STORAGE_KEY = 'vf-lang';
const FR_PREFIX = '/fr';

/** True when the router path is under /fr (e.g. "/fr", "/fr/products/vinyl-wrap"). */
const isFrenchPath = (pathname: string) => pathname === FR_PREFIX || pathname.startsWith(FR_PREFIX + '/');

/** Removes the /fr prefix: "/fr/products/x" -> "/products/x", "/fr" -> "/". */
export const stripLang = (pathname: string) =>
  isFrenchPath(pathname) ? pathname.slice(FR_PREFIX.length) || '/' : pathname;

/** Adds the language prefix to an app path. Keeps any "#section" part: "/#showroom" -> "/fr#showroom". */
const withLang = (path: string, lang: Lang) => {
  if (lang === 'en') return path;
  const hashIndex = path.indexOf('#');
  const pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const base = pathname === '' || pathname === '/' ? FR_PREFIX : FR_PREFIX + pathname;
  return base + hash;
};

const readSavedLang = (): Lang | null => {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'en' || value === 'fr' ? value : null;
  } catch {
    return null;
  }
};

const saveLang = (lang: Lang) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage unavailable (private mode, blocked cookies): the choice just isn't remembered.
  }
};

interface LanguageContextValue {
  lang: Lang;
  t: Dict;
  /** Prefix an internal path for the current language. */
  localePath: (path: string) => string;
  /** Go to the same page in the other language and remember the choice. */
  switchLang: (lang: Lang) => void;
  /** True on the home page in either language. */
  isHome: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang: Lang = isFrenchPath(location.pathname) ? 'fr' : 'en';
  const t = DICTS[lang];

  // Plain root visit (#/ or no hash) + saved French choice -> open the French home page.
  // Any other link already names its language (with or without /fr) and is left alone.
  useEffect(() => {
    if (location.pathname === '/' && readSavedLang() === 'fr') {
      navigate(withLang('/' + location.hash, 'fr'), { replace: true });
    }
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en';
    document.title = t.meta.title;
  }, [lang, t]);

  const localePath = useCallback((path: string) => withLang(path, lang), [lang]);

  const switchLang = useCallback(
    (target: Lang) => {
      saveLang(target);
      if (target === lang) return;
      navigate(withLang(stripLang(location.pathname), target) + location.search);
    },
    [lang, location.pathname, location.search, navigate]
  );

  const value = useMemo(
    () => ({ lang, t, localePath, switchLang, isHome: stripLang(location.pathname) === '/' }),
    [lang, t, localePath, switchLang, location.pathname]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
};
