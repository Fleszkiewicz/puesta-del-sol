import Image from 'next/image';
import { Star } from 'lucide-react';
import { RESENAS_CANTIDAD, RESENAS_URL } from '@/lib/datos';
import { FOTOS_COMPLEJO_DIA as DIA, fotoR2 } from '@/lib/media';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';

// TODO: sumar más fotos de huéspedes (con permiso) y reseñas reales copiadas de Google.
const RECUERDOS = [
  { src: fotoR2(DIA, '17.20.03 (2)').src, texto: 'El mate de la mañana', giro: '-4deg', clase: 'md:mt-6' },
  { src: fotoR2(DIA, '17.15.27').src, texto: 'Cuatro patas, cero apuro', giro: '3deg', clase: '' },
  { src: fotoR2(DIA, '17.20.01').src, texto: 'Sobremesa al sol', giro: '-2deg', clase: 'md:mt-10' },
  { src: fotoR2(DIA, '17.20.00 (1)').src, texto: 'Siesta en la galería', giro: '4deg', clase: 'md:mt-2' },
];

export default function Comunidad() {
  return (
    <section id="comunidad" className="overflow-hidden border-t-2 border-dashed border-tierra/15 bg-papel-2">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-slab text-[clamp(2.3rem,5vw,3.5rem)] leading-none">Los que ya vinieron</h2>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
              <span className="flex text-naranja" role="img" aria-label="5 estrellas">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} aria-hidden="true" className="size-6 fill-current stroke-teja" />
                ))}
              </span>
              <strong className="font-bold">Más de {RESENAS_CANTIDAD} reseñas reales en Google</strong>
            </p>
            <p className="mt-3 text-lg">
              Las escriben los huéspedes, no nosotros, pasá a leerlas.
            </p>
          </div>
          <a
            href={RESENAS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-[3px] border-2 border-tierra bg-papel px-5 py-2.5 font-bold transition-colors hover:bg-tierra hover:text-papel md:self-end"
          >
            <Star aria-hidden="true" className="size-5" />
            Leer las reseñas en Google
          </a>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
          {RECUERDOS.map((r) => (
            <li key={r.src} className={r.clase}>
              <figure className="polaroid" style={{ transform: `rotate(${r.giro})` }}>
                <div className="relative aspect-square">
                  <Image src={r.src} alt="" fill sizes="(min-width: 768px) 260px, 45vw" className="object-cover" />
                </div>
                <figcaption className="py-2.5 text-center font-serif text-lg leading-tight md:text-xl">{r.texto}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-start gap-4 border-t-2 border-dashed border-tierra/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-lg">
            ¿Ya viniste? Envianos la mejor foto que tengas de tu estadía y la agregamos a la Web!
          </p>
          <BotonWhatsApp mensaje="¡Hola Puesta del Sol! Les mando una foto de cuando estuvimos ahí...">
            Mandar mi foto
          </BotonWhatsApp>
        </div>
      </div>
    </section>
  );
}
