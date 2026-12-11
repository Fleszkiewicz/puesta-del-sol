// Inventario de las fotos del bucket de Cloudflare R2, una lista por carpeta.
//
// Los archivos se llaman como los guardó WhatsApp, así que cada uno lleva acá su
// texto alternativo (lo que lee un lector de pantalla y lo que indexa Google).
// El orden de cada lista es el orden en que se muestran: la primera de cada cabaña
// es la portada de su tarjeta.
//
// Para sumar una foto: subila a su carpeta del bucket y agregá una línea acá.
// `noche: true` la suma también al filtro "De noche" de la galería.

const R2 = process.env.NEXT_PUBLIC_R2_URL?.replace(/\/+$/, '');
if (!R2) throw new Error('Falta NEXT_PUBLIC_R2_URL en las variables de entorno.');

export type Carpeta = 'cabana-1' | 'cabana-2' | 'cabana-3' | 'complejo-dia' | 'complejo-noche';
export type Tema = 'pileta' | 'parque' | 'perros' | 'casitas';

export type FotoR2 = {
  carpeta: Carpeta;
  archivo: string;
  src: string;
  alt: string;
  tema?: Tema;
  noche?: boolean;
};

type Entrada = [archivo: string, alt: string, extra?: { tema?: Tema; noche?: boolean }];

const wa = (hora: string) => `WhatsApp Image 2026-12-08 at ${hora}.jpeg`;

function carpeta(nombre: Carpeta, entradas: Entrada[]): FotoR2[] {
  return entradas.map(([archivo, alt, extra]) => ({
    carpeta: nombre,
    archivo,
    src: `${R2}/${nombre}/${encodeURIComponent(archivo)}`,
    alt,
    ...extra,
  }));
}

export const FOTOS_CABANA_1 = carpeta('cabana-1', [
  [wa('17.15.21 (1)'), 'Comedor de la Cabaña 1 con mesa de madera, mantel naranja y la puerta al dormitorio'],
  [wa('23.47.46 (1)'), 'Sommier matrimonial con acolchado a rayas y un cuadro de triángulos de colores'],
  [wa('23.47.48'), 'Cama nido con almohadones a rayas junto a la ventana'],
  [wa('17.15.19 (1)'), 'Cocina con alacenas de madera, heladera, microondas y cocina a gas'],
  [wa('23.47.52'), 'Mesa del comedor para cuatro y Smart TV en la pared'],
  [wa('23.47.53'), 'Cocina, comedor y living en un mismo ambiente'],
  [wa('23.47.46'), 'Mesada de la cocina con pava eléctrica, heladera y microondas'],
  [wa('23.47.50'), 'Cocina integrada con estantería de madera y la mesa del comedor'],
  [wa('17.15.20'), 'Dormitorio con sommier, cortinas bordó y aire acondicionado'],
  [wa('23.47.44'), 'Dormitorio con almohadones naranjas y ventana con cortinas bordó'],
  [wa('17.15.18'), 'Parrilla de ladrillo con puertas de madera y bacha, en la galería'],
  [wa('17.15.17'), 'Mesa de picnic de madera en la galería, al sol de la tarde'],
  [wa('17.12.27'), 'La galería de noche, con la parrilla, el farol prendido y guirnaldas', { noche: true }],
  [wa('23.48.06'), 'Sillones naranjas bajo la pérgola de caña, mirando al parque'],
  [wa('23.48.07'), 'Pérgola con mesa blanca, sillones naranjas y hamaca paraguaya'],
  [wa('23.48.08'), 'Sillones naranjas bajo la pérgola, frente a la cabaña'],
  [wa('17.15.22'), 'Frente de la cabaña con pérgola de troncos y portón de alambre'],
]);

