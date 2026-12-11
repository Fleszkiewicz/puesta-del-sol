import Image from 'next/image';
import { FOTOS_COMPLEJO_DIA as DIA, FOTOS_COMPLEJO_NOCHE as NOCHE, fotoR2 } from '@/lib/media';

// Solo src y alt; el texto de cada lugar está abajo.
const foto = (...args: Parameters<typeof fotoR2>) => {
  const { src, alt } = fotoR2(...args);
  return { src, alt };
};

const LUGARES = [
  {
    titulo: 'La pileta',
    texto: 'Cercada con madera y con portón, para disfrutarla tranquilos. Tiene deck, reposeras y ducha.',
    ...foto(DIA, '23.48.24 (1)'),
    clase: 'md:col-span-4',
    aspecto: 'aspect-[4/3]',
  },
  {
    titulo: 'El quincho',
    texto: 'Techo de paja y mesas largas, para compartir la comida al aire libre.',
    ...foto(NOCHE, '17.11.25'),
    clase: 'md:col-span-2',
    aspecto: 'aspect-[3/4]',
  },
  {
    titulo: 'El asador de campo',
    texto: 'Armado sobre un carro viejo. Para cuando el asado es para muchos.',
    ...foto(NOCHE, '17.11.35'),
    clase: 'md:col-span-2',
    aspecto: 'aspect-[3/4]',
  },
  {
    titulo: 'El fogón',
    texto: 'Se prende cuando baja el sol, acompañando con cerveza o mates.',
    ...foto(NOCHE, '17.15.19'),
    clase: 'md:col-span-2',
    aspecto: 'aspect-[3/4]',
  },
  {
    titulo: 'Los juegos',
    texto: 'Tobogán, hamacas y puente de madera, para que los chicos no se aburran.',
    ...foto(NOCHE, '17.14.57 (1)'),
    clase: 'md:col-span-2',
    aspecto: 'aspect-[3/4]',
  },
];

export default function Parque() {
  return (
    <section id="parque" className="border-y-2 border-dashed border-tierra/15 bg-papel-2">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-6  md:items-end">
          <h2 className="font-slab text-[clamp(2.3rem,5vw,3.5rem)] leading-none">El parque es de todos</h2>
          <p className="max-w-[70ch] text-lg">
            Un parque amplio y arbolado pensado para descansar, desconectar de la rutina y compartir buenos momentos al aire libre.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-6">
          {LUGARES.map((l, i) => (
            <li key={l.titulo} className={l.clase}>
              <div className={`impresa ${i % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]'}`}>
                <div className={`relative ${l.aspecto}`}>
                  <Image
                    src={l.src}
                    alt={l.alt}
                    fill
                    sizes={i === 0 ? '(min-width: 768px) 720px, 100vw' : '(min-width: 768px) 360px, 100vw'}
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="mt-5 font-slab text-2xl">{l.titulo}</h3>
              <p className="mt-1.5 max-w-[42ch]">{l.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
