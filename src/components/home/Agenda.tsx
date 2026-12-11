'use client'

import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { CalendarClock } from 'lucide-react'
import { AGENDA_URL } from '@/lib/padres'

/**
 * El calendario para agendar la charla, embebido en la sección #anotalo (pedido
 * de Nico, 30/11/2026): el botón principal lleva directo acá, el padre elige
 * día y horario y recién después deja nombre y contacto. Sin formulario previo.
 *
 * Usa el embed de Calendly por iframe (sin script externo). Cuando se agenda,
 * Calendly avisa por postMessage y ahí se marca el Lead para la pauta (el
 * pixel de Meta solo carga en /video1, /video2...). Desde el 10/12 la campaña
 * optimiza por agendados: se manda también Schedule. `origen` va como utm.
 */
export function Agenda({ origen }: { origen?: string } = {}) {
  // El dominio solo existe en el navegador: en el HTML del servidor queda null.
  const dominio = useSyncExternalStore(
    () => () => {},
    () => window.location.host,
    () => null,
  )

  useEffect(() => {
    const alAgendar = (e: MessageEvent) => {
      if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin)) return
      const evento = (e.data as { event?: string } | null)?.event
      if (evento === 'calendly.event_scheduled') {
        const fbq = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq
        fbq?.('track', 'Lead')
        fbq?.('track', 'Schedule')
      }
    }
    window.addEventListener('message', alAgendar)
    return () => window.removeEventListener('message', alAgendar)
  }, [])

  const src = useMemo(() => {
    if (!dominio || !AGENDA_URL.startsWith('https://calendly.com/')) return null
    const u = new URL(AGENDA_URL)
    u.searchParams.set('embed_domain', dominio)
    u.searchParams.set('embed_type', 'Inline')
    u.searchParams.set('hide_gdpr_banner', '1')
    u.searchParams.set('locale', 'es')
    if (origen) u.searchParams.set('utm_source', origen)
    return u.toString()
  }, [dominio, origen])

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
