import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import EventForm from '../../components/events/EventForm';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { ROUTES } from '../../constants/routes';
import { findEvent, totalAttendees } from '../../utils/eventSelectors';

/** Sirve para publicar (/nuevo) y para editar (/:id/editar) */
export default function EventFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { state, saveEvent } = useAppData();
  const event = id ? findEvent(state, id) : null;

  if (id && !event) return <EmptyState>Este evento no existe.</EmptyState>;

  const submit = (data) => {
    saveEvent(data);
    navigate(ROUTES.MANAGE);
    showToast(event ? 'Cambios guardados.' : 'Evento publicado en esta demostración.');
  };

  return (
    <>
      <PageHeader
        title={event ? 'Editar evento' : 'Publicar evento'}
        subtitle="Configura la información que verán los asistentes."
      />
      <EventForm
        key={id ?? 'new'}
        initialEvent={event}
        minCapacity={event ? Math.max(1, totalAttendees(state, event)) : 1}
        onSubmit={submit}
      />
    </>
  );
}
