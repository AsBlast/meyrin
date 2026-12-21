import { Link } from 'react-router';
import { absoluteUrl } from '../utils';
import { BouleArt } from './Icons';
import { JsonLd, SEO } from './SEO';
import layout from './Layout.module.css';
import s from './ui.module.css';

/** Gabarit d'une page intérieure : métadonnées, fil d'Ariane balisé, H1 unique. */
export function PageShell({
  path,
  title,
  description,
  eyebrow,
  noindex,
  children,
}: {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  noindex?: boolean;
  children: React.ReactNode;
}) {
  const crumbs = [
    { name: 'Accueil', path: '/' },
    { name: title, path },
  ];
  return (
    <>
      <SEO
        title={`${title} | Meyrin Pétanque`}
        description={description}
        path={path}
        noindex={noindex}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: absoluteUrl(c.path),
          })),
        }}
      />
      <div className={`${s.pageHero} on-dark`}>
        <nav aria-label="Fil d’Ariane" className={s.breadcrumbs}>
          <ol>
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <BouleArt className={s.heroArt} />
        <div aria-hidden="true" className={s.mark} />
      </div>
      <div className={layout.main}>{children}</div>
    </>
  );
}
