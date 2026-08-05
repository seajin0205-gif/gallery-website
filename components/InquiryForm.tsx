"use client";

import { useId, useState, type FormEvent } from "react";

type InquiryType = "acquisition" | "collaboration" | "general";

const TYPES: {
  id: InquiryType;
  label: string;
  hint: string;
}[] = [
  {
    id: "acquisition",
    label: "Acquisition",
    hint: "Collect a work",
  },
  {
    id: "collaboration",
    label: "Collaboration",
    hint: "Space & hanging",
  },
  {
    id: "general",
    label: "General",
    hint: "Other questions",
  },
];

export function InquiryForm() {
  const formId = useId();
  const [type, setType] = useState<InquiryType>("acquisition");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || sent) return;
    setSending(true);
    // Front-end only — no backend in this build
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 650);
  };

  if (sent) {
    return (
      <div
        className="border border-white/60 bg-white/45 px-6 py-10 shadow-[0_-6px_24px_-8px_rgba(28,27,25,0.1),0_8px_32px_-12px_rgba(28,27,25,0.12)] backdrop-blur-xl md:px-8"
        role="status"
      >
        <p className="text-[11px] tracking-[0.16em] uppercase text-ink">
          Inquiry sent
        </p>
        <p className="mt-3 font-display text-2xl tracking-wide text-ink md:text-3xl">
          Message received
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink">
          Thank you. We read every inquiry and reply within a few days when a
          work or space is available to discuss.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-xs tracking-[0.14em] uppercase text-ink transition-colors hover:border-ink"
        >
          Send another
          <span aria-hidden>→</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-white/60 bg-white/45 px-5 py-8 shadow-[0_-6px_24px_-8px_rgba(28,27,25,0.1),0_8px_32px_-12px_rgba(28,27,25,0.12)] backdrop-blur-xl md:px-8 md:py-10"
    >
      <fieldset className="space-y-8">
        <legend className="sr-only">Inquiry details</legend>

        <div>
          <p
            id={`${formId}-type`}
            className="text-[11px] tracking-[0.16em] uppercase text-ink"
          >
            Inquiry type
          </p>
          <div
            className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
            role="radiogroup"
            aria-labelledby={`${formId}-type`}
          >
            {TYPES.map((t) => {
              const active = type === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setType(t.id)}
                  className={`group relative border px-4 py-3.5 text-left transition-all duration-200 ${
                    active
                      ? "border-ink bg-white/70 shadow-[0_1px_0_rgba(28,27,25,0.04)] backdrop-blur-sm"
                      : "border-ink/15 bg-white/20 hover:border-ink/30 hover:bg-white/45"
                  }`}
                >
                  <span className="block text-[11px] tracking-[0.14em] uppercase text-ink">
                    {t.label}
                  </span>
                  <span
                    className={`mt-1.5 block text-xs leading-snug text-ink ${
                      active ? "opacity-80" : "opacity-60"
                    }`}
                  >
                    {t.hint}
                  </span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-200 ${
                      active ? "bg-ink opacity-100" : "opacity-0"
                    }`}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>
          <input type="hidden" name="type" value={type} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <label className="block">
            <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
              Name
            </span>
            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              className="mt-2.5 w-full border border-ink/15 bg-white/55 px-3.5 py-3 text-sm text-ink outline-none backdrop-blur-sm transition-[border-color,box-shadow,background-color] placeholder:text-ink/35 focus:border-ink/40 focus:bg-white/75 focus:shadow-[inset_0_0_0_1px_rgba(28,27,25,0.05)]"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
              Email
            </span>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="mt-2.5 w-full border border-ink/15 bg-white/55 px-3.5 py-3 text-sm text-ink outline-none backdrop-blur-sm transition-[border-color,box-shadow,background-color] placeholder:text-ink/35 focus:border-ink/40 focus:bg-white/75 focus:shadow-[inset_0_0_0_1px_rgba(28,27,25,0.05)]"
              placeholder="you@studio.com"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
            Message
          </span>
          <textarea
            required
            name="message"
            rows={5}
            className="mt-2.5 w-full resize-y border border-ink/15 bg-white/55 px-3.5 py-3 text-sm leading-relaxed text-ink outline-none backdrop-blur-sm transition-[border-color,box-shadow,background-color] placeholder:text-ink/35 focus:border-ink/40 focus:bg-white/75 focus:shadow-[inset_0_0_0_1px_rgba(28,27,25,0.05)]"
            placeholder={
              type === "acquisition"
                ? "Which work, and how you imagine living with it…"
                : type === "collaboration"
                  ? "Space, dates, and the kind of hanging you have in mind…"
                  : "How can we help…"
            }
          />
        </label>
      </fieldset>

      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-7">
        <p className="text-[11px] tracking-[0.08em] text-ink">
          We reply within a few days.
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-3 bg-ink px-5 py-3 text-xs tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {sending ? "Sending…" : "Send inquiry"}
          <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
