import Link from "next/link";
import { brand } from "@/lib/brand";

type SiteNavProps = {
  tone?: "light" | "dark";
};

export function SiteNav({ tone = "light" }: SiteNavProps) {
  const color = tone === "light" ? "text-white" : "text-ink";
  const muted = tone === "light" ? "text-white/70" : "text-muted";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className={`pointer-events-auto font-display text-xl font-normal tracking-[0.04em] ${color} transition-opacity hover:opacity-70`}
        >
          {brand.name}
        </Link>
        <nav className="pointer-events-auto flex items-center gap-6">
          <Link
            href="/gallery"
            className={`text-xs tracking-[0.16em] uppercase transition-opacity hover:opacity-70 ${muted}`}
          >
            Gallery
          </Link>
        </nav>
      </div>
    </header>
  );
}
