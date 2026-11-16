import { useState } from 'react';
import Button from '../ui/Button';
import Field from '../ui/Field';
import { formatPrice } from '../../utils/format';

export default function BookingForm({ event, onConfirm, onCancel }) {
  const [form, setForm] = useState({ name: '', email: '' });
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onConfirm({ name: form.name.trim(), email: form.email.trim().toLowerCase() });
  };

  return (
    <form className="stack" onSubmit={submit}>
      <h2>{event.price ? 'Reserva de demostración' : 'Inscripción de demostración'}</h2>
      <p className="sub">
        {event.title} · {formatPrice(event)}
        {event.price > 0 && ' · Sin cobro real'}
      </p>
      <Field label="Nombre" value={form.name} onChange={update('name')} placeholder="Nombre de prueba" required maxLength={100} />
      <Field label="Correo" type="email" value={form.email} onChange={update('email')} placeholder="prueba@example.com" required />
      <div className="actions">
        <Button type="submit">Confirmar</Button>
        <Button variant="secondary" onClick={onCancel}>Cancelar</Button>
      </div>
    </form>
  );
}
