import { PageShell } from '../components/PageShell';
import { ConcoursList } from '../features/concours/ConcoursList';

export default function Concours() {
  return (
    <PageShell
      path="/concours/"
      title="Concours 2027"
      eyebrow="Calendrier, inscriptions et règlements."
      description="Concours 2027 de Meyrin Pétanque : calendrier, inscriptions et règlements."
    >
      <ConcoursList />
    </PageShell>
  );
}
