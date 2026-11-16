import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { useAppData } from '../../hooks/useAppData';
import { paths } from '../../constants/routes';
import { formatDate } from '../../utils/format';
import { bookingsOf } from '../../utils/eventSelectors';

export default function TicketsPage() {
  const { state } = useAppData();
  const booked = state.events.filter((event) => bookingsOf(state, event.id).length);

  return (
    <>
      <PageHeader title="Mis entradas" subtitle="Inscripciones registradas en esta demostración." />
      {booked.length ? (
        <div className="stack">
          {booked.map((event) => (
            <div key={event.id} className="panel list-item">
              <div>
                <h3>{event.title}</h3>
                <p className="meta">
                  {formatDate(event.date)} · {event.place} · {bookingsOf(state, event.id).length} entrada(s) de demostración
                </p>
              </div>
              <Button variant="secondary" to={paths.event(event.id)}>Ver evento</Button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState>Todavía no tienes inscripciones.</EmptyState>
      )}
    </>
  );
}
