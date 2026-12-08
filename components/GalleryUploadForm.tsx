"use client";

import { useId, useState, type FormEvent } from "react";
import { Kicker } from "@/components/Kicker";
import { galleryFileExtension, galleryUploadError } from "@/lib/gallery-upload";
import { supabase } from "@/lib/supabase";

const BUCKET = "gallery-images";
const TABLE = "gallery images";

const FIELD_INPUT =
  "mt-2.5 w-full border border-ink/15 bg-white px-3.5 py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/35 focus:border-ink/40 focus:shadow-[inset_0_0_0_1px_rgba(28,27,25,0.05)]";

export function GalleryUploadForm() {
  const titleId = useId();
  const fileId = useId();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const issue = galleryUploadError(title, file);
    if (issue || !file) {
      setError(issue ?? "Choose a photograph.");
      return;
    }

    setUploading(true);
    const path = `${crypto.randomUUID()}.${galleryFileExtension(file)}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      setUploading(false);
      setError(uploadError.message);
      return;
    }

    const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path);
    const { error: insertError } = await supabase.from(TABLE).insert({
      title: title.trim(),
      image_url: publicUrl.publicUrl,
    });

    if (insertError) {
      await supabase.storage.from(BUCKET).remove([path]);
      setUploading(false);
      setError(insertError.message);
      return;
    }

    setTitle("");
    setFile(null);
    setUploading(false);
    event.currentTarget.reset();
    window.alert("The photograph has been added to the gallery.");
  }

  return (
    <section className="border-t border-ink/10 bg-bg-bright">
      <div className="page-gutter py-14 md:py-20">
        <Kicker>Add a work</Kicker>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-wide text-ink md:text-4xl">
          Place a photograph
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-[1.7] text-muted">
          Give the work a title, then choose an image. It is stored with the
          gallery and kept under that title.
        </p>

        <form onSubmit={onSubmit} className="mt-8 max-w-xl" noValidate>
          <fieldset className="space-y-6" disabled={uploading}>
            <label className="block" htmlFor={titleId}>
              <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
                Title
              </span>
              <input
                id={titleId}
                name="title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className={FIELD_INPUT}
                placeholder="Title of the work"
                required
              />
            </label>

            <label className="block" htmlFor={fileId}>
              <span className="text-[11px] tracking-[0.14em] uppercase text-ink">
                Photograph
              </span>
              <input
                id={fileId}
                name="image"
                type="file"
                accept="image/*"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                className={`${FIELD_INPUT} file:mr-3 file:border-0 file:bg-transparent file:text-[11px] file:tracking-[0.14em] file:uppercase file:text-ink`}
                required
              />
            </label>
          </fieldset>

          {error ? (
            <p
              role="alert"
              className="mt-6 border border-ink/20 bg-white px-4 py-3 text-sm leading-relaxed text-ink"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={uploading}
            className="mt-8 inline-flex items-center gap-3 bg-ink px-5 py-3 text-xs tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {uploading ? (
              <span
                aria-hidden
                className="size-3 animate-spin rounded-full border border-white/40 border-t-white"
              />
            ) : null}
            {uploading ? "Uploading…" : "Submit"}
            {uploading ? null : <span aria-hidden>→</span>}
          </button>
        </form>
      </div>
    </section>
  );
}
