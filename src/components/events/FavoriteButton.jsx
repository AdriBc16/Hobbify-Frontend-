import { useAppData } from '../../hooks/useAppData';

export default function FavoriteButton({ eventId, className = '' }) {
  const { state, toggleFavorite } = useAppData();
  const saved = state.favorites.includes(eventId);

  return (
    <button
      type="button"
      className={`${className} ${saved ? 'is-saved' : ''}`.trim()}
      aria-label={saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      onClick={() => toggleFavorite(eventId)}
    >
      {saved ? '♥' : '♡'}
    </button>
  );
}
