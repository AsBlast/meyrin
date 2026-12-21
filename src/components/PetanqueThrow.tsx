import { useState } from 'react';
import s from './PetanqueThrow.module.css';

function Boule({ cx }: { cx: number }) {
  return (
    <>
      <circle cx={cx} cy="194" r="26" fill="url(#acier)" />
      {/* Stries : elles rendent la rotation visible. */}
      <g className={s.spin} fill="none" stroke="var(--muted)" strokeWidth="1.5">
        <circle cx={cx} cy="194" r="26" stroke="none" />
        <path d={`M${cx - 24} 184q24 14 48 0M${cx - 24} 204q24 -14 48 0`} />
      </g>
    </>
  );
}

/**
 * Un « carreau » joué une fois (moins de 5 s, WCAG 2.2.2). Seules des transformations sont animées :
 * aucun décalage de mise en page. Sans animation, l'image montre la position finale.
 */
export function PetanqueThrow() {
  const [run, setRun] = useState(0);
  return (
    <div className={s.wrap}>
      <svg key={run} className={s.scene} viewBox="0 0 600 250" aria-hidden="true">
        <defs>
          <radialGradient id="acier" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="var(--surface)" />
            <stop offset="0.45" stopColor="var(--border)" />
            <stop offset="1" stopColor="var(--muted)" />
          </radialGradient>
        </defs>
        <ellipse cx="330" cy="222" rx="265" ry="14" fill="var(--green)" opacity="0.35" />
        <path className={s.trail} d="M40 90Q140 -20 250 194" pathLength="1" />
        <circle className={s.impact} cx="394" cy="194" r="26" />
        <g className={s.hit}>
          <Boule cx={542} />
        </g>
        <g className={s.throwX}>
          <g className={s.throwY}>
            <Boule cx={368} />
          </g>
        </g>
        <circle cx="408" cy="224" r="9" fill="var(--lime)" />
      </svg>
      <button type="button" className={s.replay} onClick={() => setRun(run + 1)}>
        ↻ Rejouer le tir
      </button>
    </div>
  );
}
