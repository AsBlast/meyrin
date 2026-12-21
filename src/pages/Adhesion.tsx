import { PageShell } from '../components/PageShell';
import { EmptyState } from '../components/Section';
import { MembershipForm } from '../features/adhesion/MembershipForm';
import s from '../components/ui.module.css';

export default function Adhesion() {
  return (
    <PageShell
      path="/adhesion/"
      title="Adhésion"
      eyebrow="Informations pour rejoindre le club."
      description="Informations pour rejoindre Meyrin Pétanque et formulaire de contact."
    >
      <EmptyState />
      <section className={s.panel}>
        <h2>Nous rejoindre</h2>
        <MembershipForm />
      </section>
    </PageShell>
  );
}
