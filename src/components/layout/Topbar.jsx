import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SearchBar from './SearchBar';
import { useBusinessMode } from '../../hooks/useBusinessMode';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES } from '../../constants/routes';
import './Topbar.css';

export default function Topbar() {
  const isBusiness = useBusinessMode();
  const { currentUser } = useAuth();
  const { state } = useAppData();
  const unreadCount = (state.notificaciones ?? []).filter((n) => !n.leida).length;

  return (
    <header className="topbar">
      <div className="topbar__location">⌖ <span>Bolivia</span></div>
      {!isBusiness && <SearchBar />}
      {currentUser && <Link
        to={isBusiness ? ROUTES.DASHBOARD : ROUTES.FOLLOWING}
        className="topbar__bell"
        aria-label="Novedades"
        style={{ position: 'relative' }}
      >
        ♧
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: 'var(--purple)',
              color: 'white',
              borderRadius: '999px',
              fontSize: '10px',
              fontWeight: 700,
              minWidth: '16px',
              height: '16px',
              display: 'grid',
              placeItems: 'center',
              padding: '0 4px',
            }}
          >
            {unreadCount}
          </span>
        )}
      </Link>}
    </header>
  );
}
