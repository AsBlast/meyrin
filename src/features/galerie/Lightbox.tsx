import { useEffect, useRef } from 'react';
import { ExternalLink } from '../../components/Section';
import type { Album } from '../../types/schemas';
import ui from '../../components/ui.module.css';
import { Picture } from './Picture';
import s from './Galerie.module.css';

/** <dialog> modal natif : focus confiné et touche Échap gérés par le navigateur. */
export function Lightbox({
  albums,
  index,
  onChange,
}: {
  albums: Album[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const album = index === null ? undefined : albums[index];

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (album && !el.open) el.showModal();
    if (!album && el.open) el.close();
  }, [album]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + albums.length) % albums.length);
  };

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-labelledby="lightbox-title"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
    >
      {album && (
        <>
          <h2 id="lightbox-title" aria-live="polite">
            {album.title}
          </h2>
          {album.image ? (
            <Picture image={album.image} sizes="min(928px, 90vw)" />
          ) : (
            <p>Photo à importer.</p>
          )}
          <p>
            <ExternalLink href={album.sourceUrl}>Ouvrir la source ↗</ExternalLink>
          </p>
          <div className={s.controls}>
            <button type="button" className={`${ui.btn} ${ui.dark}`} onClick={() => step(-1)}>
              Précédent
            </button>
            <button type="button" className={`${ui.btn} ${ui.lime}`} onClick={() => onChange(null)}>
              Fermer
            </button>
            <button type="button" className={`${ui.btn} ${ui.dark}`} onClick={() => step(1)}>
              Suivant
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
