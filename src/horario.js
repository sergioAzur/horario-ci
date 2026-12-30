const formato = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function horaMadrid(iso) {
  return formato.format(new Date(iso));
}
