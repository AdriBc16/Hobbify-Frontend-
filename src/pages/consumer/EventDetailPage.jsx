import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';
import BookingForm from '../../components/events/BookingForm';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { imageOf } from '../../data/images';
import { ROUTES, paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';
import { availableSpots, bookingsOf, findEvent, isPlace, organizerName } from '../../utils/eventSelectors';
import './EventDetailPage.css';

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { state, viewEvent, book, toggleFavorite } = useAppData();
  const [bookingOpen, setBookingOpen] = useState(false);
  const countedView = useRef(null);
  const event = findEvent(state, id);

  // Cuenta una visualización por cada vez que se abre el detalle
  useEffect(() => {
    if (event && countedView.current !== event.id) {
      countedView.current = event.id;
      viewEvent(event.id);
    }
  }, [event, viewEvent]);

  if (!event) return <EmptyState>Este plan no existe o fue eliminado.</EmptyState>;

  const spots = availableSpots(state, event);
  const saved = state.favorites.includes(event.id);

  const confirmBooking = (booking) => {
    if (spots <= 0) return showToast('Este evento ya no tiene cupos.');
    if (bookingsOf(state, event.id).some((b) => b.email === booking.email)) {
      return showToast('Ya existe una inscripción con ese correo.');
    }
    book(event.id, booking);
    setBookingOpen(false);
    navigate(ROUTES.TICKETS);
    showToast('Inscripción de demostración registrada.');
  };

  return (
    <>
      <Button variant="link" to={ROUTES.DISCOVER}>← Descubrir</Button>

      <div className="section event-detail">
        <div>
          <img src={imageOf(event)} alt="" />
          <div className="section">
            <h2>Sobre {isPlace(event) ? 'este lugar' : 'el plan'}</h2>
            <p>{event.description}</p>
          </div>
        </div>

        <div className="panel stack">
          <div>
            <Badge>{event.type} · {event.category}</Badge>
            <h1>{event.title}</h1>
            <p className="meta">⌖ {event.place}, Santa Cruz</p>
            <p className="meta">{formatDate(event.date)}</p>
          </div>
          <div>
            <p className="sub">Organiza</p>
            <Button variant="link" to={paths.organizer(event.organizer)}>
              {organizerName(state, event.organizer)} ↗
            </Button>
          </div>
          <div>
            <h2>{formatPrice(event)}</h2>
            {!isPlace(event) && <p className="sub">{spots} cupos disponibles</p>}
          </div>
          <div className="actions">
            {!isPlace(event) && (
              <Button disabled={spots <= 0} onClick={() => setBookingOpen(true)}>
                {spots <= 0 ? 'Sin cupos' : event.price ? 'Simular reserva' : 'Inscribirme'}
              </Button>
            )}
            <Button variant="secondary" onClick={() => toggleFavorite(event.id)}>
              {saved ? '♥ Guardado' : '♡ Guardar'}
            </Button>
          </div>
        </div>
      </div>

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)}>
        <BookingForm event={event} onConfirm={confirmBooking} onCancel={() => setBookingOpen(false)} />
      </Modal>
    </>
  );
}
