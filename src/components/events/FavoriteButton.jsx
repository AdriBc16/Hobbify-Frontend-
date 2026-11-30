import { useState } from 'react';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';

export default function FavoriteButton({ eventId, className = '' }) {
  const { state, toggleFavorite } = useAppData();
  const showToast = useToast();
  const [busy, setBusy] = useState(false);
  const saved = state.favorites.some((f) => f.id === Number(eventId));

  async function handleClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      await toggleFavorite(eventId);
    } catch (err) {
      showToast(err.message ?? 'No se pudo actualizar favoritos.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      disabled={busy}
      className={`${className} ${saved ? 'is-saved' : ''}`.trim()}
      aria-label={saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      onClick={handleClick}
    >
      {saved ? '♥' : '♡'}
    </button>
  );
}
