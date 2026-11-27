import { Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { ROUTES } from '../constants/routes';
import PrivateRoute from './PrivateRoute';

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
        {/* Modo explorar — requieren login */}
        <Route path={ROUTES.HOME} element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path={ROUTES.DISCOVER} element={<PrivateRoute><DiscoverPage /></PrivateRoute>} />
        <Route path={ROUTES.INTERESTS} element={<PrivateRoute><InterestsPage /></PrivateRoute>} />
        <Route path={ROUTES.EVENT} element={<PrivateRoute><EventDetailPage /></PrivateRoute>} />
        <Route path={ROUTES.ORGANIZER} element={<PrivateRoute><OrganizerPage /></PrivateRoute>} />
        <Route path={ROUTES.FAVORITES} element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
        <Route path={ROUTES.FOLLOWING} element={<PrivateRoute><FollowingPage /></PrivateRoute>} />
        <Route path={ROUTES.TICKETS} element={<PrivateRoute><TicketsPage /></PrivateRoute>} />

        {/* Modo empresa — requieren login + rol business */}
        <Route path={ROUTES.DASHBOARD} element={<PrivateRoute role="business"><DashboardPage /></PrivateRoute>} />
        <Route path={ROUTES.MANAGE} element={<PrivateRoute role="business"><ManageEventsPage /></PrivateRoute>} />
        <Route path={ROUTES.NEW_EVENT} element={<PrivateRoute role="business"><EventFormPage /></PrivateRoute>} />
        <Route path={ROUTES.EDIT_EVENT} element={<PrivateRoute role="business"><EventFormPage /></PrivateRoute>} />
        <Route path={ROUTES.ATTENDEES} element={<PrivateRoute role="business"><AttendeesPage /></PrivateRoute>} />
        <Route path={ROUTES.SETTINGS} element={<PrivateRoute role="business"><SettingsPage /></PrivateRoute>} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
