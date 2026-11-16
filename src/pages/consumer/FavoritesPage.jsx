import PageHeader from '../../components/ui/PageHeader';
import EventGrid from '../../components/events/EventGrid';
import { useAppData } from '../../hooks/useAppData';

export default function FavoritesPage() {
  const { state } = useAppData();
  const favorites = state.events.filter((event) => state.favorites.includes(event.id));

  return (
    <>
      <PageHeader title="Favoritos" subtitle="Tus planes guardados para volver a encontrarlos." />
      <EventGrid events={favorites} emptyMessage="Guarda un plan con el corazón y aparecerá aquí." />
    </>
  );
}
