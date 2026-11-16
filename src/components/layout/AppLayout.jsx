import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import './AppLayout.css';

export default function AppLayout() {
  useScrollToTop();
  return (
    <>
      <Sidebar />
      <div className="workspace">
        <Topbar />
        <main className="main">
          <Outlet />
        </main>
      </div>
    </>
  );
}
