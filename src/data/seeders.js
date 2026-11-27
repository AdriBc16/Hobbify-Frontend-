/**
 * Seeders de usuarios para pruebas (modo frontend sin backend)
 * Puedes usar cualquiera de estas cuentas para iniciar sesión.
 */
export const SEED_USERS = [
  {
    id: 'user-1',
    name: 'Ana García',
    email: 'ana@hobbify.com',
    password: '123456',
    role: 'consumer',          // usuario explorador
    avatar: null,
    createdAt: '2024-01-10',
  },
  {
    id: 'user-2',
    name: 'Carlos Mendoza',
    email: 'carlos@hobbify.com',
    password: '123456',
    role: 'consumer',
    avatar: null,
    createdAt: '2024-02-14',
  },
  {
    id: 'biz-1',
    name: 'Estudio Creativo SCZ',
    email: 'empresa@hobbify.com',
    password: '123456',
    role: 'business',          // cuenta empresa / organizador
    avatar: null,
    createdAt: '2024-01-01',
  },
  {
    id: 'admin-1',
    name: 'Adrián (Admin)',
    email: 'admin@hobbify.com',
    password: 'admin123',
    role: 'business',
    avatar: null,
    createdAt: '2024-01-01',
  },
];

export const AUTH_KEY = 'hobbify-auth';
export const USERS_KEY = 'hobbify-users';

/** Inicializa el store de usuarios si está vacío */
export function seedUsers() {
  const existing = localStorage.getItem(USERS_KEY);
  if (!existing) {
    localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
  }
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
