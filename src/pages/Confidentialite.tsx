import { PageShell } from '../components/PageShell';
import { monitoringEnabled } from '../utils/monitoring';
import s from '../components/ui.module.css';

export default function Confidentialite() {
  return (
    <PageShell
      path="/confidentialite/"
      title="Politique de confidentialité"
      eyebrow="Protection des données"
      description="Traitement des données personnelles sur le site Meyrin Pétanque (nLPD et RGPD)."
    >
      <div className={s.panel}>
        <p>
          <strong>Projet à faire valider par le club avant publication.</strong>
        </p>
        <h2>Responsable du traitement</h2>
        <p>
          Meyrin Pétanque, Meyrin, Suisse. Contact : <em>[À compléter par le club]</em>
        </p>
        <h2>Formulaire d’adhésion et de contact</h2>
        <p>
          Données demandées : nom, adresse e-mail et message. Elles servent uniquement à répondre à
          votre demande, sur la base de votre consentement, que vous pouvez retirer à tout moment.
          Tant que l’envoi en ligne n’est pas activé, rien n’est transmis ni conservé.
        </p>
        <p>
          Destinataires, sous-traitants et durée de conservation :{' '}
          <em>[À compléter par le club]</em>
        </p>
        <h2>Cookies et mesure d’audience</h2>
        <p>
          Aucun cookie publicitaire ni outil d’audience.{' '}
          {monitoringEnabled
            ? 'La mesure des performances et des erreurs ne démarre qu’avec votre accord ; votre choix est mémorisé dans votre navigateur (effacez les données du site pour le modifier).'
            : 'Aucune mesure de performance n’est activée.'}
        </p>
        <h2>Hébergeur</h2>
        <p>
          L’hébergeur peut journaliser des données techniques (adresse IP, date).{' '}
          <em>[À compléter par le club]</em>
        </p>
        <h2>Vos droits (nLPD et RGPD)</h2>
        <p>
          Vous pouvez demander l’accès, la rectification ou la suppression de vos données et saisir
          l’autorité compétente (en Suisse : le PFPDT).
        </p>
      </div>
    </PageShell>
  );
}
