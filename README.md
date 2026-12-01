# Ronda – Frontend (React + Vite)

Prototipo de las pantallas de Ronda: explorar planes en Santa Cruz y modo empresa.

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
