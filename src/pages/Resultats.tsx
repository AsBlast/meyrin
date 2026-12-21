import { PageShell } from '../components/PageShell';
import { ResultatsList } from '../features/resultats/ResultatsList';

export default function Resultats() {
  return (
    <PageShell
      path="/resultats/"
      title="Résultats"
      eyebrow="Classements et podiums."
      description="Classements et podiums des concours de Meyrin Pétanque."
    >
      <ResultatsList />
    </PageShell>
  );
}
