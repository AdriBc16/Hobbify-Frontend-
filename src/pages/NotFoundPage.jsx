import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

export default function NotFoundPage() {
  return (
    <EmptyState>
      No encontramos esta página. <Button variant="link" to={ROUTES.HOME}>Volver al inicio</Button>
    </EmptyState>
  );
}
