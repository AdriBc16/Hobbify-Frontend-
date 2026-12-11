# Hobbify – Frontend (React + Vite)

Frontend de Hobbify: catálogo público de talleres, charlas y lugares de reunión, con funciones personales y gestión de empresa.

## Cómo correrlo
```bash
npm install
npm run dev        # http://localhost:5173
```
El frontend consume el backend de Hobbify en `http://localhost:8080/api/v1`. Puedes cambiarlo con `VITE_API_URL` (por ejemplo, en `.env.local`). Arranca también el backend y usa `localhost` en ambos servicios para conservar las cookies de sesión.

## Búsqueda y paginación

Descubrir usa `GET /api/v1/busquedas` con **9 planes por página**. El buscador encuentra coincidencias en nombres y etiquetas. Categoría, tipo, precio y ciudad se combinan en el servidor. El contador muestra el total filtrado; al cambiar filtros se vuelve a la primera página.

La URL de la pantalla numera desde `page=1` y la API desde `page=0`. Las páginas se pueden enlazar y los botones Atrás/Adelante conservan filtros y posición. Una página fuera de rango se corrige a la última disponible.

Para el catálogo de desarrollo de **20 planes**, ejecuta `seed-eventos.sql` del backend sobre una base con las empresas y categorías de demostración ya cargadas: verás **9, 9 y 2** tarjetas. El segundo script se puede repetir sin duplicar planes.

Verificación: `npm run build`, navegación por las tres páginas, búsqueda por etiquetas, filtros combinados, recarga de una página enlazada y recuperación de páginas fuera de rango.

## Pantallas
| Modo | Ruta | Página |
|---|---|---|
| Explorar | `/` | Inicio (hero, intereses, recomendados) |
| | `/descubrir` | Descubrir con filtros (`?categoriaId=&tipo=&precio=&ciudad=&q=&page=`) |
| | `/intereses` | Mis intereses |
| | `/planes/:id` | Detalle + inscripción |
| | `/organizadores/:name` | Página del organizador |
| | `/favoritos`, `/siguiendo`, `/mis-entradas` | Mi actividad |
| Empresa | `/empresa` | Resumen con métricas |
| | `/empresa/eventos` | Mis eventos |
| | `/empresa/eventos/nuevo` · `/:id/editar` | Publicar / editar evento |
| | `/empresa/eventos/:id/inscritos` | Inscritos + descarga Excel |
| | `/empresa/pagina` | Editar página |

## Estructura
```
src/
├── App.jsx, main.jsx        Entrada y providers
├── routes/                  AppRouter (todas las rutas)
├── pages/
│   ├── consumer/            Pantallas del modo explorar
│   └── business/            Pantallas del modo empresa
├── components/
│   ├── layout/              AppLayout, Sidebar, Topbar, SearchBar…
│   ├── ui/                  Button, Field, Chip, Badge, Modal, Toast…
│   ├── events/              EventCard, EventGrid, EventForm, EventTable…
│   ├── home/  organizer/  dashboard/
├── context/                 Estado global (AppDataContext + reducer) y Toast
├── hooks/                   useAppData, useToast, useBusinessMode…
├── constants/               Rutas, navegación, categorías
├── data/                    Eventos de demostración e imágenes
├── utils/                   Formato, selectores, exportar Excel
└── styles/global.css        Variables y estilos compartidos
```

## Convenciones
- Un componente por archivo (`PascalCase.jsx`) con su `.css` al lado.
- Los datos compartidos se gestionan en `useAppData()`; Descubrir consulta su página con `publicaciones.buscar()`.
- Los cálculos (cupos, inscritos, filtros) están en `utils/eventSelectors.js`, fuera de los componentes.
- Los clientes HTTP viven en `src/api/`; la adaptación de publicaciones vive en `utils/mappers.js`.

## Inscritos y Excel

Con una sesión de empresa, abre **Gestiona tus eventos → Ver inscritos**. La tabla consulta el backend y muestra nombre, correo, fecha de inscripción en hora de Bolivia y estado, incluidas las inscripciones canceladas y pendientes de pago. **Exportar a Excel** descarga el archivo generado por el backend para ese plan; desde la lista de publicaciones puedes exportar todas las inscripciones de la empresa. El listado vacío permite descargar un Excel con encabezados. Los errores de sesión o permisos se muestran en pantalla y no se guardan como archivos Excel.

El backend debe tener incorporados los endpoints `/empresas/me/publicaciones/{id}/inscritos`, `/empresas/me/publicaciones/{id}/inscritos.xlsx` y `/empresas/me/publicaciones/inscritos.xlsx`. El cliente conserva la cookie de sesión en las consultas y las descargas.

Para verificar el cliente HTTP: `node --test src/api/inscritosEmpresa.test.js`. Para compilar: `npm run build`.

## Sprints 1 y 2

Inicio, búsqueda, fichas y perfiles se visitan sin sesión. El inicio enlaza a los tres catálogos y Descubrir conserva texto, tipo y varias etiquetas en la URL. Inscribirse, favoritos y gestión siguen requiriendo cuenta.

El formulario admite inscripciones gratuitas también para lugares. Las fichas muestran todas las etiquetas, horario o inicio/fin, costo y apertura. El panel usa la fecha de publicación y ofrece vista privada de borradores. El perfil público presenta todos los contactos guardados.

### Verificación del frontend

- `npm test`: pruebas del cliente HTTP.
- `npm run build`: compilación.
- `npm run test:e2e`: 15 recorridos reales de las HU de Sprints 1 y 2.

Los recorridos requieren Playwright accesible como módulo (`npm install --no-save --package-lock=false playwright`, o `PLAYWRIGHT_MODULE_PATH` apuntando a una instalación externa) y Chromium (`npx playwright install chromium`) o Chrome instalado (`E2E_BROWSER_CHANNEL=chrome`). Se ejecutan únicamente sobre una base desechable, inicialmente sin publicaciones y con etiquetas Arte y Comunidad.

Arranca backend de pruebas en 8087, permite el origen `http://localhost:5177` e inicia Vite con `VITE_API_URL=http://localhost:8087/api/v1 npm run dev -- --port 5177`. Después:

```sh
E2E_ALLOW_WRITES=1 E2E_BASE_URL=http://localhost:5177 \
  E2E_API_URL=http://localhost:8087/api/v1 \
  E2E_BROWSER_CHANNEL=chrome npm run test:e2e
```

El runner crea cuentas y publicaciones; no debe apuntarse a datos de desarrollo o producción. `E2E_OUTPUT_DIR` configura las capturas. La matriz completa está en `hobbify/docs/sprints-1-2-aceptacion.md` del repositorio backend.
