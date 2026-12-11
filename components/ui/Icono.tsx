import {
  Bed,
  Car,
  Coffee,
  CookingPot,
  Fan,
  Flame,
  Heater,
  Leaf,
  Microwave,
  Refrigerator,
  Sandwich,
  Snowflake,
  Sun,
  Tv,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from 'lucide-react';

const ICONOS: Record<string, LucideIcon> = {
  tv: Tv,
  wifi: Wifi,
  aire: Snowflake,
  estufa: Heater,
  ventilador: Fan,
  cama: Bed,
  cocina: CookingPot,
  heladera: Refrigerator,
  microondas: Microwave,
  cafe: Coffee,
  tostadora: Sandwich,
  vajilla: UtensilsCrossed,
  infusiones: Leaf,
  galeria: Sun,
  parrilla: Flame,
  cochera: Car,
};

export default function Icono({ nombre, className }: { nombre: string; className?: string }) {
  const I = ICONOS[nombre] ?? Leaf;
  return <I aria-hidden="true" className={className} strokeWidth={1.75} />;
}
