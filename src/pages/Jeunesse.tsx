import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';

export default function Jeunesse() {
  return (
    <PageShell
      path="/jeunesse/"
      title="Jeunesse"
      eyebrow="Formation et entraînements."
      description="Formation et entraînements des jeunes à Meyrin Pétanque."
    >
      <EmptyState />
    </PageShell>
  );
}
