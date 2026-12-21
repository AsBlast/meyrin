export const SITE_URL: string = (import.meta.env.VITE_SITE_URL || 'https://www.exemple.ch').replace(
  /\/$/,
  '',
);

export const absoluteUrl = (path: string): string => `${SITE_URL}${path}`;

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('fr-CH', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

/** Échappe « < » pour qu'une donnée d'API ne puisse pas fermer la balise script. */
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');
