import EventCard from './EventCard';
import EmptyState from '../ui/EmptyState';
import './EventGrid.css';

export default function EventGrid({ events, emptyMessage = 'No encontramos planes para esta selección.' }) {
  if (!events.length) return <EmptyState>{emptyMessage}</EmptyState>;
  return (
    <div className="event-grid">
      {events.map((event) => <EventCard key={event.id} event={event} />)}
    </div>
  );
}
