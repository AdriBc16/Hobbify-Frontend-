import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import EventGrid from '../../components/events/EventGrid';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { paths } from '../../constants/routes';
import { formatDate } from '../../utils/format';

export default function FollowingPage() {
  const { state, toggleFollow, markNotificationRead } = useAppData();
  const showToast = useToast();
  const followedIds = state.follows.map((f) => f.idEmpresa);
  const followedEvents = state.events.filter((event) => followedIds.includes(event.idEmpresa));

  async function handleUnfollow(idEmpresa) {
    try {
      await toggleFollow(idEmpresa);
      showToast('Dejaste de seguir a este organizador.');
    } catch (err) {
      showToast(err.message ?? 'No se pudo actualizar.');
    }
  }

  async function handleRead(id) {
    try {
      await markNotificationRead(id);
    } catch (err) {
      showToast(err.message ?? 'No se pudo marcar la notificación.');
    }
  }

  return (
    <>
      <PageHeader title="Siguiendo y novedades" subtitle="Organizadores que sigues y notificaciones recientes." />

      {state.notificaciones.length > 0 && (
        <section className="section" style={{ marginTop: 0, marginBottom: 24 }}>
          <h2 style={{ marginBottom: 12 }}>Notificaciones</h2>
          <div className="stack">
            {state.notificaciones.map((n) => (
              <div key={n.id} className="panel list-item">
                <div>
                  <div className="actions" style={{ alignItems: 'center', marginBottom: 4 }}>
                    <strong>{n.titulo}</strong>
                    {!n.leida && <Badge>Nueva</Badge>}
                  </div>
                  <p className="sub" style={{ margin: 0 }}>{n.mensaje}</p>
                  <p className="meta">{formatDate(n.creadaEn)}</p>
                </div>
                <div className="actions">
                  {n.idPublicacion && (
                    <Button variant="secondary" to={paths.event(n.idPublicacion)}>Ver plan</Button>
                  )}
                  {!n.leida && (
                    <Button variant="link" onClick={() => handleRead(n.id)}>Marcar leída</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!state.follows.length ? (
        <EmptyState>Abre un plan y sigue a su organizador para ver sus publicaciones aquí.</EmptyState>
      ) : (
        <>
          <div className="stack">
            {state.follows.map((empresa) => (
              <div key={empresa.idEmpresa} className="panel list-item">
                <div>
                  <strong>{empresa.nombreComercial}</strong>
                  {empresa.descripcion && <p className="meta">{empresa.descripcion}</p>}
                </div>
                <div className="actions">
                  <Button variant="secondary" to={paths.organizer(empresa.idEmpresa)}>Ver página</Button>
                  <Button variant="link" onClick={() => handleUnfollow(empresa.idEmpresa)}>Dejar de seguir</Button>
                </div>
              </div>
            ))}
          </div>
          {followedEvents.length > 0 && (
            <section className="section">
              <h2 style={{ marginBottom: 12 }}>Próximos planes</h2>
              <EventGrid events={followedEvents} />
            </section>
          )}
        </>
      )}
    </>
  );
}
