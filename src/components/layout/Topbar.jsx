import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import { useBusinessMode } from '../../hooks/useBusinessMode';
import { ROUTES } from '../../constants/routes';
import './Topbar.css';

export default function Topbar() {
  const isBusiness = useBusinessMode();

  return (
    <header className="topbar">
      <div className="topbar__location">⌖ <span>Santa Cruz de la Sierra</span></div>
      {!isBusiness && <SearchBar />}
      <Link to={isBusiness ? ROUTES.DASHBOARD : ROUTES.FOLLOWING} className="topbar__bell" aria-label="Novedades">♧</Link>
    </header>
  );
}
