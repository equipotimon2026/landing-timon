import Image from 'next/image'
import type { Testimonio } from '@/lib/prueba-real'

export function Testimonios({ items }: { items: Testimonio[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((t) => (
        <li
          key={t.nombre}
          className="flex flex-col justify-between gap-8 rounded-[26px] border border-[var(--borde)] bg-white p-7"
        >
          <p className="text-[18px] leading-[1.5]">“{t.cita}”</p>
          <div className="flex items-center gap-3">
            <Image src={t.foto} alt={t.nombre} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{t.nombre}</p>
              <p className="text-[14px] text-[var(--texto2)]">{t.rol}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
