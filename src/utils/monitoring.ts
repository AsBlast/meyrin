const ENDPOINT: string = import.meta.env.VITE_MONITORING_URL ?? '';
const KEY = 'mp-consent';

export type Consent = 'granted' | 'denied' | null;
export const monitoringEnabled = ENDPOINT !== '';

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function send(payload: Record<string, unknown>): void {
  navigator.sendBeacon(ENDPOINT, JSON.stringify({ ...payload, path: location.pathname }));
}

let started = false;
/** Ne démarre qu'après consentement explicite et si un endpoint est configuré. */
export async function startMonitoring(): Promise<void> {
  if (started || !monitoringEnabled || readConsent() !== 'granted') return;
  started = true;
  window.addEventListener('error', (e) => send({ type: 'error', message: e.message }));
  window.addEventListener('unhandledrejection', (e) =>
    send({ type: 'rejection', message: String(e.reason) }),
  );
  const { onCLS, onINP, onLCP, onTTFB } = await import('web-vitals');
  for (const listen of [onCLS, onINP, onLCP, onTTFB]) {
    listen(({ name, value, rating }) => send({ type: 'vital', name, value, rating }));
  }
}

export function saveConsent(value: Exclude<Consent, null>): void {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* stockage indisponible : le choix vaut pour la visite */
  }
  if (value === 'granted') void startMonitoring();
}
