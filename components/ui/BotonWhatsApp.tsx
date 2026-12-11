import { MessageCircle } from 'lucide-react';
import { waLink, MENSAJE_GENERAL } from '@/lib/datos';

type Props = {
  mensaje?: string;
  children?: React.ReactNode;
  className?: string;
};

// Botón principal: naranja con texto tierra (contraste AA; el blanco sobre este naranja no llega).
export default function BotonWhatsApp({ mensaje = MENSAJE_GENERAL, children, className = '' }: Props) {
  return (
    <a
      href={waLink(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-[3px] border-2 border-tierra bg-naranja px-5 py-3 font-bold text-tierra shadow-[3px_3px_0_var(--color-tierra)] transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-tierra)] active:translate-y-px active:shadow-[1px_1px_0_var(--color-tierra)] ${className}`}
    >
      <MessageCircle aria-hidden="true" className="size-5" strokeWidth={2.25} />
      {children ?? 'Consultar por WhatsApp'}
    </a>
  );
}
