import { PageShell } from '../components/PageShell';
import { ExternalLink } from '../components/Section';
import { externalLinks } from '../content/site';

export default function Acgp() {
  return (
    <PageShell
      path="/acgp/"
      title="ACGP – Pétanque genevoise"
      eyebrow="Calendrier officiel, règlements, licences, interclubs et actualités cantonales."
      description="Pétanque genevoise (ACGP) : calendrier officiel, règlements, licences et interclubs."
    >
      <p>
        <ExternalLink href={externalLinks.acgp}>Site officiel ACGP ↗</ExternalLink>
      </p>
      <p>
        <ExternalLink href={externalLinks.championnats}>Championnats genevois ↗</ExternalLink>
      </p>
    </PageShell>
  );
}
