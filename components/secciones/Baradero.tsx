'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BARADERO_INTRO, BARADERO_VIDEOS } from '@/lib/datos';

const boton =
  'grid size-11 place-items-center rounded-full border-2 border-tierra bg-papel text-tierra';

// Los videos arrancan solos y sin sonido cuando la sección entra en pantalla (así no se bajan
// si nadie llega hasta acá). Con "reducir movimiento" activado, esperan a que toquen play.
export default function Baradero() {
  const [indice, setIndice] = useState(0);
  const [enPantalla, setEnPantalla] = useState(false);
  // null = nadie tocó nada todavía: se reproduce solo, salvo con "reducir movimiento".
  const [eleccion, setEleccion] = useState<'play' | 'pausa' | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [sonido, setSonido] = useState(false);
  const seccion = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const total = BARADERO_VIDEOS.length;
  const actual = BARADERO_VIDEOS[indice];
  const ir = (paso: number) => setIndice((i) => (i + paso + total) % total);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setEnPantalla(e.isIntersecting), { threshold: 0.35 });
    if (seccion.current) obs.observe(seccion.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const quiere = eleccion ? eleccion === 'play' : !reducir;
    if (enPantalla && quiere) v.play().catch(() => { });
    else v.pause();
  }, [enPantalla, eleccion, indice]);

  return (
    <section ref={seccion} id="baradero" className="bg-pileta-claro text-tierra">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div>
          <p className="font-serif text-2xl uppercase tracking-[0.32em]">El pueblo</p>
          <h2 className="mt-3 font-slab text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.95]">Descubrí Baradero</h2>
          <p className="mt-6 max-w-[42ch] text-[1.25rem] font-bold leading-snug">{BARADERO_INTRO.bajada}</p>
          <p className="mt-3 max-w-[50ch] text-lg">{BARADERO_INTRO.texto}</p>
          <ul className="mt-6 max-w-[50ch] space-y-3">
            {BARADERO_INTRO.puntos.map((p) => (
              <li key={p.titulo} className="border-l-[3px] border-tierra pl-3">
                <strong className="font-bold">{p.titulo}:</strong> {p.texto}
              </li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-[26rem]" role="group" aria-roledescription="carrusel" aria-label="Videos de Baradero">
          <div className="impresa -rotate-[0.8deg]">
            <div className="relative aspect-[4/5] overflow-hidden bg-tierra [container-type:size]">
              <video
                key={actual.src}
                ref={video}
                src={actual.src}
                muted={!sonido}
                loop
                playsInline
                preload={enPantalla ? 'auto' : 'none'}
                aria-label={`Video: ${actual.titulo}`}
                onPlay={() => setReproduciendo(true)}
                onPause={() => setReproduciendo(false)}
                className={
                  actual.girar
                    ? 'absolute left-1/2 top-1/2 h-[100cqw] w-[100cqh] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover'
                    : 'absolute inset-0 size-full object-cover'
                }
              />

              <button type="button" onClick={() => ir(-1)} aria-label="Video anterior" className={`${boton} absolute left-3 top-1/2 -translate-y-1/2`}>
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => ir(1)} aria-label="Video siguiente" className={`${boton} absolute right-3 top-1/2 -translate-y-1/2`}>
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEleccion(reproduciendo ? 'pausa' : 'play')}
                  aria-label={reproduciendo ? 'Pausar video' : 'Reproducir video'}
                  className={boton}
                >
                  {reproduciendo ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
                </button>
                <span className="rounded-[2px] bg-papel px-2 py-0.5 text-sm font-bold">
                  {indice + 1} de {total}
                </span>
                <button
                  type="button"
                  onClick={() => setSonido((s) => !s)}
                  aria-label={sonido ? 'Silenciar' : 'Activar sonido'}
                  aria-pressed={sonido}
                  className={boton}
                >
                  {sonido ? <Volume2 aria-hidden="true" className="size-5" /> : <VolumeX aria-hidden="true" className="size-5" />}
                </button>
              </div>
            </div>
          </div>

          <figcaption aria-live="polite">
            <h3 className="mt-5 font-slab text-2xl">{actual.titulo}</h3>
            <p className="mt-1.5 max-w-[46ch] text-lg">{actual.texto}</p>
            {actual.credito && (
              <p className="mt-2 text-sm font-semibold">
                <a
                  href={actual.credito.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-tierra/40 decoration-2 underline-offset-4 hover:decoration-tierra"
                >
                  {actual.credito.texto}
                </a>
              </p>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
