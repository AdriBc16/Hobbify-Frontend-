import ceramica from '../assets/images/ceramica.webp';
import jazz from '../assets/images/jazz.webp';
import caminata from '../assets/images/caminata.webp';
import cafe from '../assets/images/cafe.webp';
import tecnologia from '../assets/images/tecnologia.webp';
import acuarela from '../assets/images/acuarela.webp';

export const EVENT_IMAGES = [ceramica, jazz, caminata, cafe, tecnologia, acuarela];

const IMAGE_BY_CATEGORY = {
  'Arte y diseño': 0,
  Música: 1,
  'Aire libre': 2,
  Gastronomía: 3,
  Tecnología: 4,
};

export const imageIndexFor = (category) => IMAGE_BY_CATEGORY[category] ?? 5;
export const imageOf = (event) => EVENT_IMAGES[event.img] ?? EVENT_IMAGES[5];
