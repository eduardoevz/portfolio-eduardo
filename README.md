# Portafolio · Eduardo Velásquez

Portafolio web de Eduardo Velásquez (Managua, Nicaragua): apps web y móviles, publicidad y marketing digital, edición de video y sistemas automatizados.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger y Lenis para animación y scroll suave
- Three.js / React Three Fiber para el núcleo 3D de la portada y la animación por scroll
- Español por defecto con selector ES/EN

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Dónde editar

- Textos, proyectos y enlaces (ES/EN): `lib/content.ts`
- Enlace de agenda (Calendly u otro): `BOOKING_URL` en `lib/content.ts`
- Imágenes y videos: `public/media/`
- Videos, posters y capturas de cada proyecto: `public/media/projects/{ciryn,nexora,agroeco,financewise,cora,volcanic}/`
- Anclas estables de proyectos: `#ciryn`, `#nexora`, `#agroeco`, `#financewise`, `#cora`, `#volcanic`
- Formas de la animación por scroll: `lib/morphShapes.ts`

## Notas

- El formulario de contacto abre Gmail con el mensaje listo; no envía por servidor.
- Con "reducir movimiento" activado en el sistema, se omiten la animación por scroll y las transiciones del carrusel.
- Los carruseles de proyectos no avanzan solos. El video se pausa al salir de su diapositiva.
