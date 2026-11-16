import { ROUTES } from './routes';

export const CONSUMER_NAV = [
  {
    label: 'Explorar',
    items: [
      { to: ROUTES.HOME, label: 'Inicio', icon: '⌂', end: true },
      { to: ROUTES.DISCOVER, label: 'Descubrir', icon: '⌕' },
      { to: ROUTES.INTERESTS, label: 'Mis intereses', icon: '✳' },
    ],
  },
  {
    label: 'Mi actividad',
    items: [
      { to: ROUTES.FAVORITES, label: 'Favoritos', icon: '♡' },
      { to: ROUTES.FOLLOWING, label: 'Siguiendo', icon: '♧' },
      { to: ROUTES.TICKETS, label: 'Mis entradas', icon: '▣' },
    ],
  },
];

export const BUSINESS_NAV = [
  {
    label: 'Organización',
    items: [
      { to: ROUTES.DASHBOARD, label: 'Resumen', icon: '⌂', end: true },
      { to: ROUTES.MANAGE, label: 'Mis eventos', icon: '▣', end: true },
      { to: ROUTES.NEW_EVENT, label: 'Publicar evento', icon: '＋' },
      { to: ROUTES.SETTINGS, label: 'Editar página', icon: '✎' },
    ],
  },
];
