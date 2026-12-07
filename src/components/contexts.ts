import { createContext } from 'react';
import type { StyleApi, ThemeApi, ToastApi } from './providers';

export const ToastCtx = createContext<ToastApi>({ toast: () => {} });
export const ThemeCtx = createContext<ThemeApi>({
  theme: 'system',
  setTheme: () => {},
});
export const StyleCtx = createContext<StyleApi>({
  style: 'studio',
  setStyle: () => {},
});
