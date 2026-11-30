import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import hobbifyLogo from '../../assets/images/hobbify-logo.png';
import './Auth.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || ROUTES.HOME;

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(correo.trim(), contrasena);
    setLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    // tipo: 'EMPRESA' → panel de empresa, 'USUARIO' → home o ruta previa
    const dest = result.user.tipo === 'EMPRESA' ? ROUTES.DASHBOARD : from;
    navigate(dest, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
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
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              autoFocus
            />
          </label>

          <label className="field">
            Contraseña
            <input
              type="password"
              placeholder="••••••••"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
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
      </div>
    </div>
  );
}
