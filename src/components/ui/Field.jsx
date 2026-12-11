import { useId } from 'react';
import './Field.css';

/** Cada control tiene una etiqueta explícita, sin incorporar el texto de sus opciones. */
export default function Field({ label, as: Control = 'input', full = false, children, ...props }) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  return (
    <label htmlFor={id} className={`field ${full ? 'field--full' : ''}`.trim()}>
      <span id={`${id}-label`}>{label}</span>
      <Control {...props} id={id} aria-labelledby={`${id}-label`}>{children}</Control>
    </label>
  );
}
