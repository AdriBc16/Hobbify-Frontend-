import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import EventGrid from '../../components/events/EventGrid';
import { useAppData } from '../../hooks/useAppData';
import { paths } from '../../constants/routes';
import { organizerName } from '../../utils/eventSelectors';

export default function FollowingPage() {
  const { state } = useAppData();
  const header = <PageHeader title="Siguiendo" subtitle="Organizadores y novedades de sus próximos planes." />;

  if (!state.follows.length) {
    return (
      <>
        {header}
        <EmptyState>Abre un plan y sigue a su organizador para ver sus publicaciones aquí.</EmptyState>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="stack">
        {state.follows.map((name) => (
          <div key={name} className="panel list-item">
            <strong>{organizerName(state, name)}</strong>
            <Button variant="secondary" to={paths.organizer(name)}>Ver página</Button>
          </div>
        ))}
      </div>
      <section className="section">
        <EventGrid events={state.events.filter((event) => state.follows.includes(event.organizer))} />
      </section>
    </>
  );
}
