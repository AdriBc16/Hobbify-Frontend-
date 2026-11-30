const TIPO_LABELS = {
  lugar: 'Lugar',
  taller: 'Taller',
  charla: 'Charla',
};

export function formatTipo(tipo) {
  if (!tipo) return 'Plan';
  return TIPO_LABELS[tipo.toLowerCase()] ?? tipo;
}

/**
 * Adapta una PublicacionDetalle del backend a los campos que consumen los componentes UI,
 * conservando todas las propiedades originales del backend.
 */
export function mapPublicacion(p) {
  if (!p) return null;
  const categorias = Array.isArray(p.categorias) ? p.categorias : [];
  const firstCat = categorias[0]?.nombre ?? '';
  const dateRaw = p.inicioEn ?? p.publicadaEn ?? p.creadaEn ?? '';
  const place =
    p.ciudad && p.zona
      ? `${p.zona}, ${p.ciudad}`
      : p.ciudad || p.ubicacion || p.direccion || (p.modalidad === 'virtual' ? 'En línea' : 'Por confirmar');

  return {
    ...p,
    title: p.titulo ?? '',
    description: p.descripcion ?? '',
    type: formatTipo(p.tipo),
    rawType: p.tipo,
    category: firstCat,
    categoryIds: categorias.map((c) => c.id),
    date: dateRaw,
    place,
    capacity: p.cupoMaximo ?? 0,
    count: p.cuposOcupados ?? 0,
    price: Number(p.precio ?? 0),
    moneda: p.moneda ?? 'BOB',
    organizer: p.idEmpresa,
    organizerName: p.nombreEmpresa ?? '',
    imgUrl: p.imagenUrl ?? null,
    views: p.visitas ?? 0,
  };
}
