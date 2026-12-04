'use client'

import { useEffect } from 'react'
import { urlWhatsappEquipo } from '@/lib/padres'

/**
 * Contacto por WhatsApp (reunión con Facu, 03/12/2026). Reemplaza al Calendly:
 * desde el 01/12 casi nadie agendaba. Con WhatsApp el padre manda el primer
 * mensaje, nos queda su número y puede preguntar sin comprometerse a una
 * reunión. No conviven las dos opciones: solo WhatsApp por unos días.
 *
 * Desde el 04/12 todos los botones de padres (header, hero, CTAs, barra fija
 * y este flotante) abren WhatsApp directo, y cualquier clic a wa.me marca el
 * Lead para la pauta (el pixel de Meta solo carga en /video1, /video2...).
 */

/** Escucha los clics a wa.me de toda la página y marca el Lead una vez por clic. */
function useLeadAlEscribir() {
  useEffect(() => {
    const alTocar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]')
      if (a) (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.('track', 'Lead')
    }
    document.addEventListener('click', alTocar)
    return () => document.removeEventListener('click', alTocar)
  }, [])
}

/** El logo de WhatsApp, del color del texto. */
export function LogoWhatsapp({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35a11.28 11.28 0 0 0-3.32-8.02" />
    </svg>
  )
}

/** La tarjeta de la sección #anotalo, donde antes estaba el calendario. */
export function ContactoWhatsapp({ origen }: { origen?: string } = {}) {
  return (
    <div className="mx-auto max-w-[560px] rounded-[26px] bg-white px-6 py-10 text-center text-[var(--tinta)] shadow-[0_0_0_1px_rgba(15,31,54,0.05),0_30px_70px_-40px_rgba(15,31,54,0.3)] sm:px-10">
      <a
        href={urlWhatsappEquipo(origen)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn w-full sm:w-auto"
      >
        <LogoWhatsapp size={20} /> Escribinos por WhatsApp
      </a>
      <p className="mt-4 text-[15px] text-[var(--grafito)]">Se abre WhatsApp con el mensaje ya escrito.</p>
    </div>
  )
}

/**
 * El botón redondo fijo abajo a la derecha, en toda la página. En el celu va
 * más arriba para no taparse con la barra fija del botón principal.
 */
export function WhatsappFlotante({ origen }: { origen?: string } = {}) {
  useLeadAlEscribir()
  return (
    <a
      href={urlWhatsappEquipo(origen)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-[88px] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-10px_rgba(15,31,54,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 motion-reduce:transition-none md:bottom-6 md:right-6"
    >
      <LogoWhatsapp size={30} />
    </a>
  )
}
