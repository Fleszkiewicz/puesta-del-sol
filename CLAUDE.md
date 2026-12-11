# CLAUDE.md — Contexto y Guía de Desarrollo para "Puesta del Sol" (Baradero)

## 🎯 Objetivo del Proyecto
Crear una web amigable, descontracturada, viva y familiar para el complejo de 3 cabañas "Puesta del Sol" en Baradero, Provincia de Buenos Aires. 

**Anti-IA Manifesto:**
- CERO estética genérica de plantilla corporativa/hotel boutique (no usar border-radius exagerados de 24px, ni fondos oscuros, ni gradientes neón, ni efectos glassmorphism artificiales).
- Inspiración visual: Álbum de fotos de vacaciones familiares, recuerdos, mates en el parque, asados, perritos jugando, cartelería rústica de pueblo y campo argentino.
- Lenguaje: Español rioplatense descontracturado, cálido, familiar y directo ("Traé el mate, del resto nos encargamos", "Vení con tu mascota", "Tres casitas, cero ruido").

---

## 🛠️ Stack Tecnológico
- **Framework:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide React (para iconos rústicos/naturales).
- **Logo:** `public/logo.png` (original) y `public/logo-web.png` (versión web).
- **Navegación:** Navbar limpia, no intrusiva, menú simple móvil.
- **Interacción:** Modales nativos/React accesibles para ver el detalle específico de cada una de las 3 cabañas, galería con filtros, integración directa con WhatsApp.

---

## 🎨 Paleta de Colores y Tipografía
- **Naranja Identidad:** `#F36F21` (Primario del logo y paredes del complejo). Usar en títulos destacados, botones principales, acentos y detalles.
- **Naranja Terracota:** `#C85A32` (Madera, tejas, ladrillo rústico).
- **Verde Parque:** `#4E8C3B` (Naturaleza, pet-friendly, césped).
- **Celeste Agua:** `#1D9BF0` (Pileta, cielo de Baradero).
- **Fondo Base:** `#FDFBF7` (Blanco papel cálido/crema suave, huyendo del blanco frío o gris genérico) y `#F4EFE6` para bloques/tarjetas.
- **Texto:** `#2B2520` (Marrón tierra oscuro, mucho más cálido que el negro puro).

### Tipografías (Google Fonts en globals.css):
1. **Display Titulares (Estilo "DISFRUTÁ"):** `Playfair Display` o `Cormorant Garamond` (Serif de alto contraste, mayúsculas espaciadas).
2. **Display Acentos (Estilo "El verano"):** `Alfa Slab One` o `Archivo Black` (Slab gruesa, pesada, alegre, en naranja `#F36F21`).
3. **Lectura / UI:** `Plus Jakarta Sans` o `DM Sans` (Limpias, legibles, amigables).

---

## 🏡 Estructura Clave de las Cabañas
El complejo consta de exactamente **3 unidades**:
**Fuente única de datos:** `lib/datos.ts` (cabañas, equipamiento, fotos, WhatsApp, links de Maps). Cambiar datos ahí, no en los componentes.

**Privado de cada cabaña:** galería individual, parrilla individual y cochera semi-cubierta.
**Compartido:** pileta cercada y amplio parque verde (pet friendly).

**Equipamiento base en las 3:** Smart TV con cable y Netflix, Wi-Fi gratis, aire acondicionado frío-calor, estufa/calefacción, ventiladores, ropa de cama, cocina completa, heladera, microondas, pava eléctrica, cafetera, tostadora, vajilla completa e infusiones para el desayuno.

1. **Cabaña 1 (2 a 4 personas):** 1 dormitorio con sommier matrimonial + 1 cama nido (con cama abajo). Cocina, comedor y living integrados. 1 baño completo.
2. **Cabaña 2 (2 a 4 personas):** Idéntica a la Cabaña 1 en distribución, capacidad y equipamiento. Solo cambia la ambientación/color.
3. **Cabaña 3, la más moderna y amplia (2 a 6 personas):** 2 dormitorios y 1 baño. Dormitorio principal con sommier matrimonial; segundo dormitorio (más chico) con dos camas individuales; cocina, comedor y living en un mismo ambiente, con sofá cama + colchón extra abajo.

**Requisito de Modal:**
Cada cabaña tiene su botón "Ver detalles y fotos" que abre un `<dialog>` nativo con:
- Capacidad exacta y distribución de camas.
- Equipamiento (lista de arriba) + exterior privado.
- Botón de WhatsApp pre-armado con nombre y capacidad: `"¡Hola Puesta del Sol! Quería consultar disponibilidad para la Cabaña 3 (2 a 6 personas)..."`

**Contacto y ubicación:** WhatsApp 3329 57-4243 (`wa.me/5493329574243`). Google Maps: "Cabañas en Baradero Puesta del Sol" (-33.8183447, -59.5307165).

---

## 🐶 Características Especiales
- **100% Pet Friendly:** Destacar que los perritos son parte de la familia y tienen todo el parque para disfrutar.
- **Espacios Comunes:** Gran pileta cercada con madera (seguridad para chicos/mascotas), quincho con parrilla grande, sector de fogón nocturno, hamacas paraguayas, juegos de plaza infantiles (tobogán, hamacas), cocheras.
- **Sección Comunidad:** Collage descontracturado tipo fotos impresas / Polaroid de clientes reales, perritos, asados, mates y reseñas auténticas.

---

## 🚀 Comandos y Tareas de Claude Code
- Componentes, por carpeta:
  - `components/secciones/`: una por sección de la home, en el orden de `app/page.tsx` (Hero, Cabanas, Parque, PetFriendly, Galeria, Comunidad, Baradero, ComoLlegar).
  - `components/cabanas/`: tarjeta y modal de cada cabaña (`CabanaCard`, `CabanaModal`).
  - `components/ui/`: piezas reutilizables (`BotonWhatsApp`, `Icono`, `Visor`).
  - `components/layout/`: lo que envuelve la página (`Navbar`).
  - Importar siempre con alias: `@/components/ui/BotonWhatsApp`.
- Para compilar/probar: `npm run dev` / `npm run build`
- Guardar assets: El logo original está en `public/logo.png` (2048px, fondo transparente); la versión web recortada es `public/logo-web.png` y el favicon `app/icon.png`.
- Fotos: las de cabañas, galería, perros y comunidad vienen del bucket de Cloudflare R2 (carpetas `cabana-1`, `cabana-2`, `cabana-3`, `complejo-dia`, `complejo-noche`), inventariadas a mano en `lib/media.ts` con su `alt`. La base es `NEXT_PUBLIC_R2_URL` (también va en el hosting); `next.config.ts` habilita ese dominio. Para sumar una foto: subirla al bucket y agregar su línea en `lib/media.ts`. Ya no hay fotos locales: todas salen del bucket.
- Videos de la sección Baradero: carpeta `Baradero/` del bucket; títulos y textos en `BARADERO_VIDEOS` de `lib/datos.ts`. Arrancan solos y sin sonido cuando la sección entra en pantalla (no con "reducir movimiento").
- Nunca inventar reseñas: la sección Comunidad enlaza a las reseñas reales de Google.