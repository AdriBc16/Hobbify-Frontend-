import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import StatsGrid from '../../components/dashboard/StatsGrid';
import EventTable from '../../components/events/EventTable';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES } from '../../constants/routes';
import { ownEvents, totalAttendees } from '../../utils/eventSelectors';

export default function DashboardPage() {
  const { state } = useAppData();
  const events = ownEvents(state);
  const published = events.filter((e) => e.estado === 'publicada').length;
  const booked = events.reduce((sum, event) => sum + totalAttendees(state, event), 0);
  const lugares = events.filter((e) => e.rawType === 'lugar').length;

  const stats = [
    { label: 'Publicaciones', value: events.length },
    { label: 'Publicadas', value: published },
    { label: 'Lugares', value: lugares },
    { label: 'Inscritos totales', value: booked },
  ];

  return (
    <>
      <PageHeader
        title="Panel de empresa"
        subtitle={state.profile.name || 'Resumen de tu organización'}
        action={<Button to={ROUTES.NEW_EVENT}>+ Publicar plan</Button>}
      />
      <StatsGrid stats={stats} />
      <section className="section">
        <EventTable events={events} />
      </section>
    </>
  );
}
