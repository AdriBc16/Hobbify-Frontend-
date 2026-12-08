import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { inscritosEmpresa } from './inscritosEmpresa.js';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test('consulta los inscritos de la publicación usando la sesión', async () => {
  const rows = [{ idInscripcion: 1, nombre: 'Ana Pérez', estado: 'confirmada' }];
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'http://localhost:8080/api/v1/empresas/me/publicaciones/12/inscritos');
    assert.equal(options.credentials, 'include');
    assert.equal(options.method, 'GET');
    return Response.json(rows);
  };
  assert.deepEqual(await inscritosEmpresa.listar(12), rows);
});

test('descarga el Excel individual y consolidado sin alterar los bytes', async () => {
  const bytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0, 255, 128]);
  const paths = [];
  globalThis.fetch = async (url, options) => {
    paths.push(new URL(url).pathname);
    assert.equal(options.credentials, 'include');
    return new Response(bytes, {
      headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
    });
  };
  for (const blob of [await inscritosEmpresa.exportar(12), await inscritosEmpresa.exportarTodos()]) {
    assert.deepEqual(new Uint8Array(await blob.arrayBuffer()), bytes);
  }
  assert.deepEqual(paths, [
    '/api/v1/empresas/me/publicaciones/12/inscritos.xlsx',
    '/api/v1/empresas/me/publicaciones/inscritos.xlsx',
  ]);
});

test('un error de permisos se muestra como error y no se descarga como Excel', async () => {
  globalThis.fetch = async () => Response.json({ detail: 'Publicación no encontrada' }, { status: 404 });
  await assert.rejects(inscritosEmpresa.exportar(99), {
    message: 'Publicación no encontrada', status: 404,
  });
});

test('una sesión vencida se informa antes de descargar', async () => {
  globalThis.fetch = async () => new Response(null, { status: 401 });
  await assert.rejects(inscritosEmpresa.exportarTodos(), {
    message: 'Tu sesión expiró o no has iniciado sesión.', status: 401,
  });
});
