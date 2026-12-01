import { api } from './client';

/**
 * empresas.mio()                    → PerfilEmpresa
 * empresas.actualizarPerfil(datos)  → PerfilEmpresa
 * empresas.actualizarPresentacion() → PerfilEmpresa
 * empresas.publico(id)              → { perfil, publicaciones }
 */
export const empresas = {
  /** Perfil de la empresa de la sesión actual */
  mio: () => api.get('/empresas/me'),

  /** Actualizar todos los datos públicos del perfil */
  actualizarPerfil: (datos) => api.put('/empresas/me', datos),

  /** Actualizar solo presentación (nombre, descripción, color) */
  actualizarPresentacion: ({ nombreComercial, descripcion, colorPrincipal }) =>
    api.put('/empresas/me/presentacion', { nombreComercial, descripcion, colorPrincipal }),

  /** Perfil público + publicaciones de una empresa por ID */
  publico: (id) => api.get(`/empresas/${id}`),
};
