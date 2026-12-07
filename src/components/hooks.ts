import { useContext } from 'react';
import { StyleCtx, ThemeCtx, ToastCtx } from './contexts';

export function useToast() {
  return useContext(ToastCtx).toast;
}

export function useTheme() {
  return useContext(ThemeCtx);
}

export function useStyle() {
  return useContext(StyleCtx);
}
