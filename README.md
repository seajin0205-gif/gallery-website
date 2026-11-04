# AURA — Interactive Digital Gallery

A spatial gallery website that presents paintings and sculpture at walking pace — not as a thumbnail grid, but as works on a wall you move through.

## Routes

| Path | Page |
| --- | --- |
| `/` | Lobby / gallery exterior |
| `/gallery` | Spatial exhibition wall |
| `/artwork/[slug]` | Catalog, zoom viewer, virtual wall, walkable 3D hall |
| `/case-study` | Design case study (English) |

## Stack

- [Next.js](https://nextjs.org) (App Router)
- React 19, TypeScript, Tailwind CSS 4
- Three.js via React Three Fiber (walkable hall)
- Framer Motion

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Project structure

```
app/                      /, /gallery, /artwork/[slug], /case-study
components/               lobby, gallery wall, shared chrome
                          (Hero, GalleryAbout, GalleryWall, SiteNav,
                           Kicker, TextTabs, CtaLink, ArtworkSection)
components/artwork/       artwork page (ZoomViewer, WallPreview,
                          ExhibitionAbout, InquiryForm)
components/entrance/      home intro transition
components/hero/          home stage
components/motion/        scroll, cursor, reveal, magnetic, tilt
components/virtual-hall/  walkable 3D hall (VirtualHall, HallScene,
                          HallContents, HallPreview, HallLights)
components/case-study/    design case study
data/artworks.ts          exhibition catalog
lib/                      brand copy, pointer check, three.js compat
public/                   artwork images, named by slug
public/virtual-wall/      wall / room photographs
```

Names follow the visitor path: **GalleryWall** is the `/gallery` grid, **WallPreview** is the 2D visitor photo, **VirtualHall** is the walkable 3D room.
