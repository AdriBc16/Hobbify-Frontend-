import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { ROUTES } from '../../constants/routes';

export default function AccountButton({ name, to }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();

  async function handleLogout(e) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await logout();
      navigate(ROUTES.LOGIN, { replace: true });
    } catch (err) { showToast(err.message ?? 'No se pudo cerrar sesión. Inténtalo otra vez.'); }
  }

  return (
    <Link to={to} className="account">
      <b className="account__avatar">{name.charAt(0)}</b>
      <span>
        {name}
        <small>Mi cuenta</small>
      </span>
      <button
        onClick={handleLogout}
        title="Cerrar sesión"
        style={{
          marginLeft: 'auto',
          padding: '4px 8px',
          borderRadius: '7px',
          fontSize: '11px',
          fontWeight: 600,
          color: 'var(--muted)',
          border: '1px solid var(--line)',
          background: 'transparent',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        Salir
      </button>
    </Link>
  );
}
