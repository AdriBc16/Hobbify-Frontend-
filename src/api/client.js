/**
 * Cliente HTTP base para la API de Hobbify.
 * - Incluye cookies de sesión (credentials: 'include')
 * - Gestiona el token CSRF automáticamente antes de POST, PUT y DELETE
 * - Traduce respuestas de error HTTP (400, 401, 403, 409, etc.) en errores legibles
 */

const BASE_URL = import.meta.env?.VITE_API_URL ?? 'http://localhost:8080/api/v1';

let csrfHeader = 'X-CSRF-TOKEN';
let csrfToken = null;

/** Obtiene (o reutiliza) el token CSRF del servidor */
async function obtenerCsrf() {
  const res = await fetch(`${BASE_URL}/auth/csrf`, { credentials: 'include' });
  if (!res.ok) throw new Error('No se pudo obtener el token de seguridad (CSRF).');
  const data = await res.json();
  csrfHeader = data.headerName || 'X-CSRF-TOKEN';
  csrfToken = data.token;
  return csrfToken;
}

/** Invalida el token local para forzar renovación en la próxima escritura */
export function invalidarCsrf() {
  csrfToken = null;
}

function mensajePorEstado(status) {
  switch (status) {
    case 400:
      return 'Revisa los datos ingresados e inténtalo de nuevo.';
    case 401:
      return 'Tu sesión expiró o no has iniciado sesión.';
    case 403:
      return 'No tienes permisos para realizar esta acción.';
    case 404:
      return 'El recurso solicitado no existe.';
    case 409:
      return 'Ya existe un registro con esos datos o hay un conflicto.';
    default:
      return `Error del servidor (${status}).`;
  }
}

async function request(method, path, body, responseType = 'json') {
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  // Las escrituras (POST, PUT, DELETE) necesitan CSRF
  if (method !== 'GET') {
    if (!csrfToken) await obtenerCsrf();
    headers[csrfHeader] = csrfToken;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    credentials: 'include',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  if (res.ok && responseType === 'blob') return res.blob();

  const text = await res.text();
  let json = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text };
    }
  }

  if (!res.ok) {
    if (res.status === 403 && method !== 'GET') {
      invalidarCsrf();
    }
    const mensaje =
      json?.detail ?? json?.message ?? json?.title ?? mensajePorEstado(res.status);
    const err = new Error(mensaje);
    err.status = res.status;
    err.data = json;
    throw err;
  }

  return json;
}

export const api = {
  get: (path) => request('GET', path),
  getBlob: (path) => request('GET', path, undefined, 'blob'),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  del: (path, body) => request('DELETE', path, body),
};
