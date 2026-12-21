import { site } from '../content/site';
import { absoluteUrl, serializeJsonLd } from '../utils';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Bloc de données (non exécuté) ; sérialisation échappée, pas de HTML injecté.
  return <script type="application/ld+json">{serializeJsonLd(data)}</script>;
}

/** React 19 remonte title/meta/link dans <head>, y compris au pré-rendu. */
export function SEO({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}) {
  const url = absoluteUrl(path);
  const image = absoluteUrl('/og.png');
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <>
          <link rel="canonical" href={url} />
          <link rel="alternate" hrefLang="fr-CH" href={url} />
          <link rel="alternate" hrefLang="x-default" href={url} />
        </>
      )}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_CH" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Meyrin Pétanque — La passion du jeu." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
