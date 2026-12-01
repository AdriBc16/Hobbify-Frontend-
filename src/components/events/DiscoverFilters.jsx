import Button from '../ui/Button';
import { EVENT_TYPES } from '../../constants/categories';
import './DiscoverFilters.css';

export default function DiscoverFilters({
  type,
  price,
  ciudad,
  query,
  resultCount,
  hasActiveFilters,
  onChange,
  onClear,
}) {
  return (
    <div className="discover-filters">
      <select aria-label="Tipo de plan" value={type} onChange={(e) => onChange({ type: e.target.value })}>
        <option value="">Todos los formatos</option>
        {EVENT_TYPES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select aria-label="Precio" value={price} onChange={(e) => onChange({ price: e.target.value })}>
        <option value="">Cualquier precio</option>
        <option value="gratis">Gratis</option>
        <option value="pago">De pago</option>
      </select>

      <input
        type="text"
        aria-label="Ciudad"
        placeholder="Ciudad (todas)"
        value={ciudad}
        onChange={(e) => onChange({ ciudad: e.target.value })}
        style={{
          padding: '8px 12px',
          border: '1px solid var(--line)',
          borderRadius: '10px',
          background: 'white',
          fontSize: '13px',
          minWidth: '140px',
        }}
      />

      <span className="meta">
        {resultCount == null ? 'Consultando planes…' : `${resultCount} planes`} {query && `para “${query}”`}
      </span>
      {hasActiveFilters && (
        <Button variant="link" onClick={onClear}>
          Limpiar filtros
        </Button>
      )}
    </div>
  );
}
