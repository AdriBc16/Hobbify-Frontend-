import { api } from './client';

/**
 * publicaciones.listar(params) → PublicacionDetalle[]
 * publicaciones.obtener(id)    → PublicacionDetalle
 * publicaciones.mias()         → PublicacionDetalle[]
 * publicaciones.crear(body)    → PublicacionDetalle
 */
export const publicaciones = {
  listar: (params = {}) => {
    const clean = Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== ''
    );
    const query = new URLSearchParams(clean).toString();
    return api.get(query ? `/publicaciones?${query}` : '/publicaciones');
  },

  obtener: (id) => api.get(`/publicaciones/${id}`),

  mias: () => api.get('/publicaciones/mias'),

  crear: (datos) => api.post('/publicaciones', datos),
};
