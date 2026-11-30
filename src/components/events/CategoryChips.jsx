import Chip from '../ui/Chip';
import { useAppData } from '../../hooks/useAppData';
import './CategoryChips.css';

/** Lista de categorías reales desde GET /categorias. Con `showAll` agrega "Todo" (valor vacío). */
export default function CategoryChips({ selected = '', onSelect, showAll = false }) {
  const { state } = useAppData();

  return (
    <div className="category-chips">
      {showAll && <Chip active={!selected} onClick={() => onSelect('')}>Todo</Chip>}
      {state.categories.map((cat) => (
        <Chip
          key={cat.id}
          active={String(selected) === String(cat.id)}
          onClick={() => onSelect(String(cat.id))}
        >
          {cat.nombre}
        </Chip>
      ))}
    </div>
  );
}
