import { PageShell } from '../components/PageShell';
import { HommageAlex } from '../features/hommages/HommageAlex';

export default function Hommages() {
  return (
    <PageShell
      path="/hommages/"
      title="Hommages"
      eyebrow="La mémoire du club"
      description="Meyrin Pétanque rend hommage à Alex Schaefli."
    >
      <HommageAlex full />
    </PageShell>
  );
}
