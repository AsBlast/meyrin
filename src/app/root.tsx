import { Suspense, useEffect } from 'react';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from 'react-router';
import { ActionBar } from '../components/ActionBar';
import { ConsentBanner } from '../components/ConsentBanner';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import '../styles/global.css';
import { startMonitoring } from '../utils/monitoring';
import { Providers } from './providers';
import type { Route } from './+types/root';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CH">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="theme-color" content="#102c24" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => void startMonitoring(), []);
  return (
    <Providers>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Suspense fallback={<p role="status">Chargement…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ActionBar />
      <ConsentBanner />
    </Providers>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main style={{ padding: '35px 5%' }}>
      <h1>{notFound ? 'Page introuvable' : 'Une erreur est survenue'}</h1>
      <p>
        <a href="/">Retour à l’accueil</a>
      </p>
    </main>
  );
}
