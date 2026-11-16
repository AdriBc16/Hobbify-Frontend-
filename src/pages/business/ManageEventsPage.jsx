import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import EventTable from '../../components/events/EventTable';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES } from '../../constants/routes';
import { ownEvents } from '../../utils/eventSelectors';

export default function ManageEventsPage() {
  const { state } = useAppData();

  return (
    <>
      <PageHeader
        title="Gestiona tus eventos"
        subtitle="Consulta tus publicaciones e inscripciones."
        action={<Button to={ROUTES.NEW_EVENT}>+ Publicar evento</Button>}
      />
      <EventTable events={ownEvents(state)} />
    </>
  );
}
