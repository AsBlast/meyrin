import { PageShell } from '../components/PageShell';
import { GalleryArchive } from '../features/galerie/Gallery';

export default function Galerie() {
  return (
    <PageShell
      path="/galerie/"
      title="La vie du club en images"
      eyebrow="Archives du club"
      description="Galerie de Meyrin Pétanque : LNA 2025, Coupe d’Europe 2023, Bouchon d’Or 2025, Jeunesse 2024."
    >
      <GalleryArchive />
    </PageShell>
  );
}
