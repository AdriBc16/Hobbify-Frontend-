import { useState } from 'react';
import Button from '../ui/Button';
import Field from '../ui/Field';
import { CATEGORIES, PUBLISHABLE_TYPES } from '../../constants/categories';

const EMPTY_EVENT = {
  title: '',
  category: CATEGORIES[0].name,
  type: PUBLISHABLE_TYPES[0],
  date: '',
  place: '',
  capacity: 30,
  price: 0,
  description: '',
};

/** Formulario para publicar o editar un evento. minCapacity evita bajar de los inscritos actuales. */
export default function EventForm({ initialEvent, minCapacity = 1, onSubmit }) {
  const isEditing = Boolean(initialEvent);
  const [form, setForm] = useState(() => ({ ...EMPTY_EVENT, ...initialEvent }));
  const [isPaid, setIsPaid] = useState(Boolean(initialEvent?.price));

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      id: initialEvent?.id,
      title: form.title.trim(),
      category: form.category,
      type: form.type,
      date: form.date,
      place: form.place.trim(),
      capacity: Number(form.capacity),
      price: isPaid ? Number(form.price) : 0,
      description: form.description.trim(),
    });
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <Field label="Nombre del evento" full value={form.title} onChange={update('title')} required maxLength={85} />

      <Field label="Categoría" as="select" value={form.category} onChange={update('category')}>
        {CATEGORIES.map(({ name }) => <option key={name}>{name}</option>)}
      </Field>
      <Field label="Formato" as="select" value={form.type} onChange={update('type')}>
        {PUBLISHABLE_TYPES.map((type) => <option key={type}>{type}</option>)}
      </Field>

      <Field label="Fecha" type="date" value={form.date} onChange={update('date')} required />
      <Field label="Lugar" value={form.place} onChange={update('place')} required maxLength={85} />

      <Field label="Cupos" type="number" min={minCapacity} max={100000} value={form.capacity} onChange={update('capacity')} required />
      <Field label="Tipo de entrada" as="select" value={isPaid ? 'paid' : 'free'} onChange={(e) => setIsPaid(e.target.value === 'paid')}>
        <option value="free">Gratis</option>
        <option value="paid">De pago</option>
      </Field>

      <Field label="Precio en Bs" type="number" min={1} step="0.01" required={isPaid} disabled={!isPaid}
        value={isPaid ? form.price || '' : ''} onChange={update('price')} />
      <Field label="Descripción" as="textarea" full rows={4} value={form.description} onChange={update('description')} required maxLength={1200} />

      <div className="actions field--full">
        <Button type="submit">{isEditing ? 'Guardar cambios' : 'Publicar en el prototipo'}</Button>
      </div>
    </form>
  );
}
