import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import ProfileHero from '../../components/organizer/ProfileHero';
import EventGrid from '../../components/events/EventGrid';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { empresas as empresasApi } from '../../api/empresas';
import { mapPublicacion } from '../../utils/mappers';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';

const DEFAULT_COLOR = '#522bb8';

export default function OrganizerPage() {
  const { name: id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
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

  if (loading) return <p className="sub">Cargando perfil del organizador…</p>;
  if (error || !publicData) {
    return <EmptyState>{error || 'Organizador no encontrado.'}</EmptyState>;
  }

  const { perfil, publicaciones } = publicData;
  const following = state.follows.some((f) => f.idEmpresa === Number(perfil.id));

  const mappedEvents = (publicaciones ?? []).map(mapPublicacion);

  async function handleFollow() {
    if (!currentUser) {
      navigate(ROUTES.LOGIN, { state: { from: location.pathname } });
      return;
    }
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

      {(perfil.correoPublico || perfil.telefonoPublico || perfil.sitioWeb || perfil.whatsapp || perfil.instagramUrl || perfil.facebookUrl) && (
        <div className="panel actions" style={{ marginBottom: 20 }}>
          {perfil.correoPublico && <span className="meta">✉ {perfil.correoPublico}</span>}
          {perfil.telefonoPublico && <span className="meta">☎ {perfil.telefonoPublico}</span>}
          {perfil.whatsapp && <span className="meta">WhatsApp: {perfil.whatsapp}</span>}
          {perfil.instagramUrl && <a href={perfil.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>}
          {perfil.facebookUrl && <a href={perfil.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>}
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
