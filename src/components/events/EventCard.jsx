import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import FavoriteButton from './FavoriteButton';
import { imageOf } from '../../data/images';
import { paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';
import './EventCard.css';

export default function EventCard({ event }) {
  const detailPath = paths.event(event.id);

  return (
    <article className="event-card">
      <div className="event-card__cover">
        <img src={imageOf(event)} alt="" />
        <span className="event-card__type">{event.type}</span>
        <FavoriteButton eventId={event.id} className="event-card__fav" />
      </div>
      <div className="event-card__body">
        <div className="event-card__date">{event.rawType === 'lugar' ? (event.horario || 'Horario no especificado') : formatDate(event.inicioEn)}</div>
        <Link to={detailPath} className="event-card__title">{event.title}</Link>
        <p className="meta">⌖ {event.place}</p>
        <div className="event-card__foot">
          <span className="event-card__price">{formatPrice(event)}</span>
          <Button variant="link" to={detailPath}>Ver detalle ↗</Button>
        </div>
      </div>
    </article>
  );
}
