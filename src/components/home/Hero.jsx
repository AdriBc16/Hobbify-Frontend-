import Button from '../ui/Button';
import { EVENT_IMAGES } from '../../data/images';
import { ROUTES } from '../../constants/routes';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__copy">
        <span className="eyebrow">✳ &nbsp; PLANES EN SANTA CRUZ</span>
        <h1>La ciudad tiene<br /> <em>un plan para ti.</em></h1>
        <p>Descubre talleres, charlas y lugares para disfrutar lo que te gusta, cerca de ti.</p>
        <Button variant="yellow" to={ROUTES.DISCOVER}>Explorar planes ↗</Button>
      </div>
      <div className="hero__art" aria-hidden="true">
        <img className="hero__shot hero__shot--one" src={EVENT_IMAGES[0]} alt="" />
        <img className="hero__shot hero__shot--two" src={EVENT_IMAGES[1]} alt="" />
        <span className="hero__spark">✳</span>
        <span className="hero__spark hero__spark--small">✦</span>
      </div>
    </section>
  );
}
