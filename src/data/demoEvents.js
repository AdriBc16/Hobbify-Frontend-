import { DEFAULT_CAPACITY } from '../constants/demo';

/** count = inscritos previos de ejemplo; views = visualizaciones */
const events = [
  { id: 1, title: 'Cerámica para principiantes', category: 'Arte y diseño', type: 'Taller', date: '2026-11-21', place: 'Equipetrol', price: 85, organizer: 'Casa Taller', img: 0, count: 18, views: 342, description: 'Una tarde para aprender a moldear arcilla y crear tu primera pieza. Los materiales están incluidos.' },
  { id: 2, title: 'Jazz bajo las estrellas', category: 'Música', type: 'Evento', date: '2026-11-21', place: 'Zona Norte', price: 60, organizer: 'Patio Sonoro', img: 1, count: 54, views: 816, description: 'Una noche de jazz en vivo con músicos locales y un repertorio de clásicos e improvisación.' },
  { id: 3, title: 'Caminata al amanecer', category: 'Aire libre', type: 'Experiencia', date: '2026-11-22', place: 'Porongo', price: 0, organizer: 'Ruta Verde', img: 2, count: 29, views: 413, description: 'Recorre un sendero de baja dificultad con un guía local. Lleva agua, calzado cómodo y protección solar.' },
  { id: 4, title: 'Café de origen boliviano', category: 'Gastronomía', type: 'Lugar', date: '', place: 'Equipetrol', price: 0, organizer: 'Grano Vivo', img: 3, count: 0, views: 257, description: 'Cafetería de especialidad con granos de productores bolivianos. Abierta de martes a domingo.' },
  { id: 5, title: 'IA para proyectos creativos', category: 'Tecnología', type: 'Charla', date: '2026-11-25', place: 'Centro', price: 0, organizer: 'Comunidad Tech SCZ', img: 4, count: 21, views: 290, description: 'Una charla práctica para explorar ideas, herramientas y casos de uso de IA.' },
  { id: 6, title: 'Acuarela botánica', category: 'Arte y diseño', type: 'Taller', date: '2026-11-28', place: 'Equipetrol', price: 95, organizer: 'Casa Taller', img: 5, count: 12, views: 198, description: 'Aprende a pintar hojas y flores con acuarela. Incluye una guía de ejercicios y materiales.' },
];

export const DEMO_EVENTS = events.map((event) => ({ capacity: DEFAULT_CAPACITY, ...event }));

export const INITIAL_STATE = {
  events: DEMO_EVENTS,
  favorites: [],
  follows: [],
  interests: [],
  bookings: {},
  profile: {
    name: 'Casa Taller',
    description: 'Un espacio en Santa Cruz para aprender técnicas creativas y hacer algo con tus propias manos.',
    color: '#522bb8',
  },
};
