import Link from 'next/link'
import { Isotipo } from './Isotipo'
import { URL_ENTRAR } from '@/lib/landing'
import type { Accion } from '@/lib/variantes'

const LINKS = [
  { href: '#app', texto: 'Cómo funciona' },
  { href: '#red', texto: 'La red' },
  { href: '#preguntas', texto: 'Preguntas' },
]

/** Barra fina y translúcida: marca, tres anclas, Entrar y un solo botón (terra). */
export function Header({ accion }: { accion: Accion }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--borde)]/70 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center gap-6 px-5">
        <Link href="/" aria-label="Timon, inicio" className="inline-flex items-center gap-2 text-[17px] font-semibold tracking-[-0.02em]">
          <Isotipo size={22} className="text-[var(--ocean)]" />
          Timon
        </Link>
        <nav aria-label="Principal" className="ml-auto flex items-center gap-1 text-[14px]">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3 py-1.5 text-[var(--texto2)] transition-colors hover:text-[var(--texto)] md:block"
            >
              {l.texto}
            </a>
          ))}
          {/* Botón secundario, visible también en celular: que quien ya tiene
              cuenta entre y no vuelva a dejar sus datos (Facu, 26/11). */}
          <a
            href={URL_ENTRAR}
            className="inline-flex h-10 items-center whitespace-nowrap rounded-full border border-[var(--ocean)] bg-white px-4 text-[14px] font-semibold text-[var(--ocean)] transition-colors hover:bg-[var(--cielo)] md:ml-2"
          >
            <span className="sm:hidden">Ingresá</span>
            <span className="hidden sm:inline">¿Ya tenés cuenta? Ingresá</span>
          </a>
          <a
            href={accion.destino}
            className="ml-2 hidden whitespace-nowrap sm:inline-flex h-10 items-center rounded-full bg-[var(--terra)] px-5 text-[14px] font-semibold text-white shadow-[0_3px_0_var(--terra-hondo)] transition-[background-color,transform,box-shadow] hover:bg-[#bd7252] active:translate-y-[3px] active:shadow-none"
          >
            {accion.corto ?? accion.texto}
          </a>
        </nav>
      </div>
    </header>
  )
}
