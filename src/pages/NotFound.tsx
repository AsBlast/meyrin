import { ButtonLink } from '../components/Button';
import { SEO } from '../components/SEO';
import layout from '../components/Layout.module.css';
import s from '../components/ui.module.css';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page introuvable | Meyrin Pétanque"
        description="La page demandée n’existe pas."
        path="/404/"
        noindex
      />
      <div className={`${s.pageHero} on-dark`}>
        <p className={s.eyebrow}>Erreur 404</p>
        <h1>Page introuvable</h1>
        <div aria-hidden="true" className={s.mark} />
      </div>
      <div className={layout.main}>
        <p>Cette page n’existe pas ou a été déplacée.</p>
        <ButtonLink to="/" variant="dark">
          Retour à l’accueil
        </ButtonLink>
      </div>
    </>
  );
}
