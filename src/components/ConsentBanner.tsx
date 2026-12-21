import { useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router';
import { monitoringEnabled, readConsent, saveConsent } from '../utils/monitoring';
import s from './ui.module.css';

const subscribe = () => () => {};

/** Affichée uniquement si un suivi est configuré. Refuser et accepter sont équivalents. */
export function ConsentBanner() {
  const stored = useSyncExternalStore(subscribe, readConsent, () => 'denied' as const);
  const [answered, setAnswered] = useState(false);
  if (!monitoringEnabled || stored !== null || answered) return null;
  const answer = (value: 'granted' | 'denied') => {
    saveConsent(value);
    setAnswered(true);
  };
  return (
    <section aria-label="Consentement" className={s.banner}>
      <p>
        Acceptez-vous la mesure des performances et des erreurs du site ?{' '}
        <Link to="/confidentialite/">En savoir plus</Link>
      </p>
      <button type="button" className={`${s.btn} ${s.dark}`} onClick={() => answer('denied')}>
        Refuser
      </button>
      <button type="button" className={`${s.btn} ${s.dark}`} onClick={() => answer('granted')}>
        Accepter
      </button>
    </section>
  );
}
