import './Chip.css';

export default function Chip({ active = false, className = '', children, ...props }) {
  return (
    <button type="button" className={`chip ${active ? 'chip--active' : ''} ${className}`.trim()} aria-pressed={active} {...props}>
      {children}
    </button>
  );
}
