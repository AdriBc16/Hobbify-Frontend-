import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProfileHero from '../../components/organizer/ProfileHero';
import EventGrid from '../../components/events/EventGrid';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { empresas as empresasApi } from '../../api/empresas';

const DEFAULT_COLOR = '#522bb8';

export default function OrganizerPage() {
  const { name: id } = useParams();
  const { state, toggleFollow } = useAppData();
  const showToast = useToast();

  const [publicData, setPublicData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [followBusy, setFollowBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    empresasApi
      .publico(id)
      .then((data) => {
        if (!cancelled) setPublicData(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? 'Organizador no encontrado.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading || state.loading) return <p className="sub">Cargando perfil del organizador…</p>;
  if (error || state.error || !publicData) {
    return <EmptyState>{error || state.error || 'Organizador no encontrado.'}</EmptyState>;
  }

  const { perfil, publicaciones } = publicData;
  const following = state.follows.some((f) => f.idEmpresa === Number(perfil.id));

  // El perfil devuelve resúmenes (sin precio, fecha del evento ni ubicación).
  // Las tarjetas necesitan los detalles reales que ya carga el catálogo público.
  const eventosPorId = new Map(state.events.map((event) => [event.id, event]));
  const mappedEvents = Array.isArray(publicaciones)
    ? publicaciones.map((publication) => eventosPorId.get(publication.id)).filter(Boolean)
    : [];

  async function handleFollow() {
    setFollowBusy(true);
    try {
      await toggleFollow(perfil.id);
    } catch (err) {
      showToast(err.message ?? 'No se pudo actualizar seguimiento.');
    } finally {
      setFollowBusy(false);
    }
  }

  return (
    <>
      <ProfileHero
        name={perfil.nombreComercial}
        description={perfil.descripcion || 'Descubre los próximos planes de este organizador.'}
        color={perfil.colorPrincipal || DEFAULT_COLOR}
        action={
          <Button variant="yellow" disabled={followBusy} onClick={handleFollow}>
            {following ? '✓ Siguiendo' : '+ Seguir'}
          </Button>
        }
      />

      {(perfil.correoPublico || perfil.telefonoPublico || perfil.sitioWeb || perfil.whatsapp) && (
        <div className="panel actions" style={{ marginBottom: 20 }}>
          {perfil.correoPublico && <span className="meta">✉ {perfil.correoPublico}</span>}
          {perfil.telefonoPublico && <span className="meta">☎ {perfil.telefonoPublico}</span>}
          {perfil.whatsapp && <span className="meta">WhatsApp: {perfil.whatsapp}</span>}
          {perfil.sitioWeb && (
            <a href={perfil.sitioWeb} target="_blank" rel="noreferrer" className="meta" style={{ textDecoration: 'underline' }}>
              🌐 Sitio web
            </a>
          )}
        </div>
      )}

      <h2>Planes publicados</h2>
      <div className="section">
        <EventGrid events={mappedEvents} emptyMessage="Este organizador aún no tiene planes publicados." />
      </div>
    </>
  );
}
