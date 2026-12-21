import { BouleArt } from './Icons';
import s from './ui.module.css';

export function Section({
  eyebrow,
  title,
  variant,
  children,
}: {
  eyebrow?: string;
  title: string;
  variant?: 'panel' | 'memorial';
  children: React.ReactNode;
}) {
  return (
    <section className={variant ? s[variant] : undefined}>
      {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function EmptyState({ title }: { title?: string }) {
  return (
    <div className={s.empty}>
      <BouleArt className={s.emptyArt} />
      {title && <h2>{title}</h2>}
      <p>Rubrique en préparation pour 2027.</p>
    </div>
  );
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={s.textLink} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
