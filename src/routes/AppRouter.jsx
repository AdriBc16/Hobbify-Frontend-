import { Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { ROUTES } from '../constants/routes';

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
      <Route element={<AppLayout />}>
        {/* Modo explorar */}
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.DISCOVER} element={<DiscoverPage />} />
        <Route path={ROUTES.INTERESTS} element={<InterestsPage />} />
        <Route path={ROUTES.EVENT} element={<EventDetailPage />} />
        <Route path={ROUTES.ORGANIZER} element={<OrganizerPage />} />
        <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
        <Route path={ROUTES.FOLLOWING} element={<FollowingPage />} />
        <Route path={ROUTES.TICKETS} element={<TicketsPage />} />

        {/* Modo empresa */}
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.MANAGE} element={<ManageEventsPage />} />
        <Route path={ROUTES.NEW_EVENT} element={<EventFormPage />} />
        <Route path={ROUTES.EDIT_EVENT} element={<EventFormPage />} />
        <Route path={ROUTES.ATTENDEES} element={<AttendeesPage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
