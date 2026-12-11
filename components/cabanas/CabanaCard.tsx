'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { Bath, BedDouble, Flame, Users } from 'lucide-react';
import type { Cabana } from '@/lib/datos';
import CabanaModal from '@/components/cabanas/CabanaModal';

export default function CabanaCard({ cabana, grande = false }: { cabana: Cabana; grande?: boolean }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const banos = cabana.ambientes.find((a) => a.includes('baño')) ?? '';

  return (
    <article
      className={`bg-papel-2 p-4 sm:p-5 ${grande ? 'md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:p-6' : ''}`}
    >
      <div className={`impresa ${grande ? 'md:-rotate-1' : ''}`}>
        <div className={`relative ${grande ? 'aspect-[4/3]' : 'aspect-[5/4]'}`}>
          <Image
            src={cabana.fotos[0].src}
            alt={cabana.fotos[0].alt}
            fill
            sizes={grande ? '(min-width: 768px) 560px, 100vw' : '(min-width: 768px) 520px, 100vw'}
            className="object-cover"
          />
        </div>
      </div>

      <div className={grande ? 'mt-6 md:mt-0' : 'mt-6'}>
        {cabana.apodo && <p className="font-serif text-xl">{cabana.apodo}</p>}
        <h3 className={`letrero ${grande ? 'text-6xl' : 'text-5xl'}`}>{cabana.nombre}</h3>

        <ul className="mt-4 space-y-2">
          <li className="flex items-center gap-2.5 text-lg font-bold">
            <Users aria-hidden="true" className="size-5 shrink-0 text-teja" />
            {cabana.capacidad}
          </li>
          <li className="flex items-start gap-2.5">
            <BedDouble aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teja" />
            {cabana.id === 3 ? '2 dormitorios: sommier y dos individuales, más sofá cama en el living' : 'Sommier matrimonial y cama nido'}
          </li>
          <li className="flex items-center gap-2.5">
            <Bath aria-hidden="true" className="size-5 shrink-0 text-teja" />
            {banos.charAt(0).toUpperCase() + banos.slice(1)}
          </li>
          <li className="flex items-center gap-2.5">
            <Flame aria-hidden="true" className="size-5 shrink-0 text-teja" />
            Galería y parrilla propias
          </li>
        </ul>

        <p className="mt-4 max-w-[46ch] text-tierra/80">{cabana.resumen}</p>

        <button
          ref={boton}
          type="button"
          onClick={() => dialogo.current?.showModal()}
          className="mt-6 inline-flex items-center rounded-[3px] border-2 border-tierra bg-papel px-5 py-2.5 font-bold transition-colors hover:bg-tierra hover:text-papel"
        >
          Ver detalles y fotos
        </button>
      </div>

      <CabanaModal ref={dialogo} cabana={cabana} onClose={() => boton.current?.focus()} />
    </article>
  );
}
