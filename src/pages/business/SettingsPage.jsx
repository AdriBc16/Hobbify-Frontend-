import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Field from '../../components/ui/Field';
import { useAppData } from '../../hooks/useAppData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { paths } from '../../constants/routes';

export default function SettingsPage() {
  const { state, saveProfile, saveFullProfile } = useAppData();
  const { currentUser } = useAuth();
  const showToast = useToast();
  const [form, setForm] = useState(state.profile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(state.profile);
  }, [state.profile]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submitPresentation = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProfile({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
      });
      showToast('Presentación actualizada.');
    } catch (err) {
      showToast(err.message ?? 'No se pudo actualizar la presentación.');
    } finally {
      setSaving(false);
    }
  };

  const submitContact = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveFullProfile({
        nombreComercial: form.name.trim(),
        descripcion: form.description.trim() || null,
        correoPublico: form.correoPublico?.trim() || null,
        telefonoPublico: form.telefonoPublico?.trim() || null,
        sitioWeb: form.sitioWeb?.trim() || null,
        instagramUrl: form.instagramUrl?.trim() || null,
        facebookUrl: form.facebookUrl?.trim() || null,
        whatsapp: form.whatsapp?.trim() || null,
      });
      showToast('Datos de contacto guardados.');
    } catch (err) {
      showToast(err.message ?? 'No se pudieron guardar los datos de contacto.');
    } finally {
      setSaving(false);
    }
  };

  const publicId = state.profile.id ?? currentUser?.id;

  return (
    <div className="stack">
      <PageHeader
        title="Editar página"
        subtitle="Personaliza la página pública de tu organización."
        action={
          publicId ? (
            <Button variant="secondary" to={paths.organizer(publicId)}>Ver página ↗</Button>
          ) : null
        }
      />

      <form className="panel form-grid" onSubmit={submitPresentation}>
        <h3 className="field--full">Presentación</h3>
        <Field label="Nombre comercial" value={form.name} onChange={update('name')} required maxLength={140} />
        <Field label="Color de portada" type="color" value={form.color} onChange={update('color')} />
        <Field label="Descripción" as="textarea" full rows={4} value={form.description} onChange={update('description')} required maxLength={650} />
        <div className="field--full">
          <Button type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar presentación'}
          </Button>
        </div>
      </form>

      <form className="panel form-grid" onSubmit={submitContact}>
        <h3 className="field--full">Datos de contacto públicos</h3>
        <Field label="Correo público" type="email" value={form.correoPublico ?? ''} onChange={update('correoPublico')} maxLength={254} />
        <Field label="Teléfono público" value={form.telefonoPublico ?? ''} onChange={update('telefonoPublico')} maxLength={30} />
        <Field label="WhatsApp" value={form.whatsapp ?? ''} onChange={update('whatsapp')} maxLength={30} />
        <Field label="Sitio web" type="url" value={form.sitioWeb ?? ''} onChange={update('sitioWeb')} placeholder="https://..." maxLength={250} />
        <Field label="Instagram" type="url" value={form.instagramUrl ?? ''} onChange={update('instagramUrl')} placeholder="https://instagram.com/..." />
        <Field label="Facebook" type="url" value={form.facebookUrl ?? ''} onChange={update('facebookUrl')} placeholder="https://facebook.com/..." />
        <div className="field--full">
          <Button type="submit" variant="secondary" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar contacto'}
          </Button>
        </div>
      </form>
    </div>
  );
}
