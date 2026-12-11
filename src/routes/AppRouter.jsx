import { Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { ROUTES } from '../constants/routes';
import PrivateRoute from './PrivateRoute';
import BusinessDataBoundary from '../components/layout/BusinessDataBoundary';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

import HomePage from '../pages/consumer/HomePage';
import DiscoverPage from '../pages/consumer/DiscoverPage';
import InterestsPage from '../pages/consumer/InterestsPage';
import EventDetailPage from '../pages/consumer/EventDetailPage';
import OrganizerPage from '../pages/consumer/OrganizerPage';
import FavoritesPage from '../pages/consumer/FavoritesPage';
import FollowingPage from '../pages/consumer/FollowingPage';
import TicketsPage from '../pages/consumer/TicketsPage';

import DashboardPage from '../pages/business/DashboardPage';
import ManageEventsPage from '../pages/business/ManageEventsPage';
import EventFormPage from '../pages/business/EventFormPage';
import AttendeesPage from '../pages/business/AttendeesPage';
import SettingsPage from '../pages/business/SettingsPage';

import NotFoundPage from '../pages/NotFoundPage';

export default function AppRouter() {
  return (
    <Routes>
      {/* Rutas públicas (sin layout) */}
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

      {/* Rutas con layout principal */}
      <Route element={<AppLayout />}>
        {/* Consulta pública; las acciones de cuenta requieren sesión. */}
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.DISCOVER} element={<DiscoverPage />} />
        <Route path={ROUTES.INTERESTS} element={<PrivateRoute><InterestsPage /></PrivateRoute>} />
        <Route path={ROUTES.EVENT} element={<EventDetailPage />} />
        <Route path={ROUTES.ORGANIZER} element={<OrganizerPage />} />
        <Route path={ROUTES.FAVORITES} element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
        <Route path={ROUTES.FOLLOWING} element={<PrivateRoute><FollowingPage /></PrivateRoute>} />
        <Route path={ROUTES.TICKETS} element={<PrivateRoute><TicketsPage /></PrivateRoute>} />

        {/* Modo empresa — requieren login + tipo EMPRESA */}
        <Route path={ROUTES.DASHBOARD} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><DashboardPage /></BusinessDataBoundary></PrivateRoute>} />
        <Route path={ROUTES.MANAGE} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><ManageEventsPage /></BusinessDataBoundary></PrivateRoute>} />
        <Route path={ROUTES.NEW_EVENT} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><EventFormPage /></BusinessDataBoundary></PrivateRoute>} />
        <Route path={ROUTES.EDIT_EVENT} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><EventFormPage /></BusinessDataBoundary></PrivateRoute>} />
        <Route path={ROUTES.OWN_EVENT} element={<PrivateRoute role="EMPRESA"><EventDetailPage own /></PrivateRoute>} />
        <Route path={ROUTES.ATTENDEES} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><AttendeesPage /></BusinessDataBoundary></PrivateRoute>} />
        <Route path={ROUTES.SETTINGS} element={<PrivateRoute role="EMPRESA"><BusinessDataBoundary><SettingsPage /></BusinessDataBoundary></PrivateRoute>} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
