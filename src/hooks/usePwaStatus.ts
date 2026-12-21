import { useCallback, useEffect, useState } from 'react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

export type PwaStatus = {
  /** O navegador suporta service workers. */
  supported: boolean;
  /** O service worker está ativo e a controlar a página. */
  serviceWorkerActive: boolean;
  /** O navegador indica que há rede. */
  online: boolean;
  /** O navegador mostrou o pedido de instalação e ele está disponível. */
  canInstall: boolean;
  install: () => Promise<void>;
};

/** Estado real do modo offline e da instalação da aplicação (PWA). */
export function usePwaStatus(): PwaStatus {
  const supported = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  const [serviceWorkerActive, setServiceWorkerActive] = useState(false);
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (!supported) return;
    let cancelled = false;

    const markActive = () => {
      if (!cancelled && navigator.serviceWorker.controller) setServiceWorkerActive(true);
    };

    markActive();
    navigator.serviceWorker.ready
      .then((registration) => {
        if (!cancelled && registration.active) setServiceWorkerActive(true);
      })
      .catch(() => undefined);
    navigator.serviceWorker.addEventListener('controllerchange', markActive);

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener('controllerchange', markActive);
    };
  }, [supported]);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setPromptEvent(null);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (!promptEvent) return;
    await promptEvent.prompt();
    await promptEvent.userChoice.catch(() => undefined);
    setPromptEvent(null);
  }, [promptEvent]);

  return {
    supported,
    serviceWorkerActive,
    online,
    canInstall: promptEvent !== null,
    install,
  };
}
