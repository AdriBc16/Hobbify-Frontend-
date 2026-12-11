import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../context/AuthContext';
import { publicaciones as publicacionesApi } from '../../api/publicaciones';
import { resenas as resenasApi } from '../../api/interacciones';
import { mapPublicacion } from '../../utils/mappers';
import { imageOf } from '../../data/images';
import { ROUTES, paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';
import { availableSpots, isPlace, organizerName } from '../../utils/eventSelectors';
import './EventDetailPage.css';

export default function EventDetailPage({ own = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const showToast = useToast();
  const { state, book, toggleFavorite } = useAppData();
  const { currentUser } = useAuth();

  const [event, setEvent] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const [puntuacion, setPuntuacion] = useState(5);
  const [comentario, setComentario] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all([
      own ? publicacionesApi.obtenerPropia(id) : publicacionesApi.obtener(id),
      resenasApi.porPublicacion(id).catch(() => []),
    ])
      .then(([pub, resList]) => {
        if (cancelled) return;
        setEvent(mapPublicacion(pub));
        setReviews(Array.isArray(resList) ? resList : []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? 'No se pudo cargar este plan.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, own]);

  if (loading) return <p className="sub">Cargando detalle del plan…</p>;
  if (error || !event) {
    return <EmptyState>{error || 'Este plan no existe o fue eliminado.'}</EmptyState>;
  }

  const spots = availableSpots(state, event);
  const saved = state.favorites.some((f) => f.id === event.id);
  const existingBooking = state.inscripciones.find(
    (i) => i.idPublicacion === event.id
  );
  const isOwnEvent = currentUser?.tipo === 'EMPRESA' && String(currentUser.id) === String(event.idEmpresa);
  const canEnroll =
    !isOwnEvent &&
    Boolean(currentUser) &&
    !state.userLoading &&
    !state.userError &&
    event.estado === 'publicada' &&
    event.price === 0 &&
    event.inscripcion === 'abierta' &&
    (spots === null || spots > 0) &&
    !existingBooking;

  async function handleBook() {
    if (!canEnroll || bookingLoading) return;
    setBookingLoading(true);
    try {
      await book(event.id);
      showToast('Inscripción registrada.');
      navigate(ROUTES.TICKETS);
    } catch (err) {
      showToast(err.message ?? 'No se pudo completar la inscripción.');
    } finally {
      setBookingLoading(false);
    }
  }

  function requireLogin() {
    navigate(ROUTES.LOGIN, { state: { from: location.pathname + location.search } });
  }

  async function handleFavorite() {
    if (!currentUser) { requireLogin(); return; }
    try {
      await toggleFavorite(event.id);
    } catch (err) {
      showToast(err.message ?? 'No se pudo actualizar favoritos.');
    }
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    if (!existingBooking) return;
    setReviewLoading(true);
    try {
      await resenasApi.crear({
        idInscripcion: existingBooking.idInscripcion,
        puntuacion: Number(puntuacion),
        comentario: comentario.trim() || undefined,
      });
      const updated = await resenasApi.porPublicacion(event.id);
      setReviews(Array.isArray(updated) ? updated : []);
      setComentario('');
      showToast('Reseña publicada.');
    } catch (err) {
      showToast(err.message ?? 'No se pudo publicar la reseña.');
    } finally {
      setReviewLoading(false);
    }
  }

  return (
    <>
      <Button variant="link" to={own ? ROUTES.MANAGE : ROUTES.DISCOVER}>{own ? '← Mis publicaciones' : '← Descubrir'}</Button>
      {own && event.estado !== 'publicada' && <p role="status">Vista privada: {event.estado}. Esta publicación no aparece en el catálogo público.</p>}

      <div className="section event-detail">
        <div>
          <img src={imageOf(event)} alt="" />
          <div className="section">
            <h2>Sobre {isPlace(event) ? 'este lugar' : 'el plan'}</h2>
            <p>{event.description}</p>
            {event.horario && <p className="meta"><strong>Horario:</strong> {event.horario}</p>}
            {event.direccion && <p className="meta"><strong>Dirección:</strong> {event.direccion}</p>}
            {event.modalidad && <p className="meta"><strong>Modalidad:</strong> {event.modalidad}</p>}
            {event.enlaceEnLinea && (
              <p className="meta">
                <strong>Enlace:</strong>{' '}
                <a href={event.enlaceEnLinea} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                  {event.enlaceEnLinea}
                </a>
              </p>
            )}
            {event.nivel && <p className="meta"><strong>Nivel:</strong> {event.nivel}</p>}
            {event.ponente && <p className="meta"><strong>Ponente:</strong> {event.ponente}</p>}
          </div>

          {/* Reseñas */}
          <div className="section">
            <h2>Reseñas ({reviews.length})</h2>
            <div className="stack" style={{ marginTop: 12 }}>
              {reviews.length ? (
                reviews.map((r) => (
                  <div key={r.idInscripcion} className="panel">
                    <div className="list-item">
                      <strong>{r.nombreUsuario}</strong>
                      <Badge>{'★'.repeat(r.puntuacion)}</Badge>
                    </div>
                    {r.comentario && <p style={{ margin: '8px 0 4px' }}>{r.comentario}</p>}
                    <p className="meta">{formatDate(r.creadaEn)}</p>
                  </div>
                ))
              ) : (
                <p className="sub">Aún no hay reseñas para este plan.</p>
              )}

              {existingBooking?.estado === 'confirmada' && (
                <form className="panel stack" onSubmit={handleReviewSubmit}>
                  <h3>Deja tu reseña</h3>
                  <div className="actions" style={{ alignItems: 'center' }}>
                    <label>
                      Puntuación:{' '}
                      <select value={puntuacion} onChange={(e) => setPuntuacion(e.target.value)}>
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} ★</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Cuéntanos tu experiencia…"
                    value={comentario}
                    onChange={(e) => setComentario(e.target.value)}
                    style={{ padding: 10, borderRadius: 10, border: '1px solid var(--line)' }}
                  />
                  <div>
                    <Button type="submit" disabled={reviewLoading}>
                      {reviewLoading ? 'Enviando…' : 'Publicar reseña'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="panel stack">
          <div>
            <div className="actions" aria-label="Tipo y etiquetas">
              <Badge>{event.type}</Badge>
              {(event.categorias ?? []).map((category) => <Badge key={category.id}>{category.nombre}</Badge>)}
            </div>
            <h1>{event.title}</h1>
            <p className="meta">⌖ {event.place}</p>
            {isPlace(event) ? (
              <p className="meta">Horario: {event.horario || 'No especificado'}</p>
            ) : <>
              <p className="meta">Inicio: {formatDate(event.inicioEn)}</p>
              {event.finEn && <p className="meta">Fin: {formatDate(event.finEn)}</p>}
            </>}
          </div>
          <div>
            <p className="sub">Organiza</p>
            <Button variant="link" to={paths.organizer(event.idEmpresa)}>
              {organizerName(state, event)} ↗
            </Button>
          </div>
          <div>
            <h2>{formatPrice(event)}</h2>
            {event.inscripcion !== 'no_aplica' && spots !== null && (
              <p className="sub">{spots} cupos disponibles</p>
            )}
          </div>
          <p className="sub">{({ abierta: 'Inscripciones abiertas', cerrada: 'Inscripciones cerradas', no_aplica: 'No admite inscripciones' })[event.inscripcion]}</p>
          {state.userError && currentUser && <p role="alert">{state.userError} <Button variant="link" onClick={() => window.location.reload()}>Reintentar</Button></p>}
          <div className="actions">
            {existingBooking ? (
              <Button to={ROUTES.TICKETS}>Inscripción: {existingBooking.estado} →</Button>
            ) : event.inscripcion !== 'no_aplica' && (
              !currentUser && event.inscripcion === 'abierta' && event.estado === 'publicada' && event.price === 0 && (spots === null || spots > 0) ? (
                <Button onClick={requireLogin}>Inicia sesión para inscribirte</Button>
              ) : <Button disabled={!canEnroll || bookingLoading} onClick={handleBook}>
                {bookingLoading ? 'Inscribiendo…'
                  : state.userLoading ? 'Consultando inscripción…'
                  : isOwnEvent ? 'Es tu publicación'
                  : event.estado !== 'publicada' ? 'Publicación sin publicar'
                  : event.inscripcion !== 'abierta' ? 'Inscripciones cerradas'
                  : spots !== null && spots <= 0 ? 'Sin cupos'
                  : event.price > 0 ? 'Pago no disponible'
                  : 'Inscribirme gratis'}
              </Button>
            )}
            {!own && <Button variant="secondary" onClick={handleFavorite}>{saved ? '♥ Guardado' : '♡ Guardar'}</Button>}
          </div>
          {isOwnEvent && <p className="sub">No puedes inscribirte en tu propia publicación.</p>}
          {event.price > 0 && event.inscripcion !== 'no_aplica' && <p className="sub">Los pagos en línea todavía no están habilitados.</p>}

        </div>
      </div>
    </>
  );
}
