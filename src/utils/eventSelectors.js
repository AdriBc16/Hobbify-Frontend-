import { OWN_ORGANIZER } from '../constants/demo';

export const findEvent = (state, id) => state.events.find((event) => event.id === Number(id));

export const bookingsOf = (state, eventId) => state.bookings[eventId] ?? [];

export const totalAttendees = (state, event) => event.count + bookingsOf(state, event.id).length;

export const availableSpots = (state, event) => Math.max(0, event.capacity - totalAttendees(state, event));

export const isPlace = (event) => event.type === 'Lugar';

export const isOwnOrganizer = (name) => name === OWN_ORGANIZER;

export const ownEvents = (state) => state.events.filter((event) => isOwnOrganizer(event.organizer));

/** Nombre visible del organizador (la cuenta demo puede renombrarse) */
export const organizerName = (state, name) => (isOwnOrganizer(name) ? state.profile.name : name);

/** Inscritos de ejemplo + inscripciones hechas en la demo */
export function attendeeRows(state, event) {
  const examples = Array.from({ length: event.count }, (_, i) => ({
    name: `Participante de ejemplo ${i + 1}`,
    email: `participante${i + 1}@example.com`,
  }));
  return [...examples, ...bookingsOf(state, event.id)].map((person) => ({ ...person, status: 'Confirmado (demo)' }));
}

export function matchesFilters(state, event, { category, type, price, query }) {
  if (category && event.category !== category) return false;
  if (type && event.type !== type) return false;
  if (price === 'free' && event.price) return false;
  if (price === 'paid' && !event.price) return false;
  if (query) {
    const text = [event.title, event.category, event.place, organizerName(state, event.organizer), event.description]
      .join(' ')
      .toLowerCase();
    if (!text.includes(query.toLowerCase())) return false;
  }
  return true;
}
