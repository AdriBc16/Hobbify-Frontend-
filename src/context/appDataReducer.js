import { imageIndexFor } from '../data/images';
import { OWN_ORGANIZER } from '../constants/demo';

export const ACTIONS = {
  TOGGLE: 'toggle',
  VIEW_EVENT: 'viewEvent',
  BOOK: 'book',
  SAVE_EVENT: 'saveEvent',
  SAVE_PROFILE: 'saveProfile',
};

const toggleValue = (list, value) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

function saveEvent(events, { id, ...fields }) {
  const changes = { ...fields, img: imageIndexFor(fields.category) };
  if (id) return events.map((event) => (event.id === id ? { ...event, ...changes } : event));
  const created = { id: Date.now(), views: 0, count: 0, organizer: OWN_ORGANIZER, ...changes };
  return [created, ...events];
}

export function appDataReducer(state, action) {
  switch (action.type) {
    case ACTIONS.TOGGLE: // key: 'favorites' | 'follows' | 'interests'
      return { ...state, [action.key]: toggleValue(state[action.key], action.value) };

    case ACTIONS.VIEW_EVENT:
      return {
        ...state,
        events: state.events.map((event) => (event.id === action.id ? { ...event, views: event.views + 1 } : event)),
      };

    case ACTIONS.BOOK:
      return {
        ...state,
        bookings: { ...state.bookings, [action.id]: [...(state.bookings[action.id] ?? []), action.booking] },
      };

    case ACTIONS.SAVE_EVENT:
      return { ...state, events: saveEvent(state.events, action.event) };

    case ACTIONS.SAVE_PROFILE:
      return { ...state, profile: action.profile };

    default:
      throw new Error(`Acción desconocida: ${action.type}`);
  }
}
