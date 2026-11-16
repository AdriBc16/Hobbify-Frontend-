import Chip from '../ui/Chip';
import { CATEGORIES } from '../../constants/categories';
import './CategoryChips.css';

/** Lista de categorías. Con `showAll` agrega la opción "Todo" (valor vacío). */
export default function CategoryChips({ selected = '', onSelect, showAll = false }) {
  return (
    <div className="category-chips">
      {showAll && <Chip active={!selected} onClick={() => onSelect('')}>Todo</Chip>}
      {CATEGORIES.map(({ name, icon }) => (
        <Chip key={name} active={selected === name} onClick={() => onSelect(name)}>
          {icon}&nbsp; {name}
        </Chip>
      ))}
    </div>
  );
}
