import { Link } from 'react-router';
import s from './ui.module.css';

export function ButtonLink({
  to,
  variant = 'light',
  children,
}: {
  to: string;
  variant?: 'light' | 'lime' | 'dark';
  children: React.ReactNode;
}) {
  const extra = variant === 'light' ? '' : ` ${s[variant]}`;
  return (
    <Link to={to} prefetch="intent" className={`${s.btn}${extra}`}>
      {children}
    </Link>
  );
}
