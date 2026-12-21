import { useEffect, useRef, useState } from 'react';
import { JsonLd } from '../../components/SEO';
import { ExternalLink } from '../../components/Section';
import { externalLinks } from '../../content/site';
import { useAlbums } from '../../hooks/useContent';
import type { Album } from '../../types/schemas';
import { absoluteUrl } from '../../utils';
import ui from '../../components/ui.module.css';
import { BouleArt } from '../../components/Icons';
import { Lightbox } from './Lightbox';
import { Picture } from './Picture';
import s from './Galerie.module.css';

export function GalleryGrid({ albums }: { albums: Album[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (index === null) opener.current?.focus();
  }, [index]);
  return (
    <>
      <ul className={s.gallery} style={{ listStyle: 'none', padding: 0 }}>
        {albums.map((album, i) => (
          <li key={album.id}>
            <figure className={s.figure}>
              <button
                type="button"
                className={s.trigger}
                aria-label={`Agrandir : ${album.title}`}
                aria-haspopup="dialog"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setIndex(i);
                }}
              >
                {album.image ? (
                  <Picture image={album.image} sizes="(min-width: 601px) 45vw, 90vw" />
                ) : (
                  <span className={s.slot} aria-hidden="true">
                    <BouleArt className={s.slotArt} />
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>Photo à importer · ouvrir la source</span>
                  </span>
                )}
              </button>
              <figcaption>{album.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox albums={albums} index={index} onChange={setIndex} />
    </>
  );
}

export function GalleryArchive({ heading = false }: { heading?: boolean }) {
  const albums = useAlbums();
  const images = albums.flatMap((a) => (a.image ? [{ ...a.image, title: a.title }] : []));
  return (
    <section>
      {heading && (
        <>
          <p className={ui.eyebrow}>Archives du club</p>
          <h2>La vie du club en images</h2>
        </>
      )}
      {!heading && <h2 className="sr-only">Albums</h2>}
      {images.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'ImageGallery',
            name: 'La vie du club en images',
            image: images.map((i) => ({
              '@type': 'ImageObject',
              name: i.title,
              contentUrl: absoluteUrl(`${i.base}-${i.widths.at(-1)}.jpg`),
            })),
          }}
        />
      )}
      <GalleryGrid albums={albums} />
      <p>
        Archives : les liens sources sont conservés. Les fichiers photo doivent encore être importés
        pour un affichage hors ligne.
      </p>
      <p>
        <ExternalLink href={externalLinks.histoire}>Histoire et archives du club</ExternalLink> ·{' '}
        <ExternalLink href={externalLinks.lna}>Albums LNA</ExternalLink>
      </p>
    </section>
  );
}
