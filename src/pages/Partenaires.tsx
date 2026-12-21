import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';

export default function Partenaires() {
  return (
    <PageShell
      path="/partenaires/"
      title="Partenaires"
      eyebrow="Sponsoring et soutien au club."
      description="Sponsoring et soutien à Meyrin Pétanque."
    >
      <EmptyState />
    </PageShell>
  );
}
