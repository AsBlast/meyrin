import { EmptyState, ExternalLink } from '../../components/Section';
import { externalLinks, site } from '../../content/site';

export function ClubSections() {
  return (
    <>
      <EmptyState title="Histoire" />
      <p>
        <ExternalLink href={externalLinks.histoire}>Histoire et archives du club ↗</ExternalLink>
      </p>
      <EmptyState title="Comité" />
      <EmptyState title="Activités" />
      <h2>{site.venue}</h2>
      <p>{site.locality}, Suisse</p>
    </>
  );
}
