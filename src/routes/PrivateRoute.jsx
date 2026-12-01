import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

/**
 * Protege rutas que requieren autenticación.
 * Si el usuario no está logueado, redirige al login guardando la ruta original.
 */
export default function PrivateRoute({ children, role }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!currentUser) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location.pathname + location.search }} replace />;
  }

  // Si la ruta requiere un tipo específico ('EMPRESA' | 'USUARIO') y el usuario no lo tiene, redirige al home
  if (role && currentUser.tipo !== role) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
}
