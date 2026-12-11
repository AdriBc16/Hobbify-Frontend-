export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/registro',
  DISCOVER: '/descubrir',
  INTERESTS: '/intereses',
  FAVORITES: '/favoritos',
  FOLLOWING: '/siguiendo',
  TICKETS: '/mis-entradas',
  EVENT: '/planes/:id',
  ORGANIZER: '/organizadores/:name',

  DASHBOARD: '/empresa',
  MANAGE: '/empresa/eventos',
  NEW_EVENT: '/empresa/eventos/nuevo',
  EDIT_EVENT: '/empresa/eventos/:id/editar',
  OWN_EVENT: '/empresa/eventos/:id',
  ATTENDEES: '/empresa/eventos/:id/inscritos',
  SETTINGS: '/empresa/pagina',
};

export const BUSINESS_PREFIX = '/empresa';

export const paths = {
  event: (id) => `/planes/${id}`,
  organizer: (name) => `/organizadores/${encodeURIComponent(name)}`,
  editEvent: (id) => `/empresa/eventos/${id}/editar`,
  ownEvent: (id) => `/empresa/eventos/${id}`,
  attendees: (id) => `/empresa/eventos/${id}/inscritos`,
  discover: (params = {}) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();
    return query ? `${ROUTES.DISCOVER}?${query}` : ROUTES.DISCOVER;
  },
};
