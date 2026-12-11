import { Link } from 'react-router-dom';
import Brand from './Brand';
import SidebarNav from './SidebarNav';
import AccountButton from './AccountButton';
import { useAppData } from '../../hooks/useAppData';
import { useBusinessMode } from '../../hooks/useBusinessMode';
import { BUSINESS_NAV, CONSUMER_NAV } from '../../constants/navigation';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

export default function Sidebar() {
  const isBusiness = useBusinessMode();
  const { state } = useAppData();
  const { currentUser, isBusiness: isEmpresaAccount } = useAuth();

  const displayName = isBusiness
    ? (state.profile?.name || currentUser?.nombreComercial || currentUser?.nombre || 'Empresa')
    : (currentUser?.nombre || 'Usuario');

  return (
    <aside className="sidebar">
      <Brand />
      <SidebarNav groups={isBusiness ? BUSINESS_NAV : currentUser ? CONSUMER_NAV : [{ label: 'Explorar', items: CONSUMER_NAV[0].items.filter((item) => item.to !== ROUTES.INTERESTS) }]} />

      <div className="sidebar__bottom">
        {isEmpresaAccount && (
          <Link to={isBusiness ? ROUTES.HOME : ROUTES.DASHBOARD} className="mode-switch">
            {isBusiness ? '⌂' : '♧'} <span>{isBusiness ? 'Volver a explorar' : 'Modo empresa'}</span> ↗
          </Link>
        )}
        {!currentUser ? (
          <div className="stack">
            <Link className="mode-switch" to={ROUTES.LOGIN}>Iniciar sesión</Link>
            <Link className="mode-switch" to={ROUTES.REGISTER}>Crear cuenta</Link>
          </div>
        ) : <AccountButton
          name={displayName}
          to={isBusiness ? ROUTES.SETTINGS : ROUTES.INTERESTS}
        />}
      </div>
    </aside>
  );
}
