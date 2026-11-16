import { Link } from 'react-router-dom';
import Brand from './Brand';
import SidebarNav from './SidebarNav';
import AccountButton from './AccountButton';
import { useAppData } from '../../hooks/useAppData';
import { useBusinessMode } from '../../hooks/useBusinessMode';
import { BUSINESS_NAV, CONSUMER_NAV } from '../../constants/navigation';
import { ROUTES } from '../../constants/routes';
import { DEMO_USER } from '../../constants/demo';
import './Sidebar.css';

export default function Sidebar() {
  const isBusiness = useBusinessMode();
  const { state } = useAppData();

  return (
    <aside className="sidebar">
      <Brand />
      <SidebarNav groups={isBusiness ? BUSINESS_NAV : CONSUMER_NAV} />

      <div className="sidebar__bottom">
        <Link to={isBusiness ? ROUTES.HOME : ROUTES.DASHBOARD} className="mode-switch">
          {isBusiness ? '⌂' : '♧'} <span>{isBusiness ? 'Volver a explorar' : 'Modo empresa'}</span> ↗
        </Link>
        <AccountButton
          name={isBusiness ? state.profile.name : DEMO_USER.name}
          to={isBusiness ? ROUTES.SETTINGS : ROUTES.INTERESTS}
        />
      </div>
    </aside>
  );
}
