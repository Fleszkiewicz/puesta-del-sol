'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Foto } from '@/lib/datos';

type Props = {
  fotos: Foto[];
  indice: number;
  onCambiar: (i: number) => void;
  sizes: string;
  className?: string;
};

// Visor de fotos con flechas y teclado (← →). Lo usan el modal de cada cabaña y la galería.
export default function Visor({ fotos, indice, onCambiar, sizes, className = '' }: Props) {
  const total = fotos.length;
  const ir = (paso: number) => onCambiar((indice + paso + total) % total);
  const foto = fotos[indice];

  return (
    <div
      className={`relative bg-tierra ${className}`}
      role="group"
      aria-roledescription="carrusel"
      aria-label="Fotos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') ir(-1);
        if (e.key === 'ArrowRight') ir(1);
      }}
    >
      <Image key={foto.src} src={foto.src} alt={foto.alt} fill sizes={sizes} className="object-cover" />

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => ir(-1)}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-tierra bg-papel"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => ir(1)}
            aria-label="Foto siguiente"
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-tierra bg-papel"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
          <p
            className="absolute bottom-3 left-3 rounded-[2px] bg-papel px-2 py-0.5 text-sm font-bold"
            aria-live="polite"
          >
            {indice + 1} de {total}
          </p>
        </>
      )}
    </div>
  );
}