export const FOTOS_CABANA_2 = carpeta('cabana-2', [
  [wa('23.48.11'), 'Comedor de la Cabaña 2 con mantel de mandalas y pared verde agua'],
  [wa('23.48.14'), 'Sommier con acolchado a rayas y cuadro de triángulos verdes y violetas'],
  [wa('23.48.12 (1)'), 'Cama nido junto a la pared verde agua y la puerta al dormitorio'],
  [wa('23.48.12'), 'Mesa del comedor y Smart TV en la pared'],
  [wa('23.48.13'), 'Cocina y comedor integrados, con estantería de madera'],
  [wa('23.48.10'), 'Cocina con heladera, microondas y cocina blanca'],
  [wa('23.48.09'), 'Dormitorio con sommier, acolchado fucsia y cortinas grises'],
  [wa('23.47.44 (1)'), 'Baño con venecitas grises, inodoro y bidet'],
  [wa('23.47.47'), 'Lavatorio con espejo de marco de madera'],
  [wa('23.47.55'), 'Ducha con cortina de cuadrados rojos'],
  [wa('23.48.15'), 'Sillones verdes y hamaca paraguaya bajo la pérgola'],
  [wa('23.48.21'), 'Sillones verdes y mesa ratona bajo la pérgola, con la pileta detrás del cerco'],
  [wa('23.48.24'), 'Hamaca paraguaya y sillones verdes mirando al parque y la pileta'],
  [wa('23.48.16'), 'Pérgola con mesa blanca y la pileta al fondo'],
  [wa('23.48.04'), 'Pérgola de caña con sillones naranjas y la galería de la cabaña al fondo'],
  [wa('23.47.56'), 'Pérgola con mesa blanca, sillones y hamaca paraguaya frente al parque'],
  [wa('23.48.07'), 'Pérgola con mesa blanca, sillones naranjas y hamaca paraguaya'],
  [wa('23.48.10 (1)'), 'Frente de la cabaña con un camino de durmientes sobre el ripio'],
  [wa('17.15.18'), 'Parrilla de ladrillo con puertas de madera y bacha, en la galería'],
  [wa('17.12.27'), 'La galería de noche, con la parrilla, el farol prendido y guirnaldas', { noche: true }],
  [wa('23.48.32'), 'Sillones amarillos y hamaca bajo la pérgola, de noche con la lámpara prendida', { noche: true }],
  // Sin usar: 23.47.54 es casi idéntica a 23.47.44 (1).
]);

export const FOTOS_CABANA_3 = carpeta('cabana-3', [
  [wa('23.47.33'), 'Living-comedor de la Cabaña 3 con sofá cama de cuero negro, cortinas rojas y la cocina al fondo'],
  [wa('23.47.35'), 'Sofá cama con almohadones rojos junto a la mesa del comedor'],
  [wa('23.47.36'), 'Mesa larga del comedor con sillas tapizadas y Smart TV'],
  [wa('23.48.30'), 'Dormitorio principal con sommier, respaldo capitoné y cuadro de mariposa'],
  [wa('23.47.37'), 'Cocina con mesada de granito, cocina blanca y heladera'],
  [wa('23.47.37 (1)'), 'Alacena con microondas y la puerta a un dormitorio'],
  [wa('23.47.38'), 'Baño con revestimiento símil mármol, inodoro y bidet'],
  [wa('23.47.39'), 'Lavatorio con espejo en el baño símil mármol'],
  [wa('23.47.42'), 'Galería con mesa, sillones blancos y hamaca roja frente a la cabaña'],
  [wa('23.47.40'), 'Hamaca paraguaya roja bajo la pérgola, con sillones blancos al atardecer'],
  [wa('23.47.43'), 'Hamaca roja y sillones blancos bajo la pérgola'],
  [wa('23.47.43 (1)'), 'Frente de la cabaña con pérgola de troncos y la cochera de ripio'],
  [wa('23.48.32'), 'Sillones amarillos y hamaca bajo la pérgola, de noche con la lámpara prendida', { noche: true }],
  // Sin usar: 23.47.44 (1) es el baño de venecitas de la Cabaña 2 (la 3 tiene un solo baño, el símil mármol).
]);

