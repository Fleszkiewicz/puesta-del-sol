'use client';

import { forwardRef, useState } from 'react';
import { BedDouble, House, Users, X } from 'lucide-react';
import { EQUIPAMIENTO, EXTERIOR_PRIVADO, mensajeCabana, type Cabana } from '@/lib/datos';
import Icono from '@/components/ui/Icono';
import Visor from '@/components/ui/Visor';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';

type Props = { cabana: Cabana; onClose: () => void };

const CabanaModal = forwardRef<HTMLDialogElement, Props>(function CabanaModal({ cabana, onClose }, ref) {
  const [foto, setFoto] = useState(0);
  const tituloId = `cabana-${cabana.id}-titulo`;

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={tituloId}
      onClose={onClose}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera de la caja) cierra
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="flex h-full flex-col md:grid md:h-[min(48rem,calc(100dvh-2rem))] md:grid-cols-[0.95fr_1.05fr] md:grid-rows-[minmax(0,1fr)]">
        <Visor
          fotos={cabana.fotos}
          indice={foto}
          onCambiar={setFoto}
          sizes="(min-width: 768px) 480px, 100vw"
          className="aspect-[4/3] shrink-0 md:aspect-auto md:h-full"
        />

        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-6 pb-6 pt-6 md:px-8 md:pt-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                {cabana.apodo && <p className="font-serif text-xl">{cabana.apodo}</p>}
                <h2 id={tituloId} className="letrero text-5xl">
                  {cabana.nombre}
                </h2>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Cerrar"
                  className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-tierra bg-papel hover:bg-papel-2"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </form>
            </div>

            <p className="mt-4 inline-flex items-center gap-2 text-lg font-bold">
              <Users aria-hidden="true" className="size-5 text-teja" />
              {cabana.capacidad}
            </p>
            <p className="mt-2 max-w-[52ch] text-tierra/85">{cabana.resumen}</p>

            <div className="mt-7 grid gap-7 sm:grid-cols-2">
              <section>
                <h3 className="flex items-center gap-2 font-bold">
                  <BedDouble aria-hidden="true" className="size-5 text-teja" />
                  Cómo se duerme
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {cabana.camas.map((c) => (
                    <li key={c} className="border-l-2 border-naranja pl-3 leading-snug">
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="flex items-center gap-2 font-bold">
                  <House aria-hidden="true" className="size-5 text-teja" />
                  Ambientes
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {cabana.ambientes.map((a) => (
                    <li key={a} className="border-l-2 border-naranja pl-3 leading-snug">
                      {a}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="mt-7">
              <h3 className="font-bold">Afuera, solo para ustedes</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {EXTERIOR_PRIVADO.map((e) => (
                  <li
                    key={e.texto}
                    className="inline-flex items-center gap-2 rounded-[2px] bg-papel-2 px-3 py-1.5 text-[0.95rem] font-medium"
                  >
                    <Icono nombre={e.icono} className="size-4 text-teja" />
                    {e.texto}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[0.95rem] text-tierra/75">La pileta y el parque se comparten con las otras dos cabañas.</p>
            </section>

            <section className="mt-7">
              <h3 className="font-bold">Qué hay adentro</h3>
              <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                {EQUIPAMIENTO.map((e) => (
                  <li key={e.texto} className="flex items-center gap-2.5">
                    <Icono nombre={e.icono} className="size-[1.1rem] shrink-0 text-tierra/70" />
                    {e.texto}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="border-t-2 border-dashed border-tierra/20 bg-papel px-6 py-4 md:px-8">
            <BotonWhatsApp mensaje={mensajeCabana(cabana)} className="w-full">
              Consultar por la {cabana.nombre}
            </BotonWhatsApp>
          </div>
        </div>
      </div>
    </dialog>
  );
});

export default CabanaModal;
