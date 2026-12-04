import { APP_URL } from '@/lib/programa'

/**
 * Flujo de venta a padres (plan con Facu del 11/11/2026): el padre deja sus
 * datos y los del hijo en /padres, la landing le pasa el lead a la app
 * (POST /api/familias) y la app devuelve un token de familia. Con ese token el
 * padre paga ahora o le reenvía al hijo el link para empezar gratis.
 *
 * Lo comparten el formulario (cliente) y /api/padres (servidor), así las dos
 * puntas validan igual.
 */

/** El año que cursa el hijo. `id` es lo que viaja a la app como `childYear`. */
export const ANIOS_HIJO = [
  { id: '4', label: '4º año' },
  { id: '5', label: '5º año' },
  { id: '6', label: '6º año' },
  { id: 'egresado', label: 'Ya terminó el colegio' },
  { id: 'carrera', label: 'Ya empezó una carrera' },
] as const

export type AnioHijo = (typeof ANIOS_HIJO)[number]['id']

export function labelAnio(id: string) {
  return ANIOS_HIJO.find((a) => a.id === id)?.label ?? id
}

/** El mismo regex que /api/contact. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const LIMITES = { nombre: 80, email: 120, whatsapp: 30 }

export function digitos(s: string) {
  return s.replace(/\D/g, '')
}

export type LeadPadre = {
  parentName: string
  parentWhatsapp: string
  parentEmail: string
  childName: string
  childYear: AnioHijo
}

/** Devuelve el primer problema, o `null` si el lead está bien. */
export function validarLead(l: Record<keyof LeadPadre, string>): string | null {
  if (!l.parentName || !l.parentWhatsapp || !l.parentEmail || !l.childName || !l.childYear) {
    return 'Completá todos los campos'
  }
  if (l.parentName.length > LIMITES.nombre || l.childName.length > LIMITES.nombre) {
    return 'El nombre es muy largo'
  }
  if (l.parentEmail.length > LIMITES.email || !EMAIL_RE.test(l.parentEmail)) {
    return 'El mail no parece válido'
  }
  const d = digitos(l.parentWhatsapp)
  if (l.parentWhatsapp.length > LIMITES.whatsapp || d.length < 8 || d.length > 15) {
    return 'El WhatsApp no parece válido (con código de área, sin el 15)'
  }
  if (!ANIOS_HIJO.some((a) => a.id === l.childYear)) {
    return 'Elegí qué año cursa'
  }
  return null
}

/** La app crea el pago desde esta pantalla. */
export function urlPagarFamilia(token: string) {
  return `${APP_URL}/familia/${encodeURIComponent(token)}?pagar=1`
}

/** El link que el padre le reenvía al hijo: crea su cuenta ya atada a la familia. */
export function urlHijoFamilia(token: string) {
  return `${APP_URL}/entrar?modo=crear&familia=${encodeURIComponent(token)}`
}

/** Texto fijo del WhatsApp del padre al hijo: no lleva datos de nadie. */
export function urlWhatsappHijo(link: string) {
  const texto = `Te anoté en Timon para que veas qué carreras van con vos, dónde estudiarlas y de qué se trabaja. Son módulos cortos que hacés desde el celu. Empezá acá: ${link}`
  return `https://wa.me/?text=${encodeURIComponent(texto)}`
}

/**
 * Camino 3 (11/11) con la familia ya creada: la app registra el pedido y le
 * avisa al equipo con el WhatsApp del padre, sin que tenga que escribir nada.
 */
export function urlLlamadaFamilia(token: string) {
  return `${APP_URL}/familia/${encodeURIComponent(token)}?llamada=1`
}

/**
 * Agenda para hablar 15 minutos con el equipo: el Calendly de Facu (26/11).
 * NEXT_PUBLIC_AGENDA_URL lo pisa si algún día cambia.
 */
export const AGENDA_URL =
  process.env.NEXT_PUBLIC_AGENDA_URL || 'https://calendly.com/facundo-cognisanalytics/new-meeting'

/**
 * WhatsApp del equipo para los padres (reunión con Facu, 03/12/2026): reemplaza
 * al Calendly porque el padre escribe primero y ya nos queda su número, sin
 * comprometerse a una reunión. Solo dígitos, con código de país y sin el 15
 * (ej. 5491123456789). NEXT_PUBLIC_WHATSAPP_NUMERO lo pisa.
 */
export const WHATSAPP_NUMERO = (process.env.NEXT_PUBLIC_WHATSAPP_NUMERO || '5491155794935').replace(/\D/g, '')

/**
 * Link a wa.me con un mensaje ya escrito. `origen` (video1, video2...) va al
 * final entre paréntesis para saber de qué anuncio vino cada padre.
 */
export function urlWhatsappEquipo(origen?: string) {
  const texto = `Hola! Quiero saber cómo funciona Timon para mi hijo/a.${origen ? ` (${origen})` : ''}`
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`
}

/** Para los <a> del botón principal: WhatsApp se abre en otra pestaña. */
export function propsDestino(destino: string) {
  return destino.startsWith('https://wa.me/') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

/** Token de familia con forma razonable (lo genera la app: minúsculas y números). */
export function tokenValido(token: unknown): token is string {
  return typeof token === 'string' && /^[A-Za-z0-9_-]{6,200}$/.test(token)
}
