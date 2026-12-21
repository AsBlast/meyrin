import { BouleArt, Icon } from './Icons';
import s from './ui.module.css';

export function Card({
  title,
  summary,
  level = 3,
  feature = false,
  icon,
  children,
}: {
  title: string;
  summary?: string;
  level?: 2 | 3;
  feature?: boolean;
  icon?: string;
  children?: React.ReactNode;
}) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <article
      className={feature ? `${s.card} ${s.feature} on-dark` : s.card}
      onPointerMove={(e) => {
        // Halo qui suit la souris : deux variables CSS, sans re-rendu React.
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
      }}
    >
      {icon && (
        <span className={s.badge}>
          <Icon name={icon} />
        </span>
      )}
      {feature && <BouleArt className={s.art} />}
      <Heading>{title}</Heading>
      {summary && <p>{summary}</p>}
      {children}
    </article>
  );
}
