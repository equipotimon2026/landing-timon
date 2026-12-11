import Image from 'next/image'
import type { Testimonio } from '@/lib/prueba-real'

/** "Juli y Mica" → "JM"; "Psicólogo" → "P". */
function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter((p) => p.length > 1 || /[A-ZÁÉÍÓÚÑ]/.test(p))
    .map((p) => p[0].toUpperCase())
    .slice(0, 2)
    .join('')
}

export function Testimonios({ items }: { items: Testimonio[] }) {
  return (
    <ul className={`grid gap-4 ${items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {items.map((t) => (
        <li
          key={t.nombre}
          className="flex flex-col justify-between gap-8 rounded-[26px] border border-[var(--borde)] bg-white p-7"
        >
          <p className="text-[18px] leading-[1.5]">“{t.cita}”</p>
          <div className="flex items-center gap-3">
            {t.fotos?.length ? (
              <div className="flex shrink-0 -space-x-3">
                {t.fotos.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
            ) : (
              <span
                aria-hidden
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--ocean)] text-[15px] font-semibold text-white"
              >
                {iniciales(t.nombre)}
              </span>
            )}
            <div>
              <p className="font-semibold">{t.nombre}</p>
              {t.rol && <p className="text-[14px] text-[var(--texto2)]">{t.rol}</p>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
