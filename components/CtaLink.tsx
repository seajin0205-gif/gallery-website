import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/** Arrow travel distance — underline already reserves this space on the right */
const ARROW_TRAVEL = "6px";

export function CtaLink({
  href,
  children,
  tone = "light",
  className = "",
  onClick,
}: CtaLinkProps) {
  const color = tone === "light" ? "text-white" : "text-ink";
  const baseLine = tone === "light" ? "bg-white/40" : "bg-ink/25";
  const brightLine = tone === "light" ? "bg-white" : "bg-ink";

  return (
    <Magnetic className={className} strength={0.28}>
    <Link
      href={href}
      onClick={onClick}
      className={`group relative inline-flex w-fit items-center gap-3 pb-1.5 text-sm tracking-[0.14em] uppercase ${color}`}
      style={{ paddingRight: ARROW_TRAVEL }}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className="inline-block text-base leading-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6px]"
      >
        →
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
      >
        <span className={`absolute inset-0 ${baseLine}`} />
        <span
          className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${brightLine}`}
        />
      </span>
    </Link>
    </Magnetic>
  );
}
