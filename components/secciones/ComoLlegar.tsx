import { MapPin, Phone } from 'lucide-react';
import { MAPA_EMBED, MAPS_URL, TELEFONO_VISIBLE } from '@/lib/datos';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';


export default function ComoLlegar() {
  return (
    <>
      <section id="llegar" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <p className="font-serif text-2xl uppercase tracking-[0.32em] text-tierra/80">Baradero</p>
            <h2 className="mt-2 font-slab text-[clamp(2.3rem,5vw,3.5rem)] leading-none">Cómo llegar</h2>
            <p className="mt-5 max-w-[42ch] text-lg">
              Abrí el mapa y dejá que el GPS haga lo suyo. Si te perdés, escribinos y te guiamos.
            </p>
            <ul className="mt-7 space-y-3">
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-bold underline decoration-naranja decoration-1.5 underline-offset-6"
                >
                  <MapPin aria-hidden="true" className="size-5 text-teja" />
                  Abrir en Google Maps
                </a>
              </li>
              <li>
                <a
                  href="tel:+543329574243"
                  className="inline-flex items-center gap-2.5 font-bold underline decoration-naranja decoration-1.5 underline-offset-6"
                >
                  <Phone aria-hidden="true" className="size-5 text-teja" />
                  {TELEFONO_VISIBLE}
                </a>
              </li>
            </ul>
            <BotonWhatsApp className="mt-8" />
          </div>
          <div className="impresa rotate-[0.6deg]">
            <iframe
              src={MAPA_EMBED}
              title="Mapa de Puesta del Sol en Baradero"
              className="block aspect-[4/3] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>


    </>
  );
}
