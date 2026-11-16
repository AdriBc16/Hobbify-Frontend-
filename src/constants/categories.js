export const CATEGORIES = [
  { name: 'Arte y diseño', icon: '✿' },
  { name: 'Música', icon: '♫' },
  { name: 'Aire libre', icon: '♧' },
  { name: 'Gastronomía', icon: '♨' },
  { name: 'Tecnología', icon: '⌘' },
  { name: 'Bienestar', icon: '☀' },
  { name: 'Fotografía', icon: '◎' },
  { name: 'Comunidad', icon: '◇' },
];

export const EVENT_TYPES = ['Taller', 'Charla', 'Evento', 'Experiencia', 'Lugar'];
export const PUBLISHABLE_TYPES = EVENT_TYPES.filter((type) => type !== 'Lugar');
