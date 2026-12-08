import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import EventTable from '../../components/events/EventTable';
import { useAppData } from '../../hooks/useAppData';
import { ROUTES } from '../../constants/routes';
import { ownEvents } from '../../utils/eventSelectors';
import { inscritosEmpresa } from '../../api/inscritosEmpresa';
import { downloadBlob } from '../../utils/download';
import { useToast } from '../../hooks/useToast';

export default function ManageEventsPage() {
  const { state } = useAppData();
  const showToast = useToast();
  const [exporting, setExporting] = useState(false);

  const exportarTodos = async () => {
    setExporting(true);
    try {
      const blob = await inscritosEmpresa.exportarTodos();
      downloadBlob(blob, 'inscritos-empresa.xlsx');
    } catch (err) {
      showToast(err.message ?? 'No se pudo descargar el Excel.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Gestiona tus eventos"
        subtitle="Consulta tus publicaciones e inscripciones."
        action={<Button to={ROUTES.NEW_EVENT}>+ Publicar evento</Button>}
      />
      <div className="section-top">
        <Button variant="secondary" onClick={exportarTodos} disabled={exporting}>
          {exporting ? 'Descargando…' : 'Exportar todos los inscritos a Excel'}
        </Button>
      </div>
      <EventTable events={ownEvents(state)} />
    </>
  );
}
