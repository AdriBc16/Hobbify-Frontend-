import { createContext, useContext, useEffect, useState } from 'react';
import { seedUsers, getUsers, AUTH_KEY, USERS_KEY } from '../data/seeders';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Inicializa seeders y recupera sesión guardada
  useEffect(() => {
    seedUsers();
    const saved = localStorage.getItem(AUTH_KEY);
    if (saved) setCurrentUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  /**
   * Login: busca el usuario en el store local.
   * Retorna { ok: true, user } o { ok: false, error: string }
   */
  function login(email, password) {
    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { ok: false, error: 'Correo o contraseña incorrectos.' };
    const { password: _, ...safeUser } = user;
    localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
    setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  }

  /**
   * Registro: crea un nuevo usuario si el email no existe.
   * Retorna { ok: true, user } o { ok: false, error: string }
   */
  function register({ name, email, password, role = 'consumer' }) {
    const users = getUsers();
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'Ya existe una cuenta con ese correo.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      role,
      avatar: null,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const { password: _, ...safeUser } = newUser;
    localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
    setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
