import { useNavigate } from 'react-router-dom';
import Hero from '../../components/home/Hero';
import CategoryChips from '../../components/events/CategoryChips';
import EventGrid from '../../components/events/EventGrid';
import Button from '../../components/ui/Button';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES, paths } from '../../constants/routes';

const RECOMMENDED_COUNT = 3;

export default function HomePage() {
  const navigate = useNavigate();
  const { state } = useAppData();
  const chosen = state.events.filter((event) => state.interests.includes(event.category));
  const recommended = (chosen.length ? chosen : state.events).slice(0, RECOMMENDED_COUNT);

  return (
    <>
      <Hero />

      <section className="section">
        <div className="section-top">
          <h2>Explora por intereses</h2>
          <Button variant="link" to={ROUTES.INTERESTS}>Personalizar →</Button>
        </div>
        <CategoryChips onSelect={(category) => navigate(paths.discover({ cat: category }))} />
      </section>

      <section className="section">
        <div className="section-top">
          <div>
            <h2>{chosen.length ? 'Recomendados para ti' : 'Planes que te pueden gustar'}</h2>
            <p className="sub">Talleres, eventos y experiencias en Santa Cruz.</p>
          </div>
          <Button variant="link" to={ROUTES.DISCOVER}>Ver todos →</Button>
        </div>
        <EventGrid events={recommended} />
      </section>
    </>
  );
}
