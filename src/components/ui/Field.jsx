import './Field.css';

/** Campo de formulario con etiqueta. as: 'input' | 'select' | 'textarea' */
export default function Field({ label, as: Control = 'input', full = false, children, ...props }) {
  return (
    <label className={`field ${full ? 'field--full' : ''}`.trim()}>
      {label}
      <Control {...props}>{children}</Control>
    </label>
  );
}
