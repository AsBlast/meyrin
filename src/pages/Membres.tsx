import { RequireAuth } from '../app/auth';
import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';

export default function Membres() {
  return (
    <PageShell
      path="/espace-membres/"
      title="Espace membres"
      eyebrow="Documents et informations internes."
      description="Espace réservé aux membres de Meyrin Pétanque."
      noindex
    >
      <RequireAuth
        fallback={
          <>
            <p>Espace réservé aux membres. La connexion n’est pas encore disponible.</p>
            <EmptyState />
          </>
        }
      >
        {/* Les documents devront venir d'une API authentifiée, jamais du bundle. */}
        <EmptyState />
      </RequireAuth>
    </PageShell>
  );
}
