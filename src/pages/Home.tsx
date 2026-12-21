import { ButtonLink } from '../components/Button';
import { Marquee } from '../components/Marquee';
import { PetanqueThrow } from '../components/PetanqueThrow';
import { JsonLd, SEO } from '../components/SEO';
import { externalLinks, site } from '../content/site';
import { RubriquesGrid } from '../features/club/RubriquesGrid';
import { GalleryArchive } from '../features/galerie/Gallery';
import { HommageAlex } from '../features/hommages/HommageAlex';
import layout from '../components/Layout.module.css';
import s from '../components/ui.module.css';
import { absoluteUrl } from '../utils';

export default function Home() {
  const clubId = absoluteUrl('/#club');
  return (
    <>
      <SEO title={site.title} description={site.description} path="/" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': ['SportsClub', 'Organization'],
              '@id': clubId,
              name: site.name,
              url: absoluteUrl('/'),
              logo: absoluteUrl('/favicon.png'),
              sport: 'Pétanque',
              location: {
                '@type': 'Place',
                name: site.venue,
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Meyrin',
                  addressCountry: 'CH',
                },
              },
              sameAs: [externalLinks.histoire],
            },
            {
              '@type': 'WebSite',
              name: site.name,
              url: absoluteUrl('/'),
              inLanguage: 'fr-CH',
              publisher: { '@id': clubId },
            },
          ],
        }}
      />
      <section className={`${s.hero} on-dark`}>
        <p className={s.eyebrow}>MEYRIN / GENÈVE — SAISON 2027</p>
        <h1>La passion du jeu.</h1>
        <p>Sport, convivialité et partage au Boulodrome des Arbères.</p>
        <ButtonLink to="/concours/" variant="lime">
          Nos concours
        </ButtonLink>
        <ButtonLink to="/adhesion/">Nous rejoindre</ButtonLink>
        <PetanqueThrow />
        <div aria-hidden="true" className={s.mark} />
      </section>
      <Marquee />
      <div className={layout.main}>
        <HommageAlex />
        <RubriquesGrid />
        <GalleryArchive heading />
      </div>
    </>
  );
}
