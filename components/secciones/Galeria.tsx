'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { GALERIA, type Categoria } from '@/lib/datos';
import Visor from '@/components/ui/Visor';

type Filtro = { valor: Categoria | 'todo'; texto: string };

const TODOS_LOS_FILTROS: Filtro[] = [
  { valor: 'todo', texto: 'Todo' },
  { valor: 'casitas', texto: 'Las casitas' },
  { valor: 'pileta', texto: 'La pileta' },
  { valor: 'parque', texto: 'El parque' },
  { valor: 'perros', texto: 'Mascotas' },
  { valor: 'noche', texto: 'De noche' },
];

// Un filtro sin fotos (por ejemplo, si la carpeta de noche está vacía) no se muestra.
const FILTROS = TODOS_LOS_FILTROS.filter(
  (f) => f.valor === 'todo' || GALERIA.some((g) => g.cats.includes(f.valor as Categoria)),
);

export default function Galeria() {
  const [filtro, setFiltro] = useState<Categoria | 'todo'>('todo');
  const [abierta, setAbierta] = useState(0);
  const dialogo = useRef<HTMLDialogElement>(null);
  const ultimoBoton = useRef<HTMLButtonElement | null>(null);

  const [todas, setTodas] = useState(false);

  const fotos = filtro === 'todo' ? GALERIA : GALERIA.filter((f) => f.cats.includes(filtro));
  const visibles = todas ? fotos : fotos.slice(0, 12);

  return (
    <section id="galeria" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2 className="font-slab text-[clamp(2.3rem,5vw,3.5rem)] leading-none">Fotos sin filtro</h2>
      <p className="mt-4 max-w-[60ch] text-lg">Sacadas en el complejo y adentro de cada casita. Tocá una para verla grande.</p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar fotos">
        {FILTROS.map((f) => (
          <button
            key={f.valor}
            type="button"
            aria-pressed={filtro === f.valor}
            onClick={() => {
              setFiltro(f.valor);
              setTodas(false);
            }}
            className="rounded-[3px] border-2 border-tierra px-4 py-1.5 font-bold aria-pressed:bg-tierra aria-pressed:text-papel"
          >
            {f.texto}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {fotos.length} fotos
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {visibles.map((f, i) => (
          <li key={f.src}>
            <button
              type="button"
              className="relative block aspect-[4/5] w-full overflow-hidden rounded-[2px]"
              aria-label={`Ver grande: ${f.alt}`}
              onClick={(e) => {
                ultimoBoton.current = e.currentTarget;
                setAbierta(i);
                dialogo.current?.showModal();
              }}
            >
              <Image
                src={f.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      {fotos.length > 12 && (
        <button
          type="button"
          onClick={() => setTodas((v) => !v)}
          aria-expanded={todas}
          className="mt-8 rounded-[3px] border-2 border-tierra bg-papel px-5 py-2.5 font-bold transition-colors hover:bg-tierra hover:text-papel"
        >
          {todas ? 'Mostrar menos' : `Ver las ${fotos.length} fotos`}
        </button>
      )}

      <dialog
        ref={dialogo}
        className="modal"
        aria-label="Foto ampliada"
        onClose={() => ultimoBoton.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="relative h-full md:h-[min(85dvh,52rem)]">
          <Visor
            fotos={fotos}
            indice={Math.min(abierta, fotos.length - 1)}
            onCambiar={setAbierta}
            sizes="100vw"
            className="h-full [&_img]:object-contain"
          />
          <form method="dialog" className="absolute right-3 top-3">
            <button
              type="submit"
              aria-label="Cerrar"
              className="grid size-11 place-items-center rounded-full border-2 border-tierra bg-papel"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </form>
        </div>
      </dialog>
    </section>
  );
}
