import a480 from '../../assets/img/avis-480.avif';
import a760 from '../../assets/img/avis-760.avif';
import a1254 from '../../assets/img/avis-1254.avif';
import w480 from '../../assets/img/avis-480.webp';
import w760 from '../../assets/img/avis-760.webp';
import w1254 from '../../assets/img/avis-1254.webp';
import j480 from '../../assets/img/avis-480.jpg';
import j760 from '../../assets/img/avis-760.jpg';
import { Section } from '../../components/Section';
import s from '../../components/ui.module.css';
import { transcript } from './transcript';

const sizes = '(min-width: 900px) 760px, 85vw';

export function HommageAlex({ full = false }: { full?: boolean }) {
  return (
    <Section eyebrow="La mémoire du club" title="En hommage à Alex Schaefli" variant="memorial">
      <p>
        Le club rend hommage à son engagement, à sa fidélité et à son investissement, notamment en
        tant que webmaster et chef d’équipe de la Ligue C.
      </p>
      <details open>
        <summary className={s.summary}>Lire l’avis de décès</summary>
        <picture>
          <source
            type="image/avif"
            srcSet={`${a480} 480w, ${a760} 760w, ${a1254} 1254w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${w480} 480w, ${w760} 760w, ${w1254} 1254w`}
            sizes={sizes}
          />
          <img
            className={s.notice}
            src={j760}
            srcSet={`${j480} 480w, ${j760} 760w`}
            sizes={sizes}
            width="1254"
            height="1254"
            loading="lazy"
            decoding="async"
            alt="Avis de décès et hommage du club à Alex Schaefli"
          />
        </picture>
      </details>
      {full && (
        <details>
          <summary className={s.summary}>Texte intégral de l’avis</summary>
          <div className={s.transcript}>
            {transcript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </details>
      )}
    </Section>
  );
}
