import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { useState } from 'react';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';

export default function FavoriteButton({ eventId, className = '' }) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { state, toggleFavorite } = useAppData();
  const showToast = useToast();
  const [busy, setBusy] = useState(false);
  const saved = state.favorites.some((f) => f.id === Number(eventId));

  async function handleClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) {
      navigate(ROUTES.LOGIN, { state: { from: location.pathname + location.search } });
      return;
    }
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
