import { InquiryForm } from "@/components/InquiryForm";
import { FloorPlan } from "@/components/FloorPlan";
import { brand } from "@/lib/brand";
import { artworks } from "@/data/artworks";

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
      <div className="mx-auto max-w-[1600px] px-6 pt-16 md:px-10 md:pt-24">
        <p className="text-xs tracking-[0.2em] uppercase text-muted">
          About / Exhibition statement
        </p>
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
              Six works occupy one volume. Paintings hang along the long walls;
              sculptures stand in the open floor. Circulation is slow on
              purpose. We design for presence, not scroll.
            </p>
          </div>

          <dl className="grid gap-8 self-end border-t border-ink/10 pt-8 sm:grid-cols-3 lg:border-t-0 lg:pt-0">
            <div>
              <dt className="text-[11px] tracking-[0.14em] uppercase text-muted">
                Works
              </dt>
              <dd className="mt-2 font-display text-3xl tracking-wide text-ink">
                {String(artworks.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.14em] uppercase text-muted">
                Hall
              </dt>
              <dd className="mt-2 font-display text-3xl tracking-wide text-ink">
                12 × 18
              </dd>
              <dd className="mt-1 text-[11px] tracking-[0.1em] text-muted">
                meters
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.14em] uppercase text-muted">
                Pace
              </dt>
              <dd className="mt-2 font-display text-3xl tracking-wide text-ink">
                Walk
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Floor plan */}
      <div className="mx-auto mt-16 max-w-[1600px] border-t border-ink/10 px-6 pt-14 md:mt-20 md:px-10 md:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-24 xl:gap-32">
          <div className="lg:py-6">
            <p className="text-xs tracking-[0.2em] uppercase text-muted">
              Floor plan layout
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-wide text-ink md:text-3xl">
              How the room is held
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted md:text-lg">
              North entry, south window wash. Paintings on the long walls;
              sculptures as anchors in the plan. Numbers follow the exhibition
              catalog order — the same sequence you meet at walking pace.
            </p>

            <ol className="mt-10 border-t border-ink/10 pt-2">
              {artworks.map((work, i) => {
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
                      {String(i + 1).padStart(2, "0")}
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
        className="mx-auto mt-16 max-w-[1600px] border-t border-ink/10 px-6 pb-20 pt-14 md:mt-20 md:px-10 md:pb-28 md:pt-16"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted">
              Contact & inquiries
            </p>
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
