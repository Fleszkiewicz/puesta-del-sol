import Image from 'next/image';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';
import { FOTOS_CABANA_2, FOTOS_COMPLEJO_DIA, fotoR2 } from '@/lib/media';

const pileta = fotoR2(FOTOS_COMPLEJO_DIA, '17.15.25');
const galeria = fotoR2(FOTOS_CABANA_2, '23.48.21');

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-10 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-12 lg:pt-20">
        <div>
          <p className="font-serif text-2xl uppercase tracking-[0.32em] text-tierra/80 md:text-3xl">Vení a desconectar</p>
          <h1 className="letrero mt-3 text-[clamp(3.1rem,9vw,6.6rem)]">
            Cabañas
            <br />
            Puesta del sol
            <span className=" block font-serif text-[0.6em] font-bold italic normal-case tracking-normal text-teja [text-shadow:none]">
              en Baradero
            </span>
          </h1>
          <p className="mt-7 max-w-[34ch] text-xl leading-snug md:text-[1.4rem] font-bold">
            Donde el único plan es descansar.
          </p>
          <p className="mt-3 max-w-[52ch] text-tierra/80">

            Rodeados de naturaleza en un pueblo de pocos habitantes. Vení a disfrutar del silencio, el parque, la pileta y tus días sin reloj.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BotonWhatsApp />
            <a href="#casitas" className="font-bold underline decoration-naranja decoration-2 underline-offset-6">
              Ver Cabañas
            </a>
          </div>
        </div>

        {/* El álbum: dos fotos apoyadas, una arriba de la otra */}
        <div className="relative mx-auto w-full max-w-md pb-10 lg:max-w-none">
          <div
            className="impresa absolute -right-2 top-6 w-[58%] rotate-[5deg] sm:-right-6"
            aria-hidden="true"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={pileta.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 280px, 55vw"
                className="object-cover"
              />
            </div>
          </div>
          <figure className="polaroid cinta apoyar relative w-[78%]" style={{ '--giro': '-3deg' } as React.CSSProperties}>
            <div className="relative aspect-[3/4]">
              <Image
                src={galeria.src}
                alt={galeria.alt}
                fill
                preload
                sizes="(min-width: 1024px) 380px, 75vw"
                className="object-cover"
              />
            </div>
            <figcaption className="py-3 text-center font-serif text-xl">La galería, en verano</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
