import { api } from './client';

/**
 * inscripciones.mias()                → InscripcionItem[]
 * inscripciones.crear(idPublicacion)  → InscripcionItem
 * inscripciones.cancelar(id)          → null
 */
export const inscripciones = {
  mias: () => api.get('/inscripciones/mias'),
  crear: (idPublicacion) => api.post('/inscripciones', { idPublicacion }),
  cancelar: (id) => api.del(`/inscripciones/${id}`),
};
