import { PageShell } from '../components/PageShell';
import { ClubSections } from '../features/club/ClubSections';

export default function Club() {
  return (
    <PageShell
      path="/le-club/"
      title="Le club"
      eyebrow="Histoire, comité et activités."
      description="Meyrin Pétanque : histoire, comité et activités au Boulodrome des Arbères."
    >
      <ClubSections />
    </PageShell>
  );
}
