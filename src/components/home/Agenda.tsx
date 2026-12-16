'use client'

import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { CalendarClock } from 'lucide-react'
import { AGENDA_URL } from '@/lib/padres'

/**
 * El calendario para agendar la charla, embebido en la sección #anotalo (pedido
 * de Nico, 30/11/2026): el botón principal lleva directo acá, el padre elige
 * día y horario y recién después deja nombre y contacto. Sin formulario previo.
 *
 * Usa el embed de Calendly por iframe (sin script externo). Calendly avisa por
 * postMessage y con eso se marcan los eventos del pixel de Meta, que solo carga
 * en /video1, /video2... (pedido de Facu, 16/12): AbrioCalendario cuando se ve
 * el calendario y Schedule (más el Lead de siempre) cuando se agenda, una sola
 * vez por turno. Los utm_source, utm_campaign y utm_content de la página pasan
 * al Calendly; sin utm_source en la URL va la variante (`origen`).
 */

type Fbq = (...a: unknown[]) => void
type MensajeCalendly = { event?: string; payload?: { event?: { uri?: string } } }

/** Turnos ya marcados. A nivel módulo: sobrevive re-montajes y StrictMode. */
const agendados = new Set<string>()

function alMensajeCalendly(e: MessageEvent) {
  if (e.origin !== 'https://calendly.com') return
  const data = e.data as MensajeCalendly | null
  if (!data || !data.event) return
  const fbq = (window as unknown as { fbq?: Fbq }).fbq
  if (typeof fbq !== 'function') return
  if (data.event === 'calendly.event_type_viewed') fbq('trackCustom', 'AbrioCalendario')
  if (data.event === 'calendly.event_scheduled') {
    const turno = data.payload?.event?.uri ?? 'sin-uri'
    if (agendados.has(turno)) return
    agendados.add(turno)
    fbq('track', 'Lead')
    fbq('track', 'Schedule')
  }
}

const UTMS = ['utm_source', 'utm_campaign', 'utm_content'] as const

export function Agenda({ origen }: { origen?: string } = {}) {
  // El dominio solo existe en el navegador: en el HTML del servidor queda null.
  const dominio = useSyncExternalStore(
    () => () => {},
    () => window.location.host,
    () => null,
  )
  const busqueda = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => '',
  )

  useEffect(() => {
    window.addEventListener('message', alMensajeCalendly)
    return () => window.removeEventListener('message', alMensajeCalendly)
  }, [])

  const src = useMemo(() => {
    if (!dominio || !AGENDA_URL.startsWith('https://calendly.com/')) return null
    const u = new URL(AGENDA_URL)
    u.searchParams.set('embed_domain', dominio)
    u.searchParams.set('embed_type', 'Inline')
    u.searchParams.set('hide_gdpr_banner', '1')
    u.searchParams.set('locale', 'es')
    const pagina = new URLSearchParams(busqueda)
    for (const utm of UTMS) {
      const valor = pagina.get(utm)
      if (valor) u.searchParams.set(utm, valor)
    }
    if (!u.searchParams.has('utm_source') && origen) u.searchParams.set('utm_source', origen)
    return u.toString()
  }, [dominio, busqueda, origen])

  const esCalendly = AGENDA_URL.startsWith('https://calendly.com/')

  return (
    <div className="scroll-mt-24 overflow-hidden rounded-[26px] bg-white text-[var(--tinta)] shadow-[0_0_0_1px_rgba(15,31,54,0.05),0_30px_70px_-40px_rgba(15,31,54,0.3)]">
      {esCalendly ? (
        <div className="relative h-[720px] w-full sm:h-[700px]">
          {src ? (
            <iframe src={src} title="Elegí día y horario para la charla" className="absolute inset-0 h-full w-full border-0" />
          ) : (
            <p className="absolute inset-0 grid place-items-center text-[15px] text-[var(--grafito)]">Cargando el calendario…</p>
          )}
        </div>
      ) : (
        <div className="p-8 text-center">
          <a href={AGENDA_URL} target="_blank" rel="noopener noreferrer" className="btn">
            <CalendarClock size={19} aria-hidden /> Elegir día y horario
          </a>
        </div>
      )}
    </div>
  )
}
