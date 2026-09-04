import { InquiryForm } from "./InquiryForm";
import { FloorPlan } from "@/components/virtual-hall/FloorPlan";
import { ROOM } from "@/components/virtual-hall/types";
import { Kicker } from "@/components/Kicker";
import { brand } from "@/lib/brand";
import { artworks, formatCatalogNumber } from "@/data/artworks";

type ExhibitionAboutProps = {
  currentSlug?: string;
};

export function ExhibitionAbout({ currentSlug }: ExhibitionAboutProps) {
  return (
    <section
      id="about"
      className="border-t border-ink/10 bg-white"
    >
      {/* Statement */}
      <div className="page-gutter pt-16 md:pt-24">
        <Kicker>About / Exhibition statement</Kicker>
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-wide text-ink md:text-4xl lg:text-5xl">
              Architecture as a way of looking
            </h2>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              {brand.name} treats the gallery as structure first — wall, light,
              and interval — so each work can hold its own distance. The plan is
              not a corridor of images but a room paced for the body: enter,
              turn with the light, and let scale arrive before the label.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              {artworks.length} works occupy one volume. Paintings hang along
              the long walls; sculptures stand in the open floor. Circulation
              is slow on purpose. We design for presence, not scroll.
            </p>
          </div>

          <dl className="grid gap-8 self-end border-t border-ink/10 pt-8 sm:grid-cols-3 lg:border-t-0 lg:pt-0">
            <ExhibitionStat
              label="Works"
              value={String(artworks.length).padStart(2, "0")}
            />
            <ExhibitionStat
              label="Hall"
              value={`${ROOM.width} × ${ROOM.depth}`}
              hint="meters"
            />
            <ExhibitionStat label="Pace" value="Walk" />
          </dl>
        </div>
      </div>

      {/* Floor plan */}
      <div className="page-gutter mt-16 border-t border-ink/10 pt-14 md:mt-20 md:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-24 xl:gap-32">
          <div className="lg:py-6">
            <Kicker>Floor plan layout</Kicker>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-wide text-ink md:text-3xl">
              How the room is held
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted md:text-lg">
              North entry, south window wash. Paintings on the long walls;
              sculptures as anchors in the plan. Numbers follow the exhibition
              catalog order — the same sequence you meet at walking pace.
            </p>

            <ol className="mt-10 border-t border-ink/10 pt-2">
              {artworks.map((work) => {
                const active = work.slug === currentSlug;
                return (
                  <li
                    key={work.slug}
                    className={`flex items-baseline gap-3 border-b border-ink/10 px-4 py-2.5 transition-colors sm:px-5 ${
                      active ? "bg-accent/[0.06]" : ""
                    }`}
                  >
                    <span
                      className={`w-6 shrink-0 text-[11px] tracking-[0.12em] tabular-nums ${
                        active ? "text-accent" : "text-muted"
                      }`}
                    >
                      {formatCatalogNumber(work.slug)}
                    </span>
                    <span
                      className={`min-w-0 flex-1 font-display text-base tracking-wide ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {work.title}
                    </span>
                    <span
                      className={`shrink-0 text-[10px] tracking-[0.12em] uppercase ${
                        active ? "text-accent" : "text-muted/70"
                      }`}
                    >
                      {work.kind}
                    </span>
                    {active ? (
                      <span
                        className="hidden h-1.5 w-1.5 shrink-0 self-center rounded-full bg-accent sm:block"
                        aria-hidden
                      />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          <FloorPlan currentSlug={currentSlug} />
        </div>
      </div>

      {/* Contact */}
      <div
        id="contact"
        className="page-gutter mt-16 border-t border-ink/10 pb-20 pt-14 md:mt-20 md:pb-28 md:pt-16"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <Kicker>Contact & inquiries</Kicker>
            <h3 className="mt-3 font-display text-2xl font-medium tracking-wide text-ink md:text-3xl">
              Collect, or collaborate
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              For acquisition of a work, or to place AURA works in an
              architectural setting — write with a little context. We respond
              when a conversation can be useful.
            </p>
            <div className="mt-10 space-y-3 text-sm text-muted">
              <p>
                <span className="text-[11px] tracking-[0.14em] uppercase">
                  Studio
                </span>
                <br />
                <span className="mt-1 inline-block text-ink">
                  inquiries@{brand.name.toLowerCase()}.gallery
                </span>
              </p>
              <p>
                <span className="text-[11px] tracking-[0.14em] uppercase">
                  Hours
                </span>
                <br />
                <span className="mt-1 inline-block text-ink">
                  By appointment
                </span>
              </p>
            </div>
          </div>

          <InquiryForm />
        </div>
      </div>
    </section>
  );
}

function ExhibitionStat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div>
      <dt className="text-[11px] tracking-[0.14em] uppercase text-muted">
        {label}
      </dt>
      <dd className="mt-2 font-display text-3xl tracking-wide text-ink">
        {value}
      </dd>
      {hint ? (
        <dd className="mt-1 text-[11px] tracking-[0.1em] text-muted">{hint}</dd>
      ) : null}
    </div>
  );
}
