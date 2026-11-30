import { api } from './client';

/**
 * categorias.listar()                   → Categoria[]
 * categorias.misIntereses()             → Categoria[]
 * categorias.guardarIntereses(ids)      → Categoria[] | null
 */
export const categorias = {
  listar: () => api.get('/categorias'),
  misIntereses: () => api.get('/categorias/mis-intereses'),
  guardarIntereses: (categoriaIds) =>
    api.put('/categorias/mis-intereses', { categoriaIds }),
};
