import Button from './Button';
import './Pagination.css';

export default function Pagination({ page, size, totalElements, totalPages, onChange }) {
  if (totalPages < 1) return null;

  const start = (page - 1) * size + 1;
  const end = Math.min(page * size, totalElements);
  // Mostrar hasta cinco páginas alrededor de la actual.
  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => firstPage + index);

  return (
    <nav className="pagination" aria-label="Paginación de planes">
      <p className="pagination__summary" role="status">
        Mostrando {start}–{end} de {totalElements} planes · Página {page} de {totalPages}
      </p>
      <div className="pagination__controls">
        <Button variant="secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
          Anterior
        </Button>
        {pages.map((number) => (
          <Button
            key={number}
            variant={number === page ? 'primary' : 'secondary'}
            aria-label={`Página ${number}`}
            aria-current={number === page ? 'page' : undefined}
            onClick={() => onChange(number)}
          >
            {number}
          </Button>
        ))}
        <Button variant="secondary" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
          Siguiente
        </Button>
      </div>
    </nav>
  );
}
