import { useEffect } from 'react';
import { useSDUIStore } from '../store/sduiStore';

export function useSDUIScreen(screenKey: string) {
  const screen = useSDUIStore((s) => s.screens[screenKey]);
  const loading = useSDUIStore((s) => s.loading[screenKey] ?? false);
  const error = useSDUIStore((s) => s.error[screenKey] ?? null);
  const loadScreen = useSDUIStore((s) => s.loadScreen);
  const refreshScreen = useSDUIStore((s) => s.refreshScreen);

  useEffect(() => {
    loadScreen(screenKey);
  }, [screenKey]);

  return {
    screen,
    loading,
    error,
    refresh: () => refreshScreen(screenKey),
  };
}
