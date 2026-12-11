/**
 * Material real para la landing (reunión del 10/12/2026): fotos de la red de
 * profesionales, testimonios y profesionales con Calendly.
 *
 * Cada sección aparece sola cuando su lista tiene datos, y nunca se muestra un
 * lugar vacío. Las fotos van en public/real/ (ver public/real/LEEME.md).
 */

export type FotoReal = { src: string; alt: string; pie: string }
/** `fotos`: una por persona, en el orden del nombre. Sin fotos, la tarjeta muestra las iniciales. `rol` vacío no se muestra. */
export type Testimonio = { nombre: string; rol: string; cita: string; fotos?: string[] }
export type Profesional = { nombre: string; rol: string; foto: string; calendly: string }

/** Fotos de entrevistas y eventos de la red. La grilla aparece con MINIMO_FOTOS_RED o más. */
export const FOTOS_RED: FotoReal[] = []

/**
 * Citas textuales (recortadas, sin cambiar palabras) que mandó Nico el 11/12.
 * Fotos confirmadas por Nico el 11/12: Julieta (saco verde), Mica y el psicólogo.
 */
export const TESTIMONIOS: Testimonio[] = [
  {
    nombre: 'Juli y Mica',
    rol: 'Equipo de orientación escolar, escuela privada de CABA',
    fotos: ['/real/julieta.jpg', '/real/mica.jpg'],
    cita: 'A algunos les sirvió para reafirmar lo que ya querían, a otros les abrió el abanico de posibilidades, y otra alumna logró decidirse a partir del trabajo realizado en la página.',
  },
  {
    // Falta el nombre: no venía en el material.
    nombre: 'Psicólogo',
    rol: '',
    fotos: ['/real/psicologo.jpg'],
    cita: 'Como psicólogo, siempre desconfié de los tests vocacionales online porque suelen ser superficiales y reducen a un chico a tres etiquetas. Con Timon me pasó lo contrario. Se nota que hay criterio profesional detrás.',
  },
]

export const PROFESIONALES: Profesional[] = []

export const MINIMO_FOTOS_RED = 3
