// Datos reales del complejo. Cambiar algo de las cabañas = tocar solo este archivo.
// Las fotos vienen del bucket de R2: ver lib/media.ts.

import {
  FOTOS_CABANA_1,
  FOTOS_CABANA_2,
  FOTOS_CABANA_3,
  FOTOS_COMPLEJO_DIA,
  FOTOS_COMPLEJO_NOCHE,
  type FotoR2,
  videoR2,
} from './media';

export const WHATSAPP = '5493329574243';
export const TELEFONO_VISIBLE = '3329 57-4243';

// Redes y mail (se muestran en el footer).
export const INSTAGRAM = { usuario: '@puestadelsol3', url: 'https://www.instagram.com/puestadelsol3' };
export const FACEBOOK = {
  usuario: '@PuestadelSol3',
  url: 'https://www.facebook.com/p/Puesta-del-Sol-3-61556485923414/',
};
export const EMAIL = 'puestadelsol3baradero@gmail.com';

export const MAPS_URL =
  'https://www.google.com/maps/place/Caba%C3%B1as+en+Baradero+Puesta+del+Sol/@-33.8183447,-59.5307165,18z/data=!4m6!3m5!1s0x95ba3725b2a2f2c9:0x805e37bbc289bba1!8m2!3d-33.8183447!4d-59.5307165!16s%2Fg%2F11h3b3013d';
// Actualizar a mano cuando crezca el número de reseñas en Google.
export const RESENAS_CANTIDAD = 120;

export const RESENAS_URL =
  'https://www.google.com/maps/place/Caba%C3%B1as+en+Baradero+Puesta+del+Sol/@-33.8183447,-59.5307165,18z/data=!4m8!3m7!1s0x95ba3725b2a2f2c9:0x805e37bbc289bba1!8m2!3d-33.8183447!4d-59.5307165!9m1!1b1!16s%2Fg%2F11h3b3013d';
export const MAPA_EMBED =
  'https://www.google.com/maps?q=-33.8183447,-59.5307165&z=16&output=embed';

