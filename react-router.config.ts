import type { Config } from '@react-router/dev/config';
import { ROUTE_PATHS } from './src/app/paths';

/** SSG : aucune exécution serveur en production, toutes les routes sont pré-rendues. */
export default {
  appDirectory: 'src/app',
  ssr: false,
  // Sans slash final ici : React Router écrit quand même <route>/index.html.
  prerender: ROUTE_PATHS.map((p) => (p === '/' ? p : p.slice(0, -1))),
} satisfies Config;
