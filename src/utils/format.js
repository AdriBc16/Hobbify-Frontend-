export function formatDate(date) {
  if (!date) return 'Horario del lugar';
  const parsed = date.includes('T') ? new Date(date) : new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(date);

  const dateStr = parsed.toLocaleDateString('es-BO', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/La_Paz',
  });

  if (date.includes('T')) {
    const timeStr = parsed.toLocaleTimeString('es-BO', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/La_Paz',
    });
    return `${dateStr} · ${timeStr}`;
  }

  return dateStr;
}

export function formatPrice(event) {
  const price = Number(event?.price ?? event?.precio ?? 0);
  if (price > 0) {
    const moneda = event?.moneda && event.moneda !== 'BOB' ? event.moneda : 'Bs';
    return `${moneda} ${price}`;
  }
  const tipo = (event?.rawType ?? event?.type ?? '').toLowerCase();
  return tipo === 'lugar' ? 'Entrada libre' : 'Gratis';
}

export function formatPercent(part, total) {
  return total ? `${((part / total) * 100).toFixed(1)}%` : '0%';
}
