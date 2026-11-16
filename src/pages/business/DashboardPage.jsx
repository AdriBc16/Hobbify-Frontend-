import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import StatsGrid from '../../components/dashboard/StatsGrid';
import ViewsChart from '../../components/dashboard/ViewsChart';
import EventTable from '../../components/events/EventTable';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES } from '../../constants/routes';
import { formatPercent } from '../../utils/format';
import { ownEvents, totalAttendees } from '../../utils/eventSelectors';

export default function DashboardPage() {
  const { state } = useAppData();
  const events = ownEvents(state);
  const views = events.reduce((sum, event) => sum + event.views, 0);
  const booked = events.reduce((sum, event) => sum + totalAttendees(state, event), 0);

  const stats = [
    { label: 'Eventos publicados', value: events.length },
    { label: 'Visualizaciones', value: views },
    { label: 'Inscripciones', value: booked },
    { label: 'Conversión', value: formatPercent(booked, views) },
  ];

  return (
    <>
      <PageHeader
        title="Panel de empresa"
        subtitle={`${state.profile.name} · Métricas de demostración`}
        action={<Button to={ROUTES.NEW_EVENT}>+ Publicar evento</Button>}
      />
      <StatsGrid stats={stats} />
      <ViewsChart events={events} />
      <section className="section">
        <EventTable events={events} />
      </section>
    </>
  );
}
