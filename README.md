# AURA

A spatial gallery that presents paintings and sculpture at walking pace, as works on a wall you move through.

<img src="docs/home.png" alt="AURA homepage, with the gallery title over a large painting" width="1200">

<img src="docs/gallery.png" alt="On the wall exhibition, three paintings sized to their real dimensions" width="1200">

## Features

- React and TypeScript UI/UX implementation of the lobby, exhibition wall, and artwork pages
- Interactive interfaces for the entrance, filters, zoom viewer, and walkable 3D hall
- Responsive design so the wall and artwork pages keep their layout on smaller screens
- Visual-to-code translation of the gallery art direction into type, spacing, and motion

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Routes

| Path | Page |
| --- | --- |
| `/` | Lobby / gallery exterior |
| `/gallery` | Spatial exhibition wall |
| `/artwork/[slug]` | Catalog, zoom viewer, virtual wall, walkable 3D hall |
| `/case-study` | Design case study (English) |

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
