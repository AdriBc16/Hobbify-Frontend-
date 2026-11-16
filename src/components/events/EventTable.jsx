import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { useAppData } from '../../hooks/useAppData';
import { paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';
import { totalAttendees } from '../../utils/eventSelectors';

export default function EventTable({ events }) {
  const { state } = useAppData();

  return (
    <div className="panel">
      <div className="section-top"><h2>Mis eventos</h2></div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Evento</th><th>Entrada</th><th>Vistas</th><th>Inscritos</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>
                  <strong>{event.title}</strong><br />
                  <span className="meta">{formatDate(event.date)}</span>
                </td>
                <td><Badge>{formatPrice(event)}</Badge></td>
                <td>{event.views}</td>
                <td>{totalAttendees(state, event)} / {event.capacity}</td>
                <td>
                  <Button variant="link" to={paths.attendees(event.id)}>Ver inscritos</Button>
                  <Button variant="link" to={paths.editEvent(event.id)}>Editar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
