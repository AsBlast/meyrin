import { Card } from '../../components/Card';
import { JsonLd } from '../../components/SEO';
import { EmptyState, ExternalLink } from '../../components/Section';
import { useConcours } from '../../hooks/useContent';
import { formatDate } from '../../utils';
import s from '../../components/ui.module.css';

export function ConcoursList() {
  const concours = useConcours();
  if (concours.length === 0) return <EmptyState />;
  return (
    <div className={s.grid}>
      {concours.map((c) => (
        <Card key={c.id} title={c.nom} summary={`${formatDate(c.date)} · ${c.lieu}`} level={2}>
          {c.inscriptionUrl && <ExternalLink href={c.inscriptionUrl}>Inscriptions ↗</ExternalLink>}
          {c.reglementUrl && <ExternalLink href={c.reglementUrl}>Règlement ↗</ExternalLink>}
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'SportsEvent',
              name: c.nom,
              startDate: c.date,
              location: { '@type': 'Place', name: c.lieu, address: 'Meyrin, Suisse' },
              organizer: { '@type': 'SportsClub', name: 'Meyrin Pétanque' },
            }}
          />
        </Card>
      ))}
    </div>
  );
}
