import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { paths } from '../../constants/routes';
import { formatDate, formatPrice } from '../../utils/format';

export default function TicketsPage() {
  const { state, cancelBooking } = useAppData();
  const showToast = useToast();
  const [cancelingId, setCancelingId] = useState(null);

  async function handleCancel(idInscripcion) {
    setCancelingId(idInscripcion);
    try {
      await cancelBooking(idInscripcion);
      showToast('Inscripción cancelada.');
    } catch (err) {
      showToast(err.message ?? 'No se pudo cancelar la inscripción.');
    } finally {
      setCancelingId(null);
    }
  }

  return (
    <>
      <PageHeader title="Mis entradas" subtitle="Tus inscripciones registradas en Hobbify." />
      {state.inscripciones.length ? (
        <div className="stack">
          {state.inscripciones.map((item) => (
            <div key={item.idInscripcion} className="panel list-item">
              <div>
                <div className="actions" style={{ alignItems: 'center', marginBottom: 4 }}>
                  <h3 style={{ margin: 0 }}>{item.titulo}</h3>
                  <Badge>{item.estado}</Badge>
                </div>
                <p className="meta">
                  {item.nombreEmpresa} · {formatDate(item.inicioEn)} ·{' '}
                  {formatPrice({ price: item.importeAcordado, moneda: item.moneda, rawType: item.tipo })}
                </p>
                {item.codigoQr && (
                  <p className="meta">Código QR: <strong>{item.codigoQr}</strong></p>
                )}
              </div>
              <div className="actions">
                <Button variant="secondary" to={paths.event(item.idPublicacion)}>Ver plan</Button>
                {item.estado !== 'cancelada' && (
                  <Button
                    variant="link"
                    disabled={cancelingId === item.idInscripcion}
                    onClick={() => handleCancel(item.idInscripcion)}
                  >
                    {cancelingId === item.idInscripcion ? 'Cancelando…' : 'Cancelar'}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState>Todavía no tienes inscripciones.</EmptyState>
      )}
    </>
  );
}
