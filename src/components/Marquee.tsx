import { useState } from 'react';
import s from './effects.module.css';

const words = ['Sport', 'Convivialité', 'Partage', 'Meyrin Pétanque', 'Saison 2027'];

/**
 * Diaporama décoratif : un mot entier à la fois, avec bouton de pause (WCAG 2.2.2).
 * Le texte est généré en CSS : rien n'est ajouté au contenu indexé.
 */
export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={s.band}>
      <div className={paused ? `${s.marquee} ${s.paused}` : s.marquee}>
        <div className={s.slides} aria-hidden="true">
          {words.map((word, i) => (
            <span
              key={word}
              className={s.slide}
              data-word={word}
              style={{ animationDelay: `${i * 2.5}s` }}
            />
          ))}
        </div>
        <button
          type="button"
          className={s.pause}
          aria-label={paused ? 'Reprendre le diaporama' : 'Mettre le diaporama en pause'}
          onClick={() => setPaused(!paused)}
        >
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        </button>
      </div>
    </div>
  );
}