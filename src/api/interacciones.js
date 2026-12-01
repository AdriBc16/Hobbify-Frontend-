import { api } from './client';

export const favoritos = {
  listar: () => api.get('/favoritos'),
  agregar: (idPublicacion) => api.post(`/favoritos/${idPublicacion}`),
  quitar: (idPublicacion) => api.del(`/favoritos/${idPublicacion}`),
};

export const seguidos = {
  listar: () => api.get('/seguidos'),
  seguir: (idEmpresa) => api.post(`/seguidos/${idEmpresa}`),
  dejarDeSeguir: (idEmpresa) => api.del(`/seguidos/${idEmpresa}`),
};

export const notificaciones = {
  listar: () => api.get('/notificaciones'),
  marcarLeida: (id) => api.put(`/notificaciones/${id}/leer`),
};

export const resenas = {
  porPublicacion: (idPublicacion) => api.get(`/resenas/publicacion/${idPublicacion}`),
  crear: ({ idInscripcion, puntuacion, comentario }) =>
    api.post('/resenas', { idInscripcion, puntuacion, comentario }),
};
