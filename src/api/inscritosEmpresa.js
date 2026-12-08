import { api } from './client.js';

const BASE = '/empresas/me/publicaciones';

export const inscritosEmpresa = {
  listar: (id) => api.get(`${BASE}/${id}/inscritos`),
  exportar: (id) => api.getBlob(`${BASE}/${id}/inscritos.xlsx`),
  exportarTodos: () => api.getBlob(`${BASE}/inscritos.xlsx`),
};
