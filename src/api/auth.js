import { api, invalidarCsrf } from './client';

/**
 * auth.csrf()          → { headerName, token }
 * auth.login()         → Cuenta
 * auth.registro()      → Cuenta
 * auth.me()            → Cuenta
 * auth.logout()        → null
 */
export const auth = {
  /** Registrar una cuenta nueva */
  registro: ({ nombre, apellido, correo, contrasena, tipo, nombreComercial }) =>
    api.post('/auth/registro', { nombre, apellido, correo, contrasena, tipo, nombreComercial }),

  /** Iniciar sesión — renueva CSRF tras el login */
  login: async (correo, contrasena) => {
    const cuenta = await api.post('/auth/login', { correo, contrasena });
    // El login invalida la sesión anterior y emite un nuevo CSRF
    invalidarCsrf();
    return cuenta;
  },

  /** Consultar cuenta de la sesión activa */
  me: () => api.get('/auth/me'),

  /** Cerrar sesión — invalida CSRF local */
  logout: async () => {
    const result = await api.post('/auth/logout');
    invalidarCsrf();
    return result;
  },
};
