import { useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import CategoryChips from '../../components/events/CategoryChips';
import DiscoverFilters from '../../components/events/DiscoverFilters';
import EventGrid from '../../components/events/EventGrid';
import { useAppData } from '../../hooks/useAppData';
import { matchesFilters } from '../../utils/eventSelectors';

/** Los filtros viven en la URL (?cat=&type=&price=&q=) para poder compartir la búsqueda */
export default function DiscoverPage() {
  const { state } = useAppData();
  const [params, setParams] = useSearchParams();
  const filters = {
    category: params.get('cat') ?? '',
    type: params.get('type') ?? '',
    price: params.get('price') ?? '',
    query: params.get('q') ?? '',
  };

  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setParams(next);
  };

  const results = state.events.filter((event) => matchesFilters(state, event, filters));

  return (
    <>
      <PageHeader title="Descubrir" subtitle="Encuentra eventos, actividades y lugares en Santa Cruz." />
      <CategoryChips showAll selected={filters.category} onSelect={(cat) => updateParams({ cat })} />
      <section className="section">
        <DiscoverFilters
          type={filters.type}
          price={filters.price}
          query={filters.query}
          resultCount={results.length}
          onChange={updateParams}
        />
        <EventGrid events={results} />
      </section>
    </>
  );
}
