import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Settings } from '../types/settings';
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from '../storage/settingsRepository';

type SettingsContextValue = {
  settings: Settings;
  loaded: boolean;
  updateSettings: (patch: Partial<Settings>) => void;
  reloadSettings: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  const reloadSettings = useCallback(async () => {
    const stored = await loadSettings();
    setSettings(stored);
    setLoaded(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadSettings()
      .then((stored) => {
        if (!cancelled) {
          setSettings(stored);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((previous) => {
      const next = { ...previous, ...patch };
      void saveSettings(next).catch(() => {
        // Sem armazenamento disponível: as preferências ficam só nesta sessão.
      });
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ settings, loaded, updateSettings, reloadSettings }),
    [settings, loaded, updateSettings, reloadSettings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings tem de ser usado dentro de SettingsProvider.');
  return context;
}
