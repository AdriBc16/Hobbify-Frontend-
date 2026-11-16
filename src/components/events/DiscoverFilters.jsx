import Button from '../ui/Button';
import { EVENT_TYPES } from '../../constants/categories';
import './DiscoverFilters.css';

export default function DiscoverFilters({ type, price, query, resultCount, onChange }) {
  return (
    <div className="discover-filters">
      <select aria-label="Tipo de plan" value={type} onChange={(e) => onChange({ type: e.target.value })}>
        <option value="">Todos los formatos</option>
        {EVENT_TYPES.map((option) => <option key={option}>{option}</option>)}
      </select>

      <select aria-label="Precio" value={price} onChange={(e) => onChange({ price: e.target.value })}>
        <option value="">Cualquier precio</option>
        <option value="free">Gratis</option>
        <option value="paid">De pago</option>
      </select>

      <span className="meta">
        {resultCount} planes {query && `para “${query}”`}
      </span>
      {query && <Button variant="link" onClick={() => onChange({ q: '' })}>Limpiar búsqueda</Button>}
    </div>
  );
}
