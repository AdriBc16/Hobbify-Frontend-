import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Field from '../../components/ui/Field';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { paths } from '../../constants/routes';
import { OWN_ORGANIZER } from '../../constants/demo';

export default function SettingsPage() {
  const { state, saveProfile } = useAppData();
  const showToast = useToast();
  const [form, setForm] = useState(state.profile);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    saveProfile({ ...form, name: form.name.trim(), description: form.description.trim() });
    showToast('Página actualizada.');
  };

  return (
    <>
      <PageHeader
        title="Editar página"
        subtitle="Personaliza la página pública de tu organización."
        action={<Button variant="secondary" to={paths.organizer(OWN_ORGANIZER)}>Ver página ↗</Button>}
      />
      <form className="panel form-grid" onSubmit={submit}>
        <Field label="Nombre" value={form.name} onChange={update('name')} required maxLength={80} />
        <Field label="Color de portada" type="color" value={form.color} onChange={update('color')} />
        <Field label="Descripción" as="textarea" full rows={4} value={form.description} onChange={update('description')} required maxLength={650} />
        <div className="field--full">
          <Button type="submit">Guardar perfil</Button>
        </div>
      </form>
    </>
  );
}
