'use client'

import Image from 'next/image'
import type { Profesional } from '@/lib/prueba-real'

/** Agendar directo con una profesional. La campaña optimiza por agendados desde el 10/12. */
export function Profesionales({ items }: { items: Profesional[] }) {
  return (
    <div className="mx-auto mt-10 max-w-[720px]">
      <p className="text-center text-[17px] text-white/85">O agendá directo con una de nuestras profesionales</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((p) => (
          <li key={p.calendly}>
            <a
              href={p.calendly}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.('track', 'Schedule')
              }
              className="flex items-center gap-4 rounded-[22px] bg-white p-4 text-[var(--texto)] transition-transform hover:-translate-y-0.5"
            >
              <Image src={p.foto} alt={p.nombre} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{p.nombre}</p>
                <p className="text-[14px] text-[var(--texto2)]">{p.rol}</p>
              </div>
              <span className="text-[15px] font-semibold text-[var(--ocean)]">Agendar</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
