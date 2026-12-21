/** Pictogrammes au trait, décoratifs (aria-hidden), dessinés pour le site. */
const paths: Record<string, string> = {
  concours: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8',
  resultats: 'M4 20V11h5v9M9 20V5h6v15M15 20v-6h5v6M3 20h18',
  club: 'M3 11 12 4l9 7M6 10v10h12V10M10 20v-5h4v5',
  competition: 'M12 3l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.4l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z',
  jeunes: 'M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 9l7 2 7-2M12 11v4l-4 6M12 15l4 6',
  buvette: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1a3 3 0 0 1 0 6h-1M8 3v2M12 3v2',
  sponsors: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11',
  adhesion: 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21a7 7 0 0 1 14 0M19 8v6M16 11h6',
  membres: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3M12 15v2',
  acgp: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
};

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

/** Boule striée avec cochonnet, en aplats des couleurs du thème. */
export function BouleArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="56" cy="58" r="46" fill="var(--border)" />
      <circle cx="44" cy="44" r="18" fill="var(--surface)" opacity="0.7" />
      <path
        d="M13 40q43 24 86 0M13 76q43 -24 86 0M22 26q34 18 68 0"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="3"
      />
      <circle cx="96" cy="98" r="14" fill="var(--lime)" />
    </svg>
  );
}
