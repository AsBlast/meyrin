import { Link } from 'react-router';
import { PageShell } from '../components/PageShell';
import { useRubriques } from '../hooks/useContent';
import s from '../components/ui.module.css';

export default function PlanDuSite() {
  const rubriques = useRubriques();
  const pages = [
    { path: '/', title: 'Accueil' },
    ...rubriques,
    { path: '/galerie/', title: 'Galerie' },
    { path: '/hommages/', title: 'Hommages' },
    { path: '/mentions-legales/', title: 'Mentions légales' },
    { path: '/confidentialite/', title: 'Confidentialité' },
    { path: '/accessibilite/', title: 'Accessibilité' },
  ];
  return (
    <PageShell
      path="/plan-du-site/"
      title="Plan du site"
      eyebrow="Toutes les pages"
      description="Plan du site Meyrin Pétanque : toutes les pages et rubriques."
    >
      <ul className={s.panel}>
        {pages.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className={s.textLink}>
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
