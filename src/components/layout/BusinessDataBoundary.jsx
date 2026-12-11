import { useAppData } from '../../hooks/useAppData';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';

export default function BusinessDataBoundary({ children }) {
  const { state, retryPrivateData } = useAppData();
  if (state.businessLoading) return <p role="status">Cargando datos de empresa…</p>;
  if (state.businessError) return <EmptyState><span role="alert">{state.businessError}</span> <Button onClick={retryPrivateData}>Reintentar</Button></EmptyState>;
  return children;
}
