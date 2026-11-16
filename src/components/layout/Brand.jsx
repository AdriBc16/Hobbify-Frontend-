import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export default function Brand() {
  return (
    <Link to={ROUTES.HOME} className="brand" aria-label="Ronda, inicio">
      <span className="brand__mark">✳</span> ronda<span className="brand__dot">.</span>
    </Link>
  );
}
