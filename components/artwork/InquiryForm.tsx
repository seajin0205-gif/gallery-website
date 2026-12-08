"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { notifyInquirySent } from "@/components/InquiryToaster";
import { Magnetic } from "@/components/motion/Magnetic";
import { inquirySchema, type InquiryInput } from "@/lib/inquiry";

type InquiryType = InquiryInput["type"];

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

const FIELD_INPUT =
  "mt-2.5 w-full border border-ink/15 bg-white/55 px-3.5 py-3 text-sm text-ink outline-none backdrop-blur-sm transition-[border-color,box-shadow,background-color] placeholder:text-ink/35 focus:border-ink/40 focus:bg-white/75 focus:shadow-[inset_0_0_0_1px_rgba(28,27,25,0.05)]";

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
      {children}
    </span>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-2 text-xs leading-relaxed text-ink">{message}</p>;
}

export function InquiryForm() {
  const formId = useId();
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      type: "acquisition",
      name: "",
      email: "",
      message: "",
    },
  });
  const type = watch("type");

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        fields?: Partial<Record<keyof InquiryInput, string>>;
      } | null;

      if (!response.ok) {
        if (payload?.fields) {
          for (const [key, message] of Object.entries(payload.fields)) {
            if (!message) continue;
            setError(key as keyof InquiryInput, { message });
          }
        }
        setServerError(
          payload?.error ?? "We could not send your inquiry. Please try again.",
        );
        return;
      }

      reset();
      setSent(true);
      notifyInquirySent();
    } catch {
      setServerError(
        "We could not reach the studio. Check your connection and try again.",
      );
    }
  });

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
      noValidate
      className="border border-white/60 bg-white/45 px-5 py-8 shadow-[0_-6px_24px_-8px_rgba(28,27,25,0.1),0_8px_32px_-12px_rgba(28,27,25,0.12)] backdrop-blur-xl md:px-8 md:py-10"
    >
      <fieldset className="space-y-8" disabled={isSubmitting}>
        <legend className="sr-only">Inquiry details</legend>

        <div>
          <p
            id={`${formId}-type`}
            className="text-[11px] tracking-[0.16em] uppercase text-ink"
          >
            Inquiry type
          </p>
          <div
            className="-mx-2.5 mt-4 grid grid-cols-3 gap-0.5 min-[360px]:mx-0 min-[360px]:gap-1 sm:gap-2"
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
                  onClick={() =>
                    setValue("type", t.id, { shouldValidate: true })
                  }
                  className={`group relative min-w-0 border px-0 py-2 text-center transition-all duration-200 min-[360px]:px-0.5 sm:px-4 sm:py-3.5 sm:text-left ${
                    active
                      ? "border-ink bg-white/70 shadow-[0_1px_0_rgba(28,27,25,0.04)] backdrop-blur-sm"
                      : "border-ink/15 bg-white/20 hover:border-ink/30 hover:bg-white/45"
                  }`}
                >
                  <span className="block text-[13px] font-medium leading-snug tracking-normal text-ink normal-case sm:text-[11px] sm:font-normal sm:leading-none sm:tracking-[0.14em] sm:uppercase">
                    {t.label}
                  </span>
                  <span
                    className={`mt-1 block text-[12px] leading-snug tracking-[-0.02em] sm:mt-1.5 sm:text-xs sm:tracking-normal ${
                      active ? "text-ink/80" : "text-muted"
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
          <FieldError message={errors.type?.message} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <label className="block">
            <FieldLabel>Name</FieldLabel>
            <input
              {...register("name")}
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              className={FIELD_INPUT}
              placeholder="Your name"
            />
            <FieldError message={errors.name?.message} />
          </label>
          <label className="block">
            <FieldLabel>Email</FieldLabel>
            <input
              {...register("email")}
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              className={FIELD_INPUT}
              placeholder="you@studio.com"
            />
            <FieldError message={errors.email?.message} />
          </label>
        </div>

        <label className="block">
          <FieldLabel>Message</FieldLabel>
          <textarea
            {...register("message")}
            rows={5}
            aria-invalid={errors.message ? true : undefined}
            className={`${FIELD_INPUT} resize-y leading-relaxed`}
            placeholder={
              type === "acquisition"
                ? "Which work, and how you imagine living with it…"
                : type === "collaboration"
                  ? "Space, dates, and the kind of hanging you have in mind…"
                  : "How can we help…"
            }
          />
          <FieldError message={errors.message?.message} />
        </label>
      </fieldset>

      {serverError ? (
        <p
          role="alert"
          className="mt-6 border border-ink/20 bg-white/70 px-4 py-3 text-sm leading-relaxed text-ink"
        >
          {serverError}
        </p>
      ) : null}

      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-7">
        <p className="text-[11px] tracking-[0.08em] text-ink">
          We reply within a few days.
        </p>
        <Magnetic strength={0.26}>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-3 bg-ink px-5 py-3 text-xs tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span
                aria-hidden
                className="size-3 animate-spin rounded-full border border-white/40 border-t-white"
              />
            ) : null}
            {isSubmitting ? "Sending…" : "Send inquiry"}
            {isSubmitting ? null : <span aria-hidden>→</span>}
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
