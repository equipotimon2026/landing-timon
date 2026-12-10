/**
 * Material real para la landing (reunión del 10/12/2026): fotos de la red de
 * profesionales, testimonios y profesionales con Calendly.
 *
 * Cada sección aparece sola cuando su lista tiene datos, y nunca se muestra un
 * lugar vacío. Las fotos van en public/real/ (ver public/real/LEEME.md).
 */

export type FotoReal = { src: string; alt: string; pie: string }
export type Testimonio = { nombre: string; rol: string; cita: string; foto: string }
export type Profesional = { nombre: string; rol: string; foto: string; calendly: string }

/** Fotos de entrevistas y eventos de la red. La grilla aparece con MINIMO_FOTOS_RED o más. */
export const FOTOS_RED: FotoReal[] = []

export const TESTIMONIOS: Testimonio[] = []

export const PROFESIONALES: Profesional[] = []

export const MINIMO_FOTOS_RED = 3
