import Image from 'next/image'
import type { FotoReal } from '@/lib/prueba-real'

/** Fotos reales de la red: grilla en escritorio, tira con scroll en celular. */
export function RedReal({ fotos }: { fotos: FotoReal[] }) {
  const [principal, ...resto] = fotos
  const lista = [principal, ...resto.slice(0, 4)]
  return (
    <div className="mx-auto max-w-[1180px] px-5">
      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:grid-rows-2 md:overflow-visible md:px-0 md:pb-0">
        {lista.map((f, i) => (
          <li
            key={f.src}
            className={`w-[78vw] shrink-0 snap-center md:w-auto ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
          >
            <figure className="group relative aspect-[4/5] h-full overflow-hidden rounded-[22px] bg-[var(--crema)]">
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes={i === 0 ? '(min-width: 768px) 50vw, 78vw' : '(min-width: 768px) 25vw, 78vw'}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-full bg-white/95 px-4 py-2 text-[13.5px] font-medium text-[var(--texto)]">
                {f.pie}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}
