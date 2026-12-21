import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import logoAvif64 from '../assets/img/logo-64.avif';
import logoAvif128 from '../assets/img/logo-128.avif';
import logoAvif192 from '../assets/img/logo-192.avif';
import logoWebp64 from '../assets/img/logo-64.webp';
import logoWebp128 from '../assets/img/logo-128.webp';
import logoWebp192 from '../assets/img/logo-192.webp';
import logoPng from '../assets/img/logo-128.png';
import { mainNav } from '../content/site';
import s from './Layout.module.css';

export function Header() {
  const { pathname } = useLocation();
  // Le menu est ouvert pour une page donnée : toute navigation le referme.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenOn(null);
        toggle.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      // Piège à focus : bouton de fermeture + liens du menu.
      const items: HTMLElement[] = [
        ...(toggle.current ? [toggle.current] : []),
        ...(nav.current?.querySelectorAll('a') ?? []),
      ];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = (index + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      e.preventDefault();
      items[next]?.focus();
    };
    // Repasse en navigation de bureau : libère le piège.
    const desktop = window.matchMedia?.('(min-width: 768px)');
    const onWide = () => desktop?.matches && setOpenOn(null);
    document.addEventListener('keydown', onKey);
    desktop?.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop?.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className={s.header}>
      <Link to="/" prefetch="intent" className={s.brand}>
        <picture>
          <source
            type="image/avif"
            srcSet={`${logoAvif64} 64w, ${logoAvif128} 128w, ${logoAvif192} 192w`}
            sizes="62px"
          />
          <source
            type="image/webp"
            srcSet={`${logoWebp64} 64w, ${logoWebp128} 128w, ${logoWebp192} 192w`}
            sizes="62px"
          />
          <img src={logoPng} alt="Logo officiel Meyrin Pétanque" width="62" height="62" />
        </picture>
        <span>
          <strong>Meyrin Pétanque</strong>
          <small>GENÈVE · SUISSE</small>
        </span>
      </Link>
      <button
        ref={toggle}
        type="button"
        className={s.toggle}
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <span aria-hidden="true">{open ? '✕' : '☰'}</span> Menu
      </button>
      <nav
        ref={nav}
        id="menu-principal"
        aria-label="Navigation principale"
        className={open ? `${s.nav} ${s.open}` : s.nav}
      >
        <ul>
          {mainNav.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} prefetch="intent" onClick={() => setOpenOn(null)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
