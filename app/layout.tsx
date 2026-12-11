import type { Metadata } from "next";
import { Alfa_Slab_One, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const alfa = Alfa_Slab_One({
  variable: "--font-alfa",
  weight: "400",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["600"],
  subsets: ["latin"],
});

const dm = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Puesta del Sol, cabañas en Baradero con pileta y parque",
  description:
    "Tres cabañas en Baradero, provincia de Buenos Aires, con pileta cercada, parque, parrilla propia y lugar para tu perro. Traé el mate, del resto nos encargamos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${alfa.variable} ${cormorant.variable} ${dm.variable} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
