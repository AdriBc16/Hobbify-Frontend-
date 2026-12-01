export const findEvent = (state, id) =>
  state.events.find((event) => event.id === Number(id)) ??
  state.ownEvents.find((event) => event.id === Number(id));

export const totalAttendees = (_state, event) => event?.count ?? event?.cuposOcupados ?? 0;

export const availableSpots = (_state, event) => {
  if (!event) return 0;
  if (event.cupoMaximo == null) return null; // sin límite definido
  return Math.max(0, event.cupoMaximo - (event.cuposOcupados ?? 0));
};

export const isPlace = (event) => (event?.rawType ?? event?.type ?? '').toLowerCase() === 'lugar';

export const isOwnOrganizer = (state, nameOrId) =>
  Boolean(state.profile?.id && String(state.profile.id) === String(nameOrId)) ||
  Boolean(state.profile?.name && state.profile.name === nameOrId);

export const ownEvents = (state) => state.ownEvents ?? [];

export const organizerName = (state, eventOrName) => {
  if (typeof eventOrName === 'object' && eventOrName !== null) {
    return eventOrName.organizerName || eventOrName.nombreEmpresa || state.profile?.name || 'Organizador';
  }
  return isOwnOrganizer(state, eventOrName) ? state.profile.name : String(eventOrName ?? '');
};
