import { CABANAS } from '@/lib/datos';
import CabanaCard from '@/components/cabanas/CabanaCard';

export default function Cabanas() {
  return (
    <section id="casitas" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-2xl">
        <h2 className="font-slab text-[clamp(2.3rem,5vw,3.5rem)] leading-none">Las Cabañas</h2>
        <p className="mt-5 text-lg">
          No buscamos lujos innecesarios, sino esa calidez de casa de campo donde todo funciona, tenés tu propio espacio al aire libre y el parque invita a quedarse.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
        {CABANAS.map((c) => (
          <CabanaCard key={c.id} cabana={c} grande={c.id === 3} />
        ))}
      </div>
    </section>
  );
}
