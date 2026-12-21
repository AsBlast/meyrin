import { Link } from 'react-router';
import { Icon } from './Icons';
import s from './effects.module.css';

export function ActionBar() {
  return (
    <nav aria-label="Accès rapide" className={s.actions}>
      <Link to="/concours/" prefetch="intent">
        <Icon name="concours" /> Concours
      </Link>
      <Link to="/adhesion/" prefetch="intent">
        <Icon name="adhesion" /> Nous rejoindre
      </Link>
    </nav>
  );
}
