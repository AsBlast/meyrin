import { Link } from 'react-router';
import { Card } from '../../components/Card';
import { ExternalLink, Section } from '../../components/Section';
import { externalLinks } from '../../content/site';
import { useRubriques } from '../../hooks/useContent';
import s from '../../components/ui.module.css';

export function RubriquesGrid() {
  const rubriques = useRubriques();
  return (
    <Section eyebrow="La vie du club" title="Bienvenue dans la saison 2027">
      <p>Le programme de la nouvelle saison sera annoncé après validation.</p>
      <div className={s.bento}>
        {rubriques.map((r) => (
          <Card
            key={r.id}
            title={r.title}
            summary={r.summary}
            feature={r.id === 'concours'}
            icon={r.id}
          >
            {r.id === 'acgp' ? (
              <>
                <ExternalLink href={externalLinks.acgp}>Site officiel ACGP ↗</ExternalLink>
                <br />
                <ExternalLink href={externalLinks.championnats}>
                  Championnats genevois ↗
                </ExternalLink>
              </>
            ) : null}
            <Link to={r.path} prefetch="intent" className={s.more}>
              En savoir plus<span className="sr-only"> : {r.title}</span>
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
