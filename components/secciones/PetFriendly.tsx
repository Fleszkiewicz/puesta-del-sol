import Image from 'next/image';
import { PawPrint } from 'lucide-react';
import { FOTOS_COMPLEJO_DIA as DIA, fotoR2 } from '@/lib/media';

// Para sumar un perro: una línea más acá (foto del bucket + epígrafe + inclinación).
const PERROS = [
  { foto: fotoR2(DIA, '17.20.01 (1)'), texto: 'Todo esto para correr', giro: '-3deg' },
  { foto: fotoR2(DIA, '17.20.00'), texto: 'Siempre listo para jugar', giro: '2.5deg' },
];

// Fondo verde claro con texto tierra.
export default function PetFriendly() {
  return (
    <section id="perros" className="bg-parque-claro text-tierra">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:py-24">
        <div>
          <PawPrint aria-hidden="true" className="size-14" strokeWidth={1.5} />
          <h2 className="mt-4 font-slab text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.95]">Somos PetFriendly!</h2>
          <p className="mt-6 max-w-[42ch] text-[1.2rem] font-bold leading-snug">
          </p>
          <p className="mt-6 max-w-[42ch] text-[1.2rem]  leading-snug">
            Sabemos que son parte de la familia y acá son bienvenidas. Tienen parque de sobra para disfrutar al aire libre, siempre cuidando el lugar y respetando la tranquilidad de los demás huéspedes para que todos descansen igual de bien.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6">
          {PERROS.map(({ foto, texto, giro }, i) => (
            <li key={foto.src} className={i % 2 === 1 ? 'mt-10' : ''}>
              <figure className="polaroid text-tierra" style={{ transform: `rotate(${giro})` }}>
                <div className="relative aspect-[3/4]">
                  <Image src={foto.src} alt={foto.alt} fill sizes="(min-width: 768px) 280px, 45vw" className="object-cover" />
                </div>
                <figcaption className="py-2.5 text-center font-serif text-lg leading-tight md:text-xl">{texto}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
