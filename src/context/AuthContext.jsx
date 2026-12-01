import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { auth as authApi } from '../api/auth';

/**
 * AuthContext — conectado al backend real.
 *
 * currentUser: null | { id, nombre, apellido, correo, tipo, nombreComercial }
 *   - tipo: 'USUARIO' | 'EMPRESA'
 *
 * Estados de loading:
 *   - loading: true mientras se verifica la sesión inicial (GET /auth/me)
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Al montar, comprueba si ya hay sesión activa en el servidor
  useEffect(() => {
    authApi
      .me()
      .then(setCurrentUser)
      .catch(() => setCurrentUser(null))
      .finally(() => setLoading(false));
  }, []);

  /**
   * login(correo, contrasena)
   * Retorna { ok: true, user } o { ok: false, error: string }
   */
  const login = useCallback(async (correo, contrasena) => {
    try {
      const user = await authApi.login(correo, contrasena);
      setCurrentUser(user);
      return { ok: true, user };
    } catch (err) {
      return { ok: false, error: err.message ?? 'Error al iniciar sesión.' };
    }
  }, []);

  /**
   * register({ nombre, apellido?, correo, contrasena, tipo, nombreComercial? })
   * tipo: 'USUARIO' | 'EMPRESA'
   * Retorna { ok: true, user } o { ok: false, error: string }
   */
  const register = useCallback(async (datos) => {
    try {
      await authApi.registro(datos);
      // Registrar crea la cuenta; el login establece la sesión HTTP del backend.
      const user = await authApi.login(datos.correo, datos.contrasena);
      setCurrentUser(user);
      return { ok: true, user };
    } catch (err) {
      return { ok: false, error: err.message ?? 'Error al crear la cuenta.' };
    }
  }, []);

  /**
   * logout() — cierra la sesión en el servidor
   */
  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Si falla el logout, igual limpiamos la sesión local
    }
    setCurrentUser(null);
  }, []);

  const isBusiness = currentUser?.tipo === 'EMPRESA';

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout, isBusiness }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
