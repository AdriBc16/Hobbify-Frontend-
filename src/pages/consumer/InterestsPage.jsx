import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Chip from '../../components/ui/Chip';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { ROUTES } from '../../constants/routes';
import './InterestsPage.css';

export default function InterestsPage() {
  const { state, toggleInterest } = useAppData();
  const showToast = useToast();
  const [savingId, setSavingId] = useState(null);

  const selectedIds = state.interests.map((c) => c.id);

  async function handleToggle(catId) {
    if (savingId !== null) return;
    setSavingId(catId);
    try {
      await toggleInterest(catId);
    } catch (err) {
      showToast(err.message ?? 'No se pudieron guardar tus intereses.');
    } finally {
      setSavingId(null);
    }
  }

  return (
    <>
      <PageHeader title="Mis intereses" subtitle="Elige los temas que quieres ver en tus recomendaciones." />
      {state.loading ? (
        <p className="sub">Cargando categorías…</p>
      ) : state.categories.length ? (
        <div className="interest-grid">
          {state.categories.map((cat) => (
            <Chip
              key={cat.id}
              active={selectedIds.includes(cat.id)}
              disabled={savingId === cat.id}
              onClick={() => handleToggle(cat.id)}
            >
              {cat.nombre}
            </Chip>
          ))}
        </div>
      ) : (
        <EmptyState>No hay categorías disponibles por el momento.</EmptyState>
      )}
      <Button to={ROUTES.HOME}>Ver mis recomendaciones →</Button>
    </>
  );
}
