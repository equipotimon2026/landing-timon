'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Accion } from '@/lib/variantes'
import { propsDestino } from '@/lib/padres'

/**
 * El botón principal con su microcopia. Qué dice y a dónde lleva sale de
 * `accion` (src/lib/variantes.ts): en la home abre WhatsApp con el mensaje
 * prearmado (04/12) y en /chicos es crear la cuenta en la app.
 */
export function Cta({
  accion,
  tono = 'ocean',
  alineado = 'centro',
  micro = true,
  claro = false,
}: {
  accion: Accion
  tono?: 'ocean' | 'terra'
  alineado?: 'centro' | 'izquierda'
  micro?: boolean
  claro?: boolean
}) {
  return (
    <div className={`flex flex-col gap-3 ${alineado === 'centro' ? 'items-center text-center' : 'items-start'}`}>
      <a href={accion.destino} {...propsDestino(accion.destino)} className={`btn group ${tono === 'terra' ? 'btn-terra' : ''}`}>
        {accion.texto}
        <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>
      {micro && <p className={`text-[14px] ${claro ? 'text-white/70' : 'text-[var(--tenue)]'}`}>{accion.micro}</p>}
    </div>
  )
}

/**
 * Barra fija abajo, solo en celular: aparece cuando el hero sale de pantalla
 * y se esconde cuando el formulario está a la vista.
 */
export function CtaFija({ accion }: { accion: Accion }) {
  const [ver, setVer] = useState(false)
  useEffect(() => {
    const form = document.getElementById('anotalo')
    let enForm = false
    const obs = new IntersectionObserver(([e]) => {
      enForm = e.isIntersecting
      actualizar()
    })
    const actualizar = () => setVer(window.scrollY > window.innerHeight * 0.9 && !enForm)
    if (form) obs.observe(form)
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', actualizar)
    }
  }, [])
  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-300 motion-reduce:transition-none md:hidden ${
        ver ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[130%] opacity-0'
      }`}
      aria-hidden={!ver}
    >
      <a
        href={accion.destino}
        {...propsDestino(accion.destino)}
        tabIndex={ver ? 0 : -1}
        className="btn btn-terra w-full shadow-[0_4px_0_var(--terra-hondo),0_18px_40px_-12px_rgba(15,31,54,0.5)]"
      >
        {accion.texto}
        <ArrowRight size={18} aria-hidden />
      </a>
    </div>
  )
}
