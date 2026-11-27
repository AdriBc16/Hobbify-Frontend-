import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { SEED_USERS } from '../../data/seeders';
import hobbifyLogo from '../../assets/images/hobbify-logo.png';
import './Auth.css';

const DEMO_ACCOUNTS = SEED_USERS.map(({ name, email, password, role }) => ({
  name,
  email,
  password,
  role,
}));

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || ROUTES.HOME;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(email.trim(), password);
    setLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    // Redirigir según rol
    const dest = result.user.role === 'business' ? ROUTES.DASHBOARD : from;
    navigate(dest, { replace: true });
  }

  function fillDemo(acc) {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Brand */}
        <Link to={ROUTES.HOME} className="auth-brand">
          <img src={hobbifyLogo} alt="Hobbify" />
          <span className="auth-brand__name">Hobbify</span>
        </Link>

        <h1 className="auth-title">¡Bienvenido de vuelta!</h1>
        <p className="auth-subtitle">Ingresa tu cuenta para continuar</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}

          <label className="field">
            Correo electrónico
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </label>

          <label className="field">
            Contraseña
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Ingresando…' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="auth-footer">
          ¿No tienes cuenta?
          <Link to={ROUTES.REGISTER}>Regístrate gratis</Link>
        </p>

        {/* Seeders hint */}
        <div className="auth-hint">
          <strong>🧪 Cuentas de prueba (clic para usar)</strong>
          <table>
            <tbody>
              {DEMO_ACCOUNTS.map((acc) => (
                <tr key={acc.email}>
                  <td>{acc.name}</td>
                  <td>
                    <span
                      className="hint-fill"
                      onClick={() => fillDemo(acc)}
                      title={`Contraseña: ${acc.password}`}
                    >
                      {acc.email}
                    </span>
                  </td>
                  <td style={{ color: acc.role === 'business' ? 'var(--purple-text)' : 'var(--muted)', fontWeight: 600 }}>
                    {acc.role === 'business' ? '🏢 Empresa' : '👤 Usuario'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
