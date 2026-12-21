import { Card } from '../../components/Card';
import { EmptyState } from '../../components/Section';
import { useResultats } from '../../hooks/useContent';
import { formatDate } from '../../utils';
import s from '../../components/ui.module.css';

export function ResultatsList() {
  const resultats = useResultats();
  if (resultats.length === 0) return <EmptyState />;
  return (
    <div className={s.grid}>
      {resultats.map((r) => (
        <Card key={r.id} title={r.concours} summary={formatDate(r.date)} level={2}>
          <ol>
            {r.podium.map((nom) => (
              <li key={nom}>{nom}</li>
            ))}
          </ol>
        </Card>
      ))}
    </div>
  );
}
