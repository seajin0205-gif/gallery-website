export const GALLERY_BUCKET = "gallery-images";
export const GALLERY_TABLE = "gallery images";
/** Stay under the Vercel request body limit. */
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

type NamedFile = {
  name: string;
  type: string;
  size?: number;
};

export function galleryFileExtension(file: NamedFile) {
  const fromName = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (/^[a-z0-9]{1,8}$/.test(fromName) && fromName !== file.name.toLowerCase()) {
    return fromName;
  }
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/gif") return "gif";
  return "jpg";
}

export function galleryUploadError(
  title: string,
  file: { type: string; size?: number } | null,
) {
  if (!title.trim()) return "Enter a title.";
  if (!file) return "Choose a photograph.";
  if (!file.type.startsWith("image/")) return "Choose an image file.";
  if (file.size != null && file.size > MAX_IMAGE_BYTES) {
    return "Choose an image under 4 MB.";
  }
  return null;
}
