import '../../components/events/CategoryChips.css';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Chip from '../../components/ui/Chip';
import { useAppData } from '../../hooks/useAppData';
import DiscoverFilters from '../../components/events/DiscoverFilters';
import EventGrid from '../../components/events/EventGrid';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import { DISCOVER_PAGE_SIZE, publicaciones as publicacionesApi } from '../../api/publicaciones';
import { mapPublicacion } from '../../utils/mappers';

/** La URL conserva filtros y página (desde 1); la API numera páginas desde 0. */
export default function DiscoverPage() {
  const [params, setParams] = useSearchParams();
  const { state } = useAppData();
  const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  const rawPage = params.get('page') ?? '1';
  const parsedPage = Number(rawPage);
  const page = /^[1-9]\d*$/.test(rawPage) && Number.isSafeInteger(parsedPage) && parsedPage <= 2147483647
    ? parsedPage : 1;
  const filters = {
    categoriaId: params.get('categoriaId') ?? '',
    tipo: params.get('tipo') ?? '',
    precio: params.get('precio') ?? '',
    ciudad: params.get('ciudad') ?? '',
    q: params.get('q') ?? '',
  };
  const etiquetas = params.getAll('etiquetas');
  const hasActiveFilters = Object.values(filters).some(Boolean) || etiquetas.length > 0;
  const searchParams = new URLSearchParams({ ...filters, page: page - 1, size: DISCOVER_PAGE_SIZE });
  etiquetas.forEach((name) => searchParams.append('etiquetas', name));
  const searchKey = searchParams.toString();
  const selectedNames = [...new Set([...etiquetas, ...state.categories.filter((c) => String(c.id) === filters.categoriaId).map((c) => c.nombre)])];

  const toggleTag = (name) => {
    const next = new URLSearchParams(params);
    next.delete('page');
    next.delete('categoriaId');
    next.delete('etiquetas');
    const names = selectedNames.includes(name) ? selectedNames.filter((n) => n !== name) : [...selectedNames, name];
    names.forEach((n) => next.append('etiquetas', n));
    setParams(next);
  };

  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    next.delete('page');
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setParams(next);
  };

  const changePage = (number) => {
    const next = new URLSearchParams(params);
    if (number === 1) next.delete('page');
    else next.set('page', number);
    setParams(next);
  };

  const clearAll = () => setParams(new URLSearchParams());

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    const query = new URLSearchParams(searchKey);
    publicacionesApi.buscar({ ...Object.fromEntries(query), etiquetas: query.getAll('etiquetas') })
      .then((result) => {
        if (cancelled) return;
        if (!Array.isArray(result?.content)) throw new Error('No se pudo interpretar la búsqueda.');
        // Si el catálogo cambió o la URL apunta fuera de rango, volver a una página válida.
        const lastPage = Math.max(1, result.totalPages);
        if (page > lastPage) {
          setParams((current) => {
            const next = new URLSearchParams(current);
            if (lastPage === 1) next.delete('page');
            else next.set('page', lastPage);
            return next;
          }, { replace: true });
          return;
        }
        setData({ ...result, content: result.content.map(mapPublicacion) });
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? 'No se pudieron cargar los planes.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [searchKey, page, attempt, setParams]);

  return (
    <>
      <PageHeader title={({ taller: 'Talleres', lugar: 'Lugares de reunión', charla: 'Charlas' })[filters.tipo] || 'Descubrir'} subtitle="Encuentra talleres, charlas y lugares disponibles." />
      <div className="category-chips" aria-label="Filtrar por etiquetas">
        <Chip active={selectedNames.length === 0} onClick={() => {
          const next = new URLSearchParams(params); next.delete('categoriaId'); next.delete('etiquetas'); next.delete('page'); setParams(next);
        }}>Todas las etiquetas</Chip>
        {state.categories.map((c) => <Chip key={c.id} active={selectedNames.includes(c.nombre)} disabled={selectedNames.length >= 10 && !selectedNames.includes(c.nombre)} onClick={() => toggleTag(c.nombre)}>{c.nombre}</Chip>)}
      </div>
      <section className="section" aria-busy={loading}>
        <DiscoverFilters
          type={filters.tipo}
          price={filters.precio}
          ciudad={filters.ciudad}
          query={filters.q}
          resultCount={loading || error ? null : data.totalElements}
          hasActiveFilters={hasActiveFilters}
          onChange={(changes) => {
            const mapped = {};
            if ('type' in changes) mapped.tipo = changes.type;
            if ('price' in changes) mapped.precio = changes.price;
            if ('ciudad' in changes) mapped.ciudad = changes.ciudad;
            if ('q' in changes) mapped.q = changes.q;
            updateParams(mapped);
          }}
          onClear={clearAll}
        />

        {loading ? (
          <p className="sub" role="status">Buscando planes…</p>
        ) : error ? (
          <EmptyState>
            {error}{' '}
            <Button variant="link" onClick={() => setAttempt((value) => value + 1)}>Reintentar</Button>
          </EmptyState>
        ) : data.content.length === 0 && hasActiveFilters ? (
          <EmptyState>
            No encontramos planes con esos filtros.{' '}
            <Button variant="link" onClick={clearAll}>Mostrar todos los planes</Button>
          </EmptyState>
        ) : (
          <>
            <EventGrid events={data.content} />
            <Pagination
              page={page}
              size={DISCOVER_PAGE_SIZE}
              totalElements={data.totalElements}
              totalPages={data.totalPages}
              onChange={changePage}
            />
          </>
        )}
      </section>
    </>
  );
}
