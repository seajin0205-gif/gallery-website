import type { ReactNode, Ref } from "react";
import { Kicker } from "@/components/Kicker";

type ArtworkSectionProps = {
  id: string;
  kicker: string;
  title: string;
  description: ReactNode;
  meta?: ReactNode;
  headerRight?: ReactNode;
  belowHeader?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  sectionRef?: Ref<HTMLElement>;
};

/** Shared chrome for wall preview and the walkable hall. */
export function ArtworkSection({
  id,
  kicker,
  title,
  description,
  meta,
  headerRight,
  belowHeader,
  children,
  footer,
  className = "",
  sectionRef,
}: ArtworkSectionProps) {
  return (
    <section
      id={id}
      ref={sectionRef}
      className={`border-t border-ink/10 bg-white ${className}`}
    >
      <div className="page-gutter pt-12 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <Kicker>{kicker}</Kicker>
              {meta ? (
                <p className="text-[11px] tracking-[0.12em] uppercase text-muted/80">
                  {meta}
                </p>
              ) : null}
            </div>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-wide text-ink md:text-3xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              {description}
            </p>
          </div>
          {headerRight}
        </div>
        {belowHeader}
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1600px] md:mt-10">
        {children}
      </div>

      {footer ? (
        <div className="page-gutter pb-16 pt-6 md:pb-24">{footer}</div>
      ) : null}
    </section>
  );
}
