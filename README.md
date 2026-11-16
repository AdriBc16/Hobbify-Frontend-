# Ronda – Frontend (React + Vite)

Prototipo de las pantallas de Ronda: explorar planes en Santa Cruz y modo empresa.

## Cómo correrlo
```bash
npm install
npm run dev        # http://localhost:5173
```
Los datos son de demostración y se guardan en el navegador (localStorage).

## Pantallas
| Modo | Ruta | Página |
|---|---|---|
| Explorar | `/` | Inicio (hero, intereses, recomendados) |
| | `/descubrir` | Descubrir con filtros (`?cat=&type=&price=&q=`) |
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
- Las páginas leen y modifican datos solo a través de `useAppData()`.
- Los cálculos (cupos, inscritos, filtros) están en `utils/eventSelectors.js`, fuera de los componentes.
- Para conectar un backend, solo hay que cambiar `context/AppDataContext.jsx`; las páginas no cambian.
