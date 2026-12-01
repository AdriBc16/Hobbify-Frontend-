import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import CategoryChips from '../../components/events/CategoryChips';
import DiscoverFilters from '../../components/events/DiscoverFilters';
import EventGrid from '../../components/events/EventGrid';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { publicaciones as publicacionesApi } from '../../api/publicaciones';
import { mapPublicacion } from '../../utils/mappers';

/** Los filtros viven en la URL (?categoriaId=&tipo=&precio=&ciudad=&q=) */
export default function DiscoverPage() {
  const [params, setParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const filters = {
    categoriaId: params.get('categoriaId') ?? '',
    tipo: params.get('tipo') ?? '',
    precio: params.get('precio') ?? '',
    ciudad: params.get('ciudad') ?? '',
    q: params.get('q') ?? '',
  };

  const hasActiveFilters = Object.values(filters).some(Boolean);

  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setParams(next);
  };

  const clearAll = () => setParams(new URLSearchParams());

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    publicacionesApi
      .listar({
        q: filters.q,
        tipo: filters.tipo,
        categoriaId: filters.categoriaId,
        precio: filters.precio,
        ciudad: filters.ciudad,
      })
      .then((data) => {
        if (!cancelled) {
          setResults(Array.isArray(data) ? data.map(mapPublicacion) : []);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? 'No se pudieron cargar los planes.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filters.q, filters.tipo, filters.categoriaId, filters.precio, filters.ciudad]);

  return (
    <>
      <PageHeader title="Descubrir" subtitle="Encuentra talleres, charlas y lugares disponibles." />
      <CategoryChips
        showAll
        selected={filters.categoriaId}
        onSelect={(categoriaId) => updateParams({ categoriaId })}
      />
      <section className="section">
        <DiscoverFilters
          type={filters.tipo}
          price={filters.precio}
          ciudad={filters.ciudad}
          query={filters.q}
          resultCount={results.length}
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
          <p className="sub">Buscando planes…</p>
        ) : error ? (
          <EmptyState>{error}</EmptyState>
        ) : results.length === 0 && hasActiveFilters ? (
          <EmptyState>
            No encontramos planes con esos filtros.{' '}
            <Button variant="link" onClick={clearAll}>Mostrar todos los planes</Button>
          </EmptyState>
        ) : (
          <EventGrid events={results} />
        )}
      </section>
    </>
  );
}
