"use client";

import { useId, useState, type FormEvent } from "react";

type InquiryType = "acquisition" | "collaboration" | "general";

const TYPES: { id: InquiryType; label: string }[] = [
  { id: "acquisition", label: "Acquisition" },
  { id: "collaboration", label: "Space collaboration" },
  { id: "general", label: "General" },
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
      <div className="border-t border-ink/15 pt-10" role="status">
        <p className="font-display text-2xl tracking-wide text-ink md:text-3xl">
          Message received
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          Thank you. We read every inquiry and reply within a few days when a
          work or space is available to discuss.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 border-b border-ink/30 pb-1 text-xs tracking-[0.14em] uppercase text-ink transition-colors hover:border-ink"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border-t border-ink/15 pt-10">
      <fieldset className="space-y-8">
        <legend className="sr-only">Inquiry details</legend>

        <div>
          <p
            id={`${formId}-type`}
            className="text-[11px] tracking-[0.14em] uppercase text-muted"
          >
            Inquiry type
          </p>
          <div
            className="mt-4 flex flex-wrap gap-x-6 gap-y-3"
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
                  className={`border-b pb-1 text-xs tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "border-ink text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <input type="hidden" name="type" value={type} />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <label className="block">
            <span className="text-[11px] tracking-[0.14em] uppercase text-muted">
              Name
            </span>
            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              className="mt-3 w-full border-0 border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="text-[11px] tracking-[0.14em] uppercase text-muted">
              Email
            </span>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="mt-3 w-full border-0 border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
              placeholder="you@studio.com"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-[11px] tracking-[0.14em] uppercase text-muted">
            Message
          </span>
          <textarea
            required
            name="message"
            rows={4}
            className="mt-3 w-full resize-y border-0 border-b border-ink/20 bg-transparent py-2.5 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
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

      <button
        type="submit"
        disabled={sending}
        className="mt-10 inline-flex items-center gap-3 border-b border-ink/40 pb-1 text-sm tracking-[0.14em] uppercase text-ink transition-colors hover:border-ink disabled:opacity-50"
      >
        {sending ? "Sending…" : "Send inquiry"}
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}
