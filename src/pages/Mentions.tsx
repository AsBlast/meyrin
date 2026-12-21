import { PageShell } from '../components/PageShell';
import s from '../components/ui.module.css';

export default function Mentions() {
  return (
    <PageShell
      path="/mentions-legales/"
      title="Mentions légales"
      eyebrow="Informations légales"
      description="Mentions légales du site Meyrin Pétanque."
    >
      <div className={s.panel}>
        <h2>Éditeur du site</h2>
        <p>Meyrin Pétanque · Boulodrome des Arbères · Meyrin, Suisse</p>
        <p>
          Forme juridique et adresse postale : <em>[À compléter par le club]</em>
        </p>
        <p>
          Personne responsable et contact : <em>[À compléter par le club]</em>
        </p>
        <h2>Hébergement</h2>
        <p>
          <em>[À compléter par le club]</em>
        </p>
      </div>
    </PageShell>
  );
}