export function waLink(mensaje: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

export const MENSAJE_GENERAL = '¡Hola Puesta del Sol! Quería consultar disponibilidad...';

export type Foto = { src: string; alt: string };

export const EQUIPAMIENTO = [
  { icono: 'tv', texto: 'Smart TV con cable y Netflix' },
  { icono: 'wifi', texto: 'Wi-Fi gratis' },
  { icono: 'aire', texto: 'Aire acondicionado frío-calor' },
  { icono: 'estufa', texto: 'Estufa / calefacción' },
  { icono: 'ventilador', texto: 'Ventiladores' },
  { icono: 'cama', texto: 'Ropa de cama' },
  { icono: 'cocina', texto: 'Cocina completa' },
  { icono: 'heladera', texto: 'Heladera' },
  { icono: 'microondas', texto: 'Microondas' },
  { icono: 'cafe', texto: 'Pava eléctrica y cafetera' },
  { icono: 'tostadora', texto: 'Tostadora' },
  { icono: 'vajilla', texto: 'Vajilla completa' },
  { icono: 'infusiones', texto: 'Infusiones para el desayuno' },
] as const;

export const EXTERIOR_PRIVADO = [
  { icono: 'galeria', texto: 'Galería propia' },
  { icono: 'parrilla', texto: 'Parrilla propia' },
  { icono: 'cochera', texto: 'Cochera semi-cubierta' },
] as const;

export type Cabana = {
  id: 1 | 2 | 3;
  nombre: string;
  apodo?: string;
  capacidad: string;
  maxPersonas: number;
  resumen: string;
  camas: string[];
  ambientes: string[];
  fotos: Foto[];
};

const soloFoto = ({ src, alt }: FotoR2): Foto => ({ src, alt });

export const CABANAS: Cabana[] = [
  {
    id: 1,
    nombre: 'Cabaña 1',
    capacidad: '2 a 4 personas',
    maxPersonas: 4,
    resumen: 'Un dormitorio, cocina-comedor-living integrado y la galería con parrilla en la puerta.',
    camas: ['Sommier matrimonial', 'Cama nido (con otra cama abajo)'],
    ambientes: [
      '1 dormitorio',
      'Cocina, comedor y living en un mismo ambiente',
      '1 baño completo',
    ],
    fotos: FOTOS_CABANA_1.map(soloFoto),
  },
  {
    id: 2,
    nombre: 'Cabaña 2',
    capacidad: '2 a 4 personas',
    maxPersonas: 4,
    resumen: 'Igual a la 1 en todo: mismas camas, mismos ambientes. Cambia la ambientación y el color.',
    camas: ['Sommier matrimonial', 'Cama nido (con otra cama abajo)'],
    ambientes: [
      '1 dormitorio',
      'Cocina, comedor y living en un mismo ambiente',
      '1 baño completo',
    ],
    fotos: FOTOS_CABANA_2.map(soloFoto),
  },
  {
    id: 3,
    nombre: 'Cabaña 3',
    apodo: 'La más moderna y amplia',
    capacidad: '2 a 6 personas',
    maxPersonas: 6,
    resumen: 'Dos dormitorios y lugar para seis. La que conviene si vienen con chicos o en grupo.',
    camas: [
      'Dormitorio principal: sommier matrimonial',
      'Segundo dormitorio: dos camas individuales',
      'Living: sofá cama con colchón extra abajo',
    ],
    ambientes: [
      '2 dormitorios',
      'Cocina, comedor y living en un mismo ambiente',
      '1 baño completo',
    ],
    fotos: FOTOS_CABANA_3.map(soloFoto),
  },
];

export function mensajeCabana(c: Cabana) {
  return `¡Hola Puesta del Sol! Quería consultar disponibilidad para la ${c.nombre} desde el día ... hasta el día ...`;
}

export type Categoria = 'casitas' | 'pileta' | 'parque' | 'perros' | 'noche';
export type FotoGaleria = Foto & { cats: Categoria[] };

function aGaleria(f: FotoR2): FotoGaleria {
  const cats: Categoria[] = [];
  if (f.carpeta.startsWith('cabana-')) cats.push('casitas');
  else if (f.tema) cats.push(f.tema);
  if (f.noche || f.carpeta === 'complejo-noche') cats.push('noche');
  return { src: f.src, alt: f.alt, cats };
}

// Las cabañas de una en una (3, 1, 2, 3, 1, 2...) para que se vean las tres.
function intercalar<T>(...listas: T[][]): T[] {
  const largo = Math.max(...listas.map((l) => l.length));
  return Array.from({ length: largo }, (_, i) => listas.map((l) => l[i])).flat().filter((x): x is T => x !== undefined);
}

const cabanas = intercalar(FOTOS_CABANA_3, FOTOS_CABANA_1, FOTOS_CABANA_2);

// "Todo": una de día, una de noche, una de las casitas. Si el mismo archivo está
// en dos carpetas (pasa con algunas galerías compartidas), se muestra una sola vez.
const vistos = new Set<string>();
export const GALERIA: FotoGaleria[] = intercalar(
  FOTOS_COMPLEJO_DIA,
  FOTOS_COMPLEJO_NOCHE,
  cabanas,
)
  .filter((f) => !vistos.has(f.archivo) && vistos.add(f.archivo))
  .map(aGaleria);

// Sección "Baradero": un video por lugar, con su título y un texto corto debajo.
export type VideoLugar = {
  titulo: string;
  texto: string;
  src: string;
  credito?: { texto: string; url: string };
  // El archivo está grabado de costado y se endereza con CSS. Sacar `girar`
  // cuando se reemplace el archivo en el bucket por la versión ya derecha.
  girar?: boolean;
};

export const BARADERO_INTRO = {
  bajada: 'Calma de pueblo a un paso de la ciudad.',
  texto:
    'A poco más de una hora y media de Buenos Aires (km 141 de Ruta 9), este pueblo histórico de apenas ' +
    '45.000 habitantes es el destino ideal para bajar un cambio, escuchar los pájaros y olvidarse del reloj.',
  puntos: [
    {
      titulo: 'Río, islas y pesca',
      texto: 'Más de 10 km de costanera pública sobre el Río Baradero para pescar, navegar o matear frente al río.',
    },
    {
      titulo: 'Puerto, campo y naturaleza',
      texto: 'Paseo del Puerto con productores locales y caminos rurales tranquilos para caminar o andar en bici.',
    },
    {
      titulo: 'Parrillas y pulperías',
      texto: 'Asado criollo, bodegones y almacenes históricos para comer casero y rico.',
    },
  ],
};

const CREDITO_VIDEOS = {
  texto: 'Video: @Baraderodesdearriba',
  url: 'https://www.instagram.com/baraderodesdearriba',
};

export const BARADERO_VIDEOS: VideoLugar[] = [
  {
    titulo: 'La rotonda',
    texto: 'El ritual del pueblo los fines de semana, siempre acompañado de unos mates.',
    src: videoR2('rotonda.mp4'),
    credito: CREDITO_VIDEOS,
  },
  {
    titulo: 'El río Baradero',
    texto: 'Un brazo del Paraná pegado al pueblo, con orillas verdes, ideal para navegar o pescar.',
    src: videoR2('riobaradero.mp4'),
    credito: CREDITO_VIDEOS,
    girar: true,
  },
  {
    titulo: 'El puerto de Baradero',
    texto: 'Silos, lanchas, muelles, puestos gastronómicos y atardeceres sobre el río.',
    src: videoR2('puertobaradero.mp4'),
    credito: CREDITO_VIDEOS,
  },
];
