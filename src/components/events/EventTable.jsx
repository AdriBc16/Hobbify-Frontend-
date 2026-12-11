import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';

export default function EventTable({ events }) {
  return (
    <div className="panel">
      <div className="section-top"><h2>Mis publicaciones</h2></div>
      <div className="table-wrap">
        {events.length ? (
          <table className="table">
            <thead>
              <tr><th>Plan</th><th>Formato</th><th>Entrada</th><th>Cupos</th><th>Estado</th><th>Inscripciones</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td>
                    <strong>{event.title}</strong><br />
                    <span className="meta">{event.publicadaEn ? `Publicado: ${formatDate(event.publicadaEn)}` : 'Sin publicar'}</span>
                  </td>
                  <td>{event.type}</td>
                  <td><Badge>{formatPrice(event)}</Badge></td>
                  <td>
                    {event.cupoMaximo != null
                      ? `${event.cuposOcupados ?? 0} / ${event.cupoMaximo}`
                      : 'Sin límite'}
                  </td>
                  <td><Badge>{event.estado}</Badge></td>
                  <td>{({ abierta: 'Abiertas', cerrada: 'Cerradas', no_aplica: 'No admite inscripciones' })[event.inscripcion]}</td>
                  <td>
                    <Button variant="link" to={paths.ownEvent(event.id)}>Ver ficha ↗</Button>
                    <Button variant="link" to={paths.attendees(event.id)}>Ver inscritos</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="sub">Aún no tienes publicaciones registradas.</p>
        )}
      </div>
    </div>
  );
}
