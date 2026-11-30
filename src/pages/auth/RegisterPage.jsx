import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import hobbifyLogo from '../../assets/images/hobbify-logo.png';
import './Auth.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    contrasena: '',
    confirmar: '',
    tipo: 'USUARIO',
    nombreComercial: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.contrasena.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (form.contrasena !== form.confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (form.tipo === 'EMPRESA' && !form.nombreComercial.trim()) {
      setError('Ingresa el nombre comercial de tu empresa.');
      return;
    }

    setLoading(true);
    const result = await register({
      nombre: form.nombre.trim(),
      apellido: form.apellido.trim() || null,
      correo: form.correo.trim(),
      contrasena: form.contrasena,
      tipo: form.tipo,
      nombreComercial: form.tipo === 'EMPRESA' ? form.nombreComercial.trim() : null,
    });
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    const dest = result.user.tipo === 'EMPRESA' ? ROUTES.DASHBOARD : ROUTES.HOME;
    navigate(dest, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to={ROUTES.HOME} className="auth-brand">
          <img src={hobbifyLogo} alt="Hobbify" />
          <span className="auth-brand__name">Hobbify</span>
        </Link>

        <h1 className="auth-title">Crea tu cuenta</h1>
        <p className="auth-subtitle">Es gratis y solo toma un minuto</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}

          <div>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>¿Cómo vas a usar Hobbify?</div>
            <div className="auth-role-group">
              <button
                type="button"
                className={`auth-role-btn ${form.tipo === 'USUARIO' ? 'active' : ''}`}
                onClick={() => setForm((f) => ({ ...f, tipo: 'USUARIO' }))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                Explorar planes
              </button>
              <button
                type="button"
                className={`auth-role-btn ${form.tipo === 'EMPRESA' ? 'active' : ''}`}
                onClick={() => setForm((f) => ({ ...f, tipo: 'EMPRESA' }))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  <line x1="12" y1="12" x2="12" y2="16" />
                  <line x1="10" y1="14" x2="14" y2="14" />
                </svg>
                Publicar eventos
              </button>
            </div>
          </div>

          <label className="field">
            Nombre
            <input
              type="text"
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={set('nombre')}
              required
              maxLength={120}
              autoFocus
            />
          </label>

          <label className="field">
            Apellido (opcional)
            <input
              type="text"
              placeholder="Tu apellido"
              value={form.apellido}
              onChange={set('apellido')}
              maxLength={120}
            />
          </label>

          {form.tipo === 'EMPRESA' && (
            <label className="field">
              Nombre comercial
              <input
                type="text"
                placeholder="Ej: Casa Taller"
                value={form.nombreComercial}
                onChange={set('nombreComercial')}
                required
                maxLength={140}
              />
            </label>
          )}

          <label className="field">
            Correo electrónico
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={form.correo}
              onChange={set('correo')}
              required
              maxLength={254}
            />
          </label>

          <label className="field">
            Contraseña
            <input
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={form.contrasena}
              onChange={set('contrasena')}
              required
              minLength={8}
              maxLength={72}
            />
          </label>

          <label className="field">
            Confirmar contraseña
            <input
              type="password"
              placeholder="Repite tu contraseña"
              value={form.confirmar}
              onChange={set('confirmar')}
              required
            />
          </label>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-footer">
          ¿Ya tienes cuenta?
          <Link to={ROUTES.LOGIN}>Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
