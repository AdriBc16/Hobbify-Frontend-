import { useNavigate } from 'react-router-dom';
import Hero from '../../components/home/Hero';
import CategoryChips from '../../components/events/CategoryChips';
import EventGrid from '../../components/events/EventGrid';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES, paths } from '../../constants/routes';

const RECOMMENDED_COUNT = 3;

export default function HomePage() {
  const navigate = useNavigate();
  const { state, loadPublicData } = useAppData();

  const interestIds = state.interests.map((c) => c.id);
  const chosen = interestIds.length
    ? state.events.filter((event) =>
        (event.categoryIds ?? []).some((id) => interestIds.includes(id))
      )
    : [];
  const recommended = (chosen.length ? chosen : state.events).slice(0, RECOMMENDED_COUNT);

  return (
    <>
      <Hero />
      <section className="section" aria-label="Catálogo por tipo">
        <h2>¿Qué quieres descubrir?</h2>
        <div className="actions">
          <Button to={paths.discover({ tipo: 'taller' })}>Talleres</Button>
          <Button to={paths.discover({ tipo: 'lugar' })}>Lugares de reunión</Button>
          <Button to={paths.discover({ tipo: 'charla' })}>Charlas</Button>
        </div>
      </section>

      <section className="section">
        <div className="section-top">
          <h2>Explora por intereses</h2>
          <Button variant="link" to={ROUTES.INTERESTS}>Personalizar →</Button>
        </div>
        <CategoryChips
          onSelect={(categoriaId) => navigate(paths.discover({ categoriaId }))}
        />
      </section>

      <section className="section">
        <div className="section-top">
          <div>
            <h2>{chosen.length ? 'Recomendados para ti' : 'Planes que te pueden gustar'}</h2>
            <p className="sub">Talleres, charlas y lugares publicados en Hobbify.</p>
          </div>
          <Button variant="link" to={ROUTES.DISCOVER}>Ver todos →</Button>
        </div>

        {state.loading ? (
          <p className="sub">Cargando planes…</p>
        ) : state.error ? (
          <EmptyState>
            {state.error}{' '}
            <Button variant="link" onClick={loadPublicData}>Reintentar</Button>
          </EmptyState>
        ) : (
          <EventGrid events={recommended} />
        )}
      </section>
    </>
  );
}
