import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/secciones/Hero';
import Cabanas from '@/components/secciones/Cabanas';
import Parque from '@/components/secciones/Parque';
import PetFriendly from '@/components/secciones/PetFriendly';
import Galeria from '@/components/secciones/Galeria';
import Comunidad from '@/components/secciones/Comunidad';
import Baradero from '@/components/secciones/Baradero';
import ComoLlegar from '@/components/secciones/ComoLlegar';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Cabanas />
        <Parque />
        <PetFriendly />
        <Galeria />
        <Comunidad />
        <Baradero />
        <ComoLlegar />
        <Footer />
      </main>
    </>
  );
}