export const FOTOS_COMPLEJO_DIA = carpeta('complejo-dia', [
  [wa('17.15.25'), 'Pileta con borde blanco y cerco de madera, día de sol', { tema: 'pileta' }],
  [wa('23.48.25 (1)'), 'La pileta al atardecer, con el cielo naranja', { tema: 'pileta' }],
  [wa('17.20.01 (1)'), 'Perra con arnés rojo sentada en el césped, mirando a cámara', { tema: 'perros' }],
  [wa('17.15.23 (1)'), 'Sombrilla de paja con mesa y bancos de madera, y los juegos al fondo', { tema: 'parque' }],
  [wa('23.48.24 (1)'), 'Pileta con reposeras de madera sobre el deck', { tema: 'pileta' }],
  [wa('17.15.27'), 'Perro peludo color miel mirando el parque', { tema: 'perros' }],
  [wa('23.48.31'), 'Carro antiguo y troncos para sentarse en el parque', { tema: 'parque' }],
  [wa('23.48.26'), 'Pileta al atardecer con las palmeras a contraluz', { tema: 'pileta' }],
  [wa('17.15.21'), 'Parque con mesas de picnic y la pileta al fondo', { tema: 'parque' }],
  [wa('17.20.00 (1)'), 'Perro echado entre los sillones verdes de la galería', { tema: 'perros' }],
  [wa('17.15.26 (1)'), 'Sombrillas de paja con bancos bajo las palmeras', { tema: 'parque' }],
  [wa('23.48.27'), 'La pileta vista entre flores amarillas y el cerco de madera', { tema: 'pileta' }],
  [wa('17.15.24'), 'Las cabañas entre los árboles, con el césped al sol', { tema: 'parque' }],
  [wa('17.20.01'), 'Huéspedes charlando en una mesa del parque, al sol', { tema: 'parque' }],
  [wa('17.15.28 (1)'), 'Pileta a contraluz, con el sol entre las palmeras', { tema: 'pileta' }],
  [wa('17.15.26'), 'Parque con guirnalda de luces y los juegos al fondo', { tema: 'parque' }],
  [wa('23.48.29'), 'Agua celeste de la pileta con reposeras al fondo', { tema: 'pileta' }],
  [wa('17.20.03 (2)'), 'Mate, termo y medialunas en la mesa de la galería', { tema: 'casitas' }],
  [wa('17.15.23'), 'Pileta cercada con una palmera y nubes', { tema: 'pileta' }],
  [wa('17.20.00'), 'Perro jugando a morder la manga de un buzo', { tema: 'perros' }],
  [wa('17.15.18 (1)'), 'Pileta detrás del cerco de madera, con una palmerita adelante', { tema: 'pileta' }],
  [wa('23.48.25'), 'Pileta con reposeras alrededor y árboles detrás del cerco', { tema: 'pileta' }],
  [wa('17.15.27 (1)'), 'Galerías de madera de las cabañas, con sol de invierno', { tema: 'casitas' }],
  [wa('23.48.27 (1)'), 'Parque con el cerco de la pileta y sombrillas de paja', { tema: 'parque' }],
  [wa('17.15.25 (1)'), 'Pileta con cerco de madera entre plantas', { tema: 'pileta' }],
  [wa('17.15.28'), 'Pileta con cerco de madera y un poste alto', { tema: 'pileta' }],
  [wa('17.15.22'), 'Frente de una cabaña con pérgola de troncos y portón de alambre', { tema: 'casitas' }],
  [wa('23.47.56'), 'Pérgola con mesa blanca, sillones y hamaca paraguaya frente al parque', { tema: 'casitas' }],
  // Sin usar, son copias exactas: 17.20.02 (= 17.15.26 (1)), 17.20.03 (= 17.15.24),
  // 17.20.03 (1) (= 17.15.25 (1)).
]);

