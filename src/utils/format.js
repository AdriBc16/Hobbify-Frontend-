export function formatDate(date) {
  if (!date) return 'Horario del lugar';
  return new Date(`${date}T12:00:00`).toLocaleDateString('es-BO', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function formatPrice(event) {
  if (event.price) return `Bs ${event.price}`;
  return event.type === 'Lugar' ? 'Entrada libre' : 'Gratis';
}

export function formatPercent(part, total) {
  return total ? `${((part / total) * 100).toFixed(1)}%` : '0%';
}
