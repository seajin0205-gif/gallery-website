import { SpatialGallery } from "@/components/SpatialGallery";
import { SiteNav } from "@/components/SiteNav";
import { brand } from "@/lib/brand";

export const metadata = {
  title: `Gallery — ${brand.name}`,
  description: "Gallery works in rows of three — filter and read at walking pace.",
};

export default function GalleryPage() {
  return (
    <main>
      <SiteNav tone="dark" />
      <SpatialGallery />
    </main>
  );
}
