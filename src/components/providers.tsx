import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ThemeCtx, ToastCtx, StyleCtx } from './contexts';
import { STYLE_KEYS, type StyleKey } from '../data/styles';

/* Contexts (contexts.ts) + hooks (hooks.ts) are split out so this file only
   exports components — mixed exports break React Fast Refresh. */

/* =========================================================================
   Toast — single live region, light-dismiss style confirmation.
   ========================================================================= */

export interface ToastMsg {
  id: number;
  text: string;
  tone: 'ok' | 'info' | 'warn';
}

export interface ToastApi {
  toast: (text: string, tone?: ToastMsg['tone']) => void;
}


export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastMsg[]>([]);
  const idRef = useRef(0);

  const toast = useCallback((text: string, tone: ToastMsg['tone'] = 'ok') => {
    const id = ++idRef.current;
    setItems((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, 2200);
  }, []);

  return (
    <ToastCtx.Provider value={{ toast }}>
      {/* wraps the page so the selection bar can lift clear of the toast stack */}
      <div className="toast-layer" style={{ '--toasts': items.length } as React.CSSProperties}>
        {children}
      </div>
      <div className="toast-stack" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`toast toast-${t.tone}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* =========================================================================
   Theme — light / dark / system, persisted, reflected on <html data-theme>.
   ========================================================================= */

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeApi {
  theme: Theme;
  setTheme: (t: Theme) => void;
}


function readTheme(): Theme {
  try {
    const t = localStorage.getItem('motionlab.theme');
    if (t === 'light' || t === 'dark') return t;
  } catch {
    /* noop */
  }
  return 'system';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    try {
      if (theme === 'system') {
        delete root.dataset.theme;
        localStorage.removeItem('motionlab.theme');
      } else {
        root.dataset.theme = theme;
        localStorage.setItem('motionlab.theme', theme);
      }
    } catch {
      /* noop */
    }
  }, [theme]);

  return <ThemeCtx.Provider value={{ theme, setTheme: setThemeState }}>{children}</ThemeCtx.Provider>;
}

/* =========================================================================
   Style — which design family the library is showing. Reflected on
   <html data-style> so a family's CSS can key off it. Independent of
   light/dark: switching family does not touch the user's theme choice.
   ========================================================================= */

export interface StyleApi {
  style: StyleKey;
  setStyle: (s: StyleKey) => void;
}

function readStyle(): StyleKey {
  try {
    const s = localStorage.getItem('motionlab.style');
    if (s && (STYLE_KEYS as readonly string[]).includes(s)) return s as StyleKey;
  } catch {
    /* noop */
  }
  return 'studio';
}

export function StyleProvider({ children }: { children: ReactNode }) {
  const [style, setStyleState] = useState<StyleKey>(readStyle);

  useEffect(() => {
    const root = document.documentElement;
    try {
      root.dataset.style = style;
      localStorage.setItem('motionlab.style', style);
    } catch {
      /* noop */
    }
  }, [style]);

  return <StyleCtx.Provider value={{ style, setStyle: setStyleState }}>{children}</StyleCtx.Provider>;
}
