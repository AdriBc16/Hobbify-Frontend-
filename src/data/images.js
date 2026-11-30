import ceramica from '../assets/images/ceramica.webp';
import jazz from '../assets/images/jazz.webp';
import caminata from '../assets/images/caminata.webp';
import cafe from '../assets/images/cafe.webp';
import tecnologia from '../assets/images/tecnologia.webp';
import acuarela from '../assets/images/acuarela.webp';

export const EVENT_IMAGES = [ceramica, jazz, caminata, cafe, tecnologia, acuarela];

export function imageIndexFor(category = '') {
  const c = category.toLowerCase();
  if (c.includes('cerám') || c.includes('ceram') || c.includes('arte') || c.includes('manual')) return 0;
  if (c.includes('músic') || c.includes('music') || c.includes('jazz')) return 1;
  if (c.includes('aire') || c.includes('caminat') || c.includes('natur')) return 2;
  if (c.includes('gastronom') || c.includes('café') || c.includes('cafe')) return 3;
  if (c.includes('tecnolog') || c.includes('fotograf') || c.includes('video')) return 4;
  return 5;
}

export const imageOf = (event) => {
  if (event?.imgUrl || event?.imagenUrl) return event.imgUrl || event.imagenUrl;
  return EVENT_IMAGES[imageIndexFor(event?.category)] ?? EVENT_IMAGES[5];
};
