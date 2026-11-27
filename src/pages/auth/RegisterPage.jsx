import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import hobbifyLogo from '../../assets/images/hobbify-logo.png';
import './Auth.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'consumer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    const result = register({ name: form.name.trim(), email: form.email.trim(), password: form.password, role: form.role });
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }
    const dest = result.user.role === 'business' ? ROUTES.DASHBOARD : ROUTES.HOME;
    navigate(dest, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Brand */}
        <Link to={ROUTES.HOME} className="auth-brand">
          <img src={hobbifyLogo} alt="Hobbify" />
          <span className="auth-brand__name">Hobbify</span>
        </Link>

        <h1 className="auth-title">Crea tu cuenta</h1>
        <p className="auth-subtitle">Es gratis y solo toma un minuto</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}

          {/* Tipo de cuenta */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>¿Cómo vas a usar Hobbify?</div>
            <div className="auth-role-group">
              <button
                type="button"
                className={`auth-role-btn ${form.role === 'consumer' ? 'active' : ''}`}
                onClick={() => setForm((f) => ({ ...f, role: 'consumer' }))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                Explorar planes
              </button>
              <button
                type="button"
                className={`auth-role-btn ${form.role === 'business' ? 'active' : ''}`}
                onClick={() => setForm((f) => ({ ...f, role: 'business' }))}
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
            Nombre completo
            <input
              type="text"
              placeholder="Tu nombre"
              value={form.name}
              onChange={set('name')}
              required
              autoFocus
            />
          </label>

          <label className="field">
            Correo electrónico
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={form.email}
              onChange={set('email')}
              required
            />
          </label>

          <label className="field">
            Contraseña
            <input
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={form.password}
              onChange={set('password')}
              required
              minLength={6}
            />
          </label>

          <label className="field">
            Confirmar contraseña
            <input
              type="password"
              placeholder="Repite tu contraseña"
              value={form.confirm}
              onChange={set('confirm')}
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