// Todo lo de esta carpeta va al filtro "De noche" (y la pileta, también a "La pileta").
export const FOTOS_COMPLEJO_NOCHE = carpeta('complejo-noche', [
  [wa('17.15.19'), 'Fogón prendido al caer el sol, con el cielo todavía azul'],
  [wa('17.11.25'), 'Quincho de paja iluminado de noche, con mesas de picnic y las hamacas al costado'],
  [wa('17.13.44'), 'Pileta iluminada de noche, vista desde el deck de madera', { tema: 'pileta' }],
  [wa('17.11.29'), 'El parque de noche bajo una guirnalda de luces, con el quincho al fondo'],
  [wa('17.11.35'), 'Asador de campo con brasas, bajo la guirnalda de luces'],
  [wa('17.12.43 (1)'), 'Juegos de plaza con tobogán y hamacas, al anochecer'],
  [wa('17.13.15'), 'Pérgola con farol de mimbre y la pileta iluminada detrás del cerco'],
  [wa('17.11.40'), 'Quincho de paja con luces cálidas y mesas largas de madera'],
  [wa('17.14.01'), 'Pileta con luz azul de noche, entre los árboles', { tema: 'pileta' }],
  [wa('17.11.31'), 'Carro antiguo y troncos bajo la guirnalda de luces, con la pileta al fondo'],
  [wa('17.13.45 (1)'), 'Parrilla de la galería de noche, con guirnalda navideña y farol'],
  [wa('17.13.52'), 'Atrapasueños colgado en la galería, con los juegos al fondo al anochecer'],
  [wa('17.11.38'), 'Mesas de madera bajo el techo de paja del quincho, de noche'],
  [wa('17.14.16'), 'Asador de campo con parrillas redondas, bajo la guirnalda'],
  [wa('17.14.57 (1)'), 'Juegos de plaza de madera al anochecer, con el cielo azul'],
  [wa('17.11.41'), 'El parque iluminado de noche, con sombrillas de paja y el cerco de la pileta'],
  [wa('17.13.45'), 'Pileta iluminada de noche, con el deck de madera y los faroles', { tema: 'pileta' }],
  [wa('17.11.39'), 'Arbolito de Navidad con luces en la galería de una cabaña'],
  [wa('17.20.01 (2)'), 'Un perro descansando en el parque al atardecer', { tema: 'perros' }],
  [wa('17.14.18'), 'Sombrillas de paja en el parque iluminado de noche'],
  [wa('17.14.41'), 'Fogonero de hierro del asador de campo, de noche'],
  [wa('17.13.42'), 'Juegos de madera con tobogán y el quincho iluminado al fondo'],
  [wa('17.14.57'), 'Pérgola con el farol de mimbre encendido, de noche'],
  [wa('17.12.43'), 'Carro antiguo bajo los árboles y la guirnalda de luces'],
  [wa('17.14.12'), 'La pileta iluminada y el deck, de noche', { tema: 'pileta' }],
  [wa('17.11.31 (1)'), 'Guirnalda de luces sobre el parque, con los juegos y el quincho al fondo'],
  [wa('17.12.59'), 'Mesas del quincho con el parque iluminado detrás'],
  [wa('17.14.14'), 'Asador de campo sobre un carro antiguo, bajo las luces'],
  [wa('17.14.26'), 'Mesa de madera con un juego de bloques bajo el quincho'],
  [wa('17.14.00'), 'Parque de noche con la guirnalda de luces y el quincho iluminado'],
  [wa('17.13.38'), 'Arbolito de Navidad junto a la galería, de noche'],
  [wa('17.15.06'), 'Pérgola de noche con la pileta iluminada detrás del cerco'],
  [wa('17.14.11'), 'Carro antiguo, troncos y guirnalda de luces, con la pileta al fondo'],
  [wa('17.14.32'), 'Mesas de picnic bajo el techo de paja, con luz cálida'],
  [wa('17.11.32'), 'Parque de noche con la guirnalda de luces y los juegos al fondo'],
  [wa('17.15.16'), 'Juegos de plaza con hamaca de neumático, al anochecer'],
  [wa('17.14.16 (1)'), 'Arbolito con moño rojo junto al sendero, de noche'],
  [wa('17.14.50'), 'Mesas del quincho con el parque y los juegos al fondo'],
  [wa('17.15.07'), 'Mesa larga con un juego de bloques en el quincho iluminado'],
  [wa('17.12.27'), 'La galería de noche, con la parrilla, el farol prendido y guirnaldas'],
  [wa('23.48.32'), 'Sillones amarillos y hamaca bajo la pérgola, de noche con la lámpara prendida'],
  // Sin usar: "17.11.25 - copia" es el mismo archivo que 17.11.25.
]);

// Para elegir una foto puntual en una sección: fotoR2(FOTOS_COMPLEJO_DIA, '17.15.27').
export function fotoR2(lista: FotoR2[], hora: string): FotoR2 {
  const foto = lista.find((f) => f.archivo === wa(hora));
  if (!foto) throw new Error(`No está la foto ${hora} en la lista.`);
  return foto;
}

// Videos de la carpeta "Baradero" del bucket (los textos de cada uno están en lib/datos.ts).
export function videoR2(archivo: string): string {
  return `${R2}/Baradero/${encodeURIComponent(archivo)}`;
}
