import { useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { findEvent, totalAttendees } from '../../utils/eventSelectors';

export default function AttendeesPage() {
  const { id } = useParams();
  const { state } = useAppData();
  const event = findEvent(state, id);

  if (!event) return <EmptyState>Este plan no existe.</EmptyState>;

  return (
    <>
      <PageHeader
        title="Inscritos a tu plan"
        subtitle={`${event.title} · ${totalAttendees(state, event)} inscritos`}
      />
      <div className="panel">
        <EmptyState>
          El listado detallado de inscritos estará disponible cuando se habilite el endpoint en el backend.
        </EmptyState>
      </div>
    </>
  );
}
