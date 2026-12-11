import { api } from './client';

export const DISCOVER_PAGE_SIZE = 9;

function queryString(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    const values = Array.isArray(value) ? value : [value];
    values.forEach((item) => query.append(key, item));
  });
  return query.toString();
}

/** El catálogo conserva su lista; buscar devuelve content y los totales de página. */
export const publicaciones = {
  listar: (params = {}) => {
    const query = queryString(params);
    return api.get(query ? `/publicaciones?${query}` : '/publicaciones');
  },

  buscar: (params = {}) => {
    const query = queryString({ page: 0, size: DISCOVER_PAGE_SIZE, ...params });
    return api.get(`/busquedas?${query}`);
  },

  obtener: (id) => api.get(`/publicaciones/${id}`),
  obtenerPropia: (id) => api.get(`/publicaciones/mias/${id}`),
  mias: () => api.get('/publicaciones/mias'),
  crear: (datos) => api.post('/publicaciones', datos),
};
