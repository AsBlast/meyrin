import s from './effects.module.css';

/** Bandeau décoratif : il n'avance qu'avec le défilement (aucun mouvement autonome). */
export function Marquee() {
  return (
    <div className={s.band} aria-hidden="true">
      <div className={s.marquee}>
        <div className={s.track} />
      </div>
    </div>
  );
}
