const short = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' })
const long = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' })
const withWeekday = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const parse = (iso) => new Date(`${iso}T12:00:00`)
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export const shortDate = (iso) => (iso ? short.format(parse(iso)).replace('.', '') : '')
export const longDate = (iso) => (iso ? long.format(parse(iso)) : '')
// Fecha larga con día de la semana ('Sábado 17 de diciembre de 2026'). Vacío si falta o tiene [corchetes].
export const weekdayDate = (iso) => (iso && !iso.includes('[') ? cap(withWeekday.format(parse(iso))) : '')
