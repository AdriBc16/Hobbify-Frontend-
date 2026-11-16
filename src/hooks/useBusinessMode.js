import { useLocation } from 'react-router-dom';
import { BUSINESS_PREFIX } from '../constants/routes';

/** El modo empresa se deduce de la URL (/empresa/...) */
export function useBusinessMode() {
  return useLocation().pathname.startsWith(BUSINESS_PREFIX);
}
