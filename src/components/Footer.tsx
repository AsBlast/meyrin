import { Link } from 'react-router';
import { externalLinks, site } from '../content/site';
import s from './Layout.module.css';

const legal = [
  ['/mentions-legales/', 'Mentions légales'],
  ['/confidentialite/', 'Confidentialité'],
  ['/accessibilite/', 'Accessibilité'],
  ['/plan-du-site/', 'Plan du site'],
] as const;

export function Footer() {
  return (
    <footer className={`${s.footer} on-dark`}>
      <strong>{site.name}</strong>
      <p>
        {site.venue} · {site.locality}, Suisse
      </p>
      <p>
        <a href={externalLinks.acgp} target="_blank" rel="noopener noreferrer">
          ACGP — site officiel ↗
        </a>
      </p>
      <ul>
        {legal.map(([to, label]) => (
          <li key={to}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
      {/* La mention « Maquette de démonstration » est retirée pour la mise en production. */}
      <p>© 2027 · {site.name}</p>
    </footer>
  );
}
