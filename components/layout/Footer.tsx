import Image from 'next/image';
import { BiLogoWhatsapp, BiLogoInstagram, BiLogoFacebook, BiLogoGmail } from 'react-icons/bi';
import { EMAIL, FACEBOOK, INSTAGRAM, TELEFONO_VISIBLE, WHATSAPP } from '@/lib/datos';

// Datos de contacto y redes: se cambian en lib/datos.ts.
const CONTACTOS = [
  { Logo: BiLogoFacebook, texto: FACEBOOK.usuario, href: FACEBOOK.url, red: 'Facebook', externo: true },
  { Logo: BiLogoInstagram, texto: INSTAGRAM.usuario, href: INSTAGRAM.url, red: 'Instagram', externo: true },
  // Abre la ventana de "Redactar" de Gmail en el navegador: el mailto: no hace nada si la compu no tiene un programa de correo configurado.
  { Logo: BiLogoGmail, texto: EMAIL, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`, red: 'Gmail', externo: true },
  { Logo: BiLogoWhatsapp, texto: TELEFONO_VISIBLE, href: `https://wa.me/${WHATSAPP}`, red: 'WhatsApp', externo: true },
];

export default function Footer() {
  return (
    <footer className="bg-tierra/95 text-papel">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <Image src="/logo-web.png" alt="Puesta del Sol" width={640} height={404} className="h-14 w-auto" />
          <p className="font-slab text-2xl text-papel-2 [-webkit-text-stroke:0.5px_#F36F21]">Te espera !</p>
        </div>
        <div className="text-papel/50">
          <p className="text-[13px]">Cabañas en Baradero, provincia de Buenos Aires, Argentina.</p>
          <ul className="mt-3 flex items-center gap-3">
            {CONTACTOS.map(({ Logo, texto, href, red, externo }) => (
              <li key={red}>
                <a
                  href={href}
                  aria-label={`${red}: ${texto}`}
                  title={texto}
                  {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex size-11 items-center justify-center rounded-full border-2 border-papel/10 text-papel/80 transition-colors hover:border-naranja hover:bg-naranja hover:text-papel"
                >
                  <Logo aria-hidden="true" className="text-[20px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
