import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import EventForm from '../../components/events/EventForm';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { ROUTES } from '../../constants/routes';
import { ownEvents } from '../../utils/eventSelectors';

export default function EventFormPage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const { state, createEvent } = useAppData();
  const [saving, setSaving] = useState(false);

  const ownLugares = ownEvents(state).filter((e) => e.rawType === 'lugar');

  async function submit(payload) {
    setSaving(true);
    try {
      await createEvent(payload);
      showToast('Publicación creada.');
      navigate(ROUTES.MANAGE);
    } catch (err) {
      showToast(err.message ?? 'No se pudo crear la publicación.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Publicar plan"
        subtitle="Configura la información que verán los asistentes."
      />
      <EventForm
        categories={state.categories}
        ownLugares={ownLugares}
        saving={saving}
        onSubmit={submit}
      />
    </>
  );
}
