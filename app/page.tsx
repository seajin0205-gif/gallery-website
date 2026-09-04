import { Hero } from "@/components/Hero";
import { SiteNav } from "@/components/SiteNav";
import { GalleryAbout } from "@/components/GalleryAbout";

export default function Home() {
  return (
    <main className="bg-bg">
      <SiteNav tone="light" />
      <Hero />
      <GalleryAbout />
    </main>
  );
}
