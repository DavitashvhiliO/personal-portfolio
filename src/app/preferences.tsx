import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { content, type Content, type Lang } from './content';
import { META, SITE } from '@/meta';

export type Theme = 'dark' | 'light';

interface Preferences {
  lang: Lang;
  t: Content;
  toggleLang: () => void;
  theme: Theme;
  /** Switches theme; when an origin is given the new theme grows out of it as a circle. */
  toggleTheme: (origin?: { x: number; y: number }) => void;
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
}

const Ctx = createContext<Preferences | null>(null);

function initialLang(): Lang {
  const path = window.location.pathname;
  if (path.startsWith('/ka')) return 'ka';
  if (path.startsWith('/en')) return 'en';
  const stored = localStorage.getItem('lang');
  if (stored === 'ka' || stored === 'en') return stored;
  return 'en';
}

function initialTheme(): Theme {
  const attr = document.documentElement.dataset.theme;
  return attr === 'light' ? 'light' : 'dark';
}


export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [sheetOpen, setSheetOpen] = useState(false);
  const t = content[lang];

  // Language: <html lang>, URL, title and social meta stay in sync with the active locale.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    // The server reads this cookie to send "/" straight to the last language used.
    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
    const path = `/${lang}`;
    if (window.location.pathname !== path) {
      window.history.replaceState(null, '', path + window.location.hash);
    }
    const url = SITE + path;
    document.title = t.meta.title;
    const set = (sel: string, value: string) => document.querySelector(sel)?.setAttribute('content', value);
    set('meta[name="title"]', t.meta.title);
    set('meta[name="description"]', t.meta.description);
    set('meta[property="og:title"]', t.meta.title);
    set('meta[property="og:description"]', t.meta.description);
    set('meta[property="og:url"]', url);
    set('meta[property="og:locale"]', META[lang].locale);
    set('meta[property="og:locale:alternate"]', META[lang === 'ka' ? 'en' : 'ka'].locale);
    set('meta[property="og:image"]', META[lang].image);
    set('meta[property="og:image:alt"]', META[lang].imageAlt);
    set('meta[property="twitter:image"]', META[lang].image);
    set('meta[property="twitter:title"]', t.meta.title);
    set('meta[property="twitter:description"]', t.meta.description);
    set('meta[property="twitter:url"]', url);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [lang, t]);

  const syncThemeDom = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#000000' : '#ffffff');
    setTheme(next);
  }, []);

  const applyTheme = useCallback(
    (next: Theme) => {
      localStorage.setItem('theme', next);
      syncThemeDom(next);
    },
    [syncThemeDom],
  );

  // Follow live OS theme changes while the user hasn't picked a theme manually.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') return;
      syncThemeDom(e.matches ? 'light' : 'dark');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [syncThemeDom]);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
      if (!origin || reduce || !doc.startViewTransition) {
        applyTheme(next);
        return;
      }
      const { x, y } = origin;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = doc.startViewTransition(() => flushSync(() => applyTheme(next)));
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      });
    },
    [theme, applyTheme],
  );

  const toggleLang = useCallback(() => {
    const next: Lang = lang === 'ka' ? 'en' : 'ka';
    localStorage.setItem('lang', next);
    setLang(next);
  }, [lang]);

  const value = useMemo(
    () => ({ lang, t, toggleLang, theme, toggleTheme, sheetOpen, setSheetOpen }),
    [lang, t, toggleLang, theme, toggleTheme, sheetOpen],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePrefs must be used inside PreferencesProvider');
  return ctx;
}
