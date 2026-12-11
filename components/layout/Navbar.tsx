'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';

const LINKS = [
  { href: '#casitas', texto: 'Las casitas' },
  { href: '#parque', texto: 'El parque' },
  { href: '#perros', texto: 'Con tu mascota' },
  { href: '#galeria', texto: 'Fotos' },
  { href: '#baradero', texto: 'Baradero' },
  { href: '#llegar', texto: 'Cómo llegar' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-tierra/10 bg-papel/95 backdrop-blur-[2px]">
      <nav aria-label="Principal" className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5">
        <a href="#inicio" className="shrink-0" aria-label="Puesta del Sol, ir al inicio">
          <Image src="/logo-web.png" alt="" width={640} height={404} className="h-12 w-auto" preload />
        </a>

        <ul className="hidden items-center gap-7 text-[0.95rem] font-medium lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="underline-offset-6 decoration-2 decoration-naranja hover:underline">
                {l.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <BotonWhatsApp className="px-4 py-2 text-[0.95rem]">Escribinos</BotonWhatsApp>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-[3px] border-2 border-tierra px-3 py-1.5 font-bold lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          Menú
        </button>
      </nav>

      {abierto && (
        <div id="menu-movil" className="border-t border-tierra/10 bg-papel px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setAbierto(false)}
                  className="block border-b border-dashed border-tierra/15 py-3.5 text-lg font-medium"
                >
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>
          <BotonWhatsApp className="mt-5 w-full" />
        </div>
      )}
    </header>
  );
}
