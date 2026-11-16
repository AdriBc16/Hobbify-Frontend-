import { useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useAppData } from '../../hooks/useAppData';
import { useToast } from '../../hooks/useToast';
import { attendeeRows, findEvent, totalAttendees } from '../../utils/eventSelectors';
import { createWorkbook } from '../../utils/xlsx';
import { downloadBlob } from '../../utils/download';

export default function AttendeesPage() {
  const { id } = useParams();
  const showToast = useToast();
  const { state } = useAppData();
  const event = findEvent(state, id);

  if (!event) return <EmptyState>Este evento no existe.</EmptyState>;

  const people = attendeeRows(state, event);

  const downloadExcel = () => {
    const rows = [['Nombre', 'Correo', 'Estado'], ...people.map((p) => [p.name, p.email, p.status])];
    downloadBlob(createWorkbook(rows, 'Inscritos'), `inscritos-${event.id}.xlsx`);
    showToast('Excel de inscritos descargado.');
  };

  return (
    <>
      <PageHeader
        title="Inscritos a tu evento"
        subtitle={`${event.title} · ${totalAttendees(state, event)} inscritos`}
        action={<Button onClick={downloadExcel}>↓ Descargar Excel</Button>}
      />
      <div className="panel table-wrap">
        {people.length ? (
          <table className="table">
            <thead>
              <tr><th>Nombre</th><th>Correo</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person.email}>
                  <td>{person.name}</td>
                  <td>{person.email}</td>
                  <td><Badge>{person.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState>Aún no hay inscritos a este evento.</EmptyState>
        )}
      </div>
    </>
  );
}
