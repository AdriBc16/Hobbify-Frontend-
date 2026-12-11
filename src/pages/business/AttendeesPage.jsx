import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { inscritosEmpresa } from '../../api/inscritosEmpresa';
import { publicaciones } from '../../api/publicaciones';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { downloadBlob } from '../../utils/download';

const ESTADOS = {
  confirmada: 'Confirmada',
  pendiente_pago: 'Pendiente de pago',
  cancelada: 'Cancelada',
};

const fechaInscripcion = (fecha) => new Intl.DateTimeFormat('es-BO', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/La_Paz',
}).format(new Date(fecha));

export default function AttendeesPage() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const showToast = useToast();
  const [result, setResult] = useState({ id: null, loading: true });
  const [attempt, setAttempt] = useState(0);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setResult({ id, loading: true });
    Promise.all([inscritosEmpresa.listar(id), publicaciones.obtenerPropia(id)])
      .then(([inscritos, event]) => {
        if (!Array.isArray(inscritos)) throw new Error('No se pudo interpretar la lista de inscritos.');
        if (!cancelled) setResult({ id, loading: false, inscritos, event });
      })
      .catch((err) => {
        if (!cancelled) setResult({ id, loading: false, error: err.message ?? 'No se pudieron cargar los inscritos.' });
      });
    return () => { cancelled = true; };
  }, [id, currentUser?.id, attempt]);

  const exportar = async () => {
    setExporting(true);
    try {
      const blob = await inscritosEmpresa.exportar(id);
      downloadBlob(blob, `inscritos-publicacion-${id}.xlsx`);
    } catch (err) {
      showToast(err.message ?? 'No se pudo descargar el Excel.');
    } finally {
      setExporting(false);
    }
  };

  const loading = result.id !== id || result.loading;
  const inscritos = result.inscritos ?? [];
  const confirmadas = inscritos.filter((item) => item.estado === 'confirmada').length;

  return (
    <>
      <Button variant="link" to={ROUTES.MANAGE}>← Mis publicaciones</Button>
      <PageHeader
        title="Inscritos a tu plan"
        subtitle={loading ? 'Cargando inscritos…' : result.event?.titulo}
        action={!loading && !result.error && (
          <Button variant="secondary" onClick={exportar} disabled={exporting}>
            {exporting ? 'Descargando…' : 'Exportar a Excel'}
          </Button>
        )}
      />
      <div className="panel" aria-busy={loading}>
        {loading ? (
          <p className="sub" role="status">Cargando la lista de inscritos…</p>
        ) : result.error ? (
          <EmptyState>
            <span role="alert">{result.error}</span>{' '}
            <Button variant="link" onClick={() => setAttempt((value) => value + 1)}>Reintentar</Button>
          </EmptyState>
        ) : (
          <>
            <p className="sub">{inscritos.length} inscripciones · {confirmadas} confirmadas. Fechas en hora de Bolivia.</p>
            {inscritos.length ? (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th scope="col">Nombre</th><th scope="col">Correo</th><th scope="col">Fecha de inscripción</th><th scope="col">Estado</th></tr>
                  </thead>
                  <tbody>
                    {inscritos.map((item) => (
                      <tr key={item.idInscripcion}>
                        <td>{item.nombre}</td>
                        <td>{item.correo}</td>
                        <td><time dateTime={item.creadaEn}>{fechaInscripcion(item.creadaEn)}</time></td>
                        <td><Badge>{ESTADOS[item.estado] ?? item.estado}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <EmptyState>Todavía no hay inscripciones en este plan.</EmptyState>}
          </>
        )}
      </div>
    </>
  );
}
