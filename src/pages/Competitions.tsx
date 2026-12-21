import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';

export default function Competitions() {
  return (
    <PageShell
      path="/competitions/"
      title="Compétitions"
      eyebrow="Équipes et championnats."
      description="Équipes et championnats de Meyrin Pétanque, saison 2027."
    >
      <EmptyState />
    </PageShell>
  );
}
