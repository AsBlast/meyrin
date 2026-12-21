import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';

export default function Buvette() {
  return (
    <PageShell
      path="/buvette/"
      title="Buvette MPL"
      eyebrow="Menus et restauration."
      description="Buvette MPL de Meyrin Pétanque : menus et restauration."
    >
      <EmptyState />
    </PageShell>
  );
}
