import { PageShell } from '../components/PageShell';
import s from '../components/ui.module.css';

export default function Accessibilite() {
  return (
    <PageShell
      path="/accessibilite/"
      title="Accessibilité"
      eyebrow="Déclaration d’accessibilité"
      description="Déclaration d’accessibilité du site Meyrin Pétanque."
    >
      <div className={s.panel}>
        <p>
          Ce site vise la conformité WCAG 2.2 niveau AA : navigation au clavier, lien d’évitement,
          focus visible, textes alternatifs et respect de la réduction des animations.
        </p>
        <p>
          Des contrôles automatisés sont effectués. Les tests avec lecteurs d’écran (NVDA,
          VoiceOver) restent à réaliser : la conformité complète n’est pas encore déclarée.
        </p>
        <p>
          Signaler une difficulté : <em>[À compléter par le club]</em>
        </p>
      </div>
    </PageShell>
  );
}
