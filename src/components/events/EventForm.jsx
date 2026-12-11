import { useState } from 'react';
import Button from '../ui/Button';
import Field from '../ui/Field';
import Chip from '../ui/Chip';
import { EVENT_TYPES, MODALIDADES } from '../../constants/categories';

export default function EventForm({ categories = [], ownLugares = [], saving = false, onSubmit }) {
  const [tipo, setTipo] = useState('taller');
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [estado, setEstado] = useState('publicada');
  const [inscripcion, setInscripcion] = useState('abierta');
  const [cupoMaximo, setCupoMaximo] = useState(20);
  const [isPaid, setIsPaid] = useState(false);
  const [precio, setPrecio] = useState('');
  const [categoriaIds, setCategoriaIds] = useState([]);

  // Campos de lugar
  const [ciudad, setCiudad] = useState('');
  const [direccion, setDireccion] = useState('');
  const [zona, setZona] = useState('');
  const [capacidad, setCapacidad] = useState('');
  const [horario, setHorario] = useState('');

  // Campos de taller / charla
  const [inicioEn, setInicioEn] = useState('');
  const [finEn, setFinEn] = useState('');
  const [modalidad, setModalidad] = useState('presencial');
  const [idLugar, setIdLugar] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [enlaceEnLinea, setEnlaceEnLinea] = useState('');
  const [nivel, setNivel] = useState('');
  const [ponente, setPonente] = useState('');

  const [formError, setFormError] = useState('');

  function toggleCategory(id) {
    setCategoriaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toIso(localDt) {
    if (!localDt) return null;
    return new Date(localDt).toISOString();
  }

  function submit(e) {
    e.preventDefault();
    setFormError('');

    if (!titulo.trim() || !descripcion.trim()) {
      setFormError('El título y la descripción son obligatorios.');
      return;
    }
    if (tipo !== 'lugar' && finEn && new Date(finEn) <= new Date(inicioEn)) {
      setFormError('El fin debe ser posterior al inicio.');
      return;
    }

    const payload = {
      tipo,
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      estado,
      inscripcion,
      cupoMaximo: inscripcion !== 'no_aplica' && cupoMaximo ? Number(cupoMaximo) : null,
      precio: isPaid ? Number(precio) : 0,
      moneda: 'BOB',
      categoriaIds,
    };

    if (tipo === 'lugar') {
      if (!ciudad.trim() || !direccion.trim()) {
        setFormError('Para un lugar, la ciudad y la dirección son obligatorias.');
        return;
      }
      payload.ciudad = ciudad.trim();
      payload.direccion = direccion.trim();
      if (zona.trim()) payload.zona = zona.trim();
      if (capacidad) payload.capacidad = Number(capacidad);
      if (horario.trim()) payload.horario = horario.trim();
    } else {
      if (!inicioEn) {
        setFormError('La fecha y hora de inicio son obligatorias.');
        return;
      }
      payload.inicioEn = toIso(inicioEn);
      if (finEn) payload.finEn = toIso(finEn);
      payload.modalidad = modalidad;

      if (modalidad === 'virtual') {
        if (!enlaceEnLinea.trim()) {
          setFormError('En modalidad virtual, el enlace en línea es obligatorio.');
          return;
        }
        payload.idLugar = null;
        payload.ubicacion = null;
        payload.enlaceEnLinea = enlaceEnLinea.trim();
      } else {
        const chosenLugar = idLugar ? Number(idLugar) : null;
        const chosenUbicacion = ubicacion.trim() || null;
        if (!chosenLugar && !chosenUbicacion) {
          setFormError('Selecciona un lugar registrado o escribe una ubicación.');
          return;
        }
        if (chosenLugar) {
          payload.idLugar = chosenLugar;
          payload.ubicacion = null;
        } else {
          payload.idLugar = null;
          payload.ubicacion = chosenUbicacion;
        }
        if (modalidad === 'hibrida') {
          if (!enlaceEnLinea.trim()) {
            setFormError('En modalidad híbrida, el enlace en línea es obligatorio.');
            return;
          }
          payload.enlaceEnLinea = enlaceEnLinea.trim();
        }
      }

      if (tipo === 'taller' && nivel.trim()) payload.nivel = nivel.trim();
      if (tipo === 'charla' && ponente.trim()) payload.ponente = ponente.trim();
    }

    onSubmit(payload);
  }

  return (
    <form className="panel form-grid" onSubmit={submit}>
      {formError && (
        <div role="alert" className="field--full" style={{ color: '#c0392b', background: '#fdecea', padding: '10px 14px', borderRadius: 10 }}>
          {formError}
        </div>
      )}

      <Field label="Formato" as="select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
        {EVENT_TYPES.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </Field>

      <Field label="Estado" as="select" value={estado} onChange={(e) => setEstado(e.target.value)}>
        <option value="publicada">Publicada</option>
        <option value="borrador">Borrador</option>
      </Field>

      <Field label="Título" full value={titulo} onChange={(e) => setTitulo(e.target.value)} required maxLength={160} />

      {tipo === 'lugar' ? (
        <>
          <Field label="Ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} required maxLength={100} />
          <Field label="Zona (opcional)" value={zona} onChange={(e) => setZona(e.target.value)} maxLength={100} />
          <Field label="Dirección" full value={direccion} onChange={(e) => setDireccion(e.target.value)} required maxLength={255} />
          <Field label="Capacidad (opcional)" type="number" min={1} value={capacidad} onChange={(e) => setCapacidad(e.target.value)} />
          <Field label="Horario (opcional)" value={horario} onChange={(e) => setHorario(e.target.value)} placeholder="Ej: Lun-Sáb 09:00 a 19:00" />
        </>
      ) : (
        <>
          <Field label="Inicio" type="datetime-local" value={inicioEn} onChange={(e) => setInicioEn(e.target.value)} required />
          <Field label="Fin (opcional)" type="datetime-local" value={finEn} onChange={(e) => setFinEn(e.target.value)} />

          <Field label="Modalidad" as="select" value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
            {MODALIDADES.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </Field>


          {modalidad !== 'virtual' && (
            <>
              {ownLugares.length > 0 && (
                <Field
                  label="Usar lugar registrado (opcional)"
                  as="select"
                  value={idLugar}
                  onChange={(e) => {
                    setIdLugar(e.target.value);
                    if (e.target.value) setUbicacion('');
                  }}
                >
                  <option value="">Escribir ubicación manual</option>
                  {ownLugares.map((l) => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </Field>
              )}
              {!idLugar && (
                <Field
                  label="Ubicación"
                  value={ubicacion}
                  onChange={(e) => setUbicacion(e.target.value)}
                  placeholder="Dirección o sala"
                  required
                />
              )}
            </>
          )}

          {(modalidad === 'virtual' || modalidad === 'hibrida') && (
            <Field
              label="Enlace en línea"
              type="url"
              value={enlaceEnLinea}
              onChange={(e) => setEnlaceEnLinea(e.target.value)}
              placeholder="https://meet.ejemplo.com/..."
              required
            />
          )}

          {tipo === 'taller' && (
            <Field label="Nivel (opcional)" value={nivel} onChange={(e) => setNivel(e.target.value)} placeholder="Principiante, Intermedio…" maxLength={50} />
          )}
          {tipo === 'charla' && (
            <Field label="Ponente (opcional)" value={ponente} onChange={(e) => setPonente(e.target.value)} maxLength={120} />
          )}

          <Field
            label="Tipo de entrada"
            as="select"
            value={isPaid ? 'paid' : 'free'}
            onChange={(e) => setIsPaid(e.target.value === 'paid')}
          >
            <option value="free">Gratis</option>
            <option value="paid">De pago</option>
          </Field>

          <Field
            label="Precio (BOB)"
            type="number"
            min={1}
            step="0.01"
            required={isPaid}
            disabled={!isPaid}
            value={isPaid ? precio : ''}
            onChange={(e) => setPrecio(e.target.value)}
          />
        </>
      )}

      <Field label="Inscripción" as="select" value={inscripcion} onChange={(e) => setInscripcion(e.target.value)}>
        <option value="abierta">Abierta</option>
        <option value="cerrada">Cerrada</option>
        <option value="no_aplica">No admite inscripciones</option>
      </Field>
      {inscripcion !== 'no_aplica' && <Field label="Cupo máximo (opcional)" type="number" min={1} value={cupoMaximo} onChange={(e) => setCupoMaximo(e.target.value)} />}

      {categories.length > 0 && (
        <div className="field--full">
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Categorías</div>
          <div className="actions">
            {categories.map((cat) => (
              <Chip
                key={cat.id}
                active={categoriaIds.includes(cat.id)}
                onClick={() => toggleCategory(cat.id)}
              >
                {cat.nombre}
              </Chip>
            ))}
          </div>
        </div>
      )}

      <Field
        label="Descripción"
        as="textarea"
        full
        rows={4}
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />

      <div className="actions field--full">
        <Button type="submit" disabled={saving}>
          {saving ? 'Publicando…' : 'Publicar'}
        </Button>
      </div>
    </form>
  );
}
