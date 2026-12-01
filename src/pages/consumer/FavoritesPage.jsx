import PageHeader from '../../components/ui/PageHeader';
import EventGrid from '../../components/events/EventGrid';
import { useAppData } from '../../hooks/useAppData';

export default function FavoritesPage() {
  const { state } = useAppData();

  return (
    <>
      <PageHeader title="Favoritos" subtitle="Tus planes guardados para volver a encontrarlos." />
      <EventGrid
        events={state.favorites}
        emptyMessage="Guarda un plan con el corazón y aparecerá aquí."
      />
    </>
  );
}
