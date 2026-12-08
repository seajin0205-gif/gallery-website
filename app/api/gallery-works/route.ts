import {
  GALLERY_BUCKET,
  GALLERY_TABLE,
  galleryFileExtension,
  galleryUploadError,
} from "@/lib/gallery-upload";
import { getSupabase, supabaseIsConfigured } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SAVE_ERROR = "The photograph could not be saved.";

export async function GET() {
  if (!supabaseIsConfigured()) {
    return Response.json({ error: SAVE_ERROR }, { status: 503 });
  }

  const { data, error } = await getSupabase()
    .from(GALLERY_TABLE)
    .select("title,image_url")
    .limit(50);

  if (error) {
    console.error("Gallery works could not be read", error.message);
    return Response.json({ error: SAVE_ERROR }, { status: 500 });
  }

  return Response.json({ works: data ?? [] });
}

export async function POST(request: Request) {
  if (!supabaseIsConfigured()) {
    return Response.json({ error: SAVE_ERROR }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: SAVE_ERROR }, { status: 400 });
  }

  const title = String(form.get("title") ?? "");
  const image = form.get("image");
  const file = image instanceof File ? image : null;
  const issue = galleryUploadError(title, file);
  if (issue || !file) {
    return Response.json({ error: issue ?? "Choose a photograph." }, { status: 400 });
  }

  const path = `${crypto.randomUUID()}.${galleryFileExtension(file)}`;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const supabase = getSupabase();
  const { error: uploadError } = await supabase.storage
    .from(GALLERY_BUCKET)
    .upload(path, bytes, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    console.error("Gallery image could not be uploaded", uploadError.message);
    return Response.json({ error: SAVE_ERROR }, { status: 500 });
  }

  const { data: publicUrl } = supabase.storage.from(GALLERY_BUCKET).getPublicUrl(path);
  const { error: insertError } = await supabase.from(GALLERY_TABLE).insert({
    title: title.trim(),
    image_url: publicUrl.publicUrl,
  });

  if (insertError) {
    await supabase.storage.from(GALLERY_BUCKET).remove([path]);
    console.error("Gallery image could not be stored", insertError.message);
    return Response.json({ error: SAVE_ERROR }, { status: 500 });
  }

  return Response.json({
    ok: true,
    title: title.trim(),
    imageUrl: publicUrl.publicUrl,
  });
}
