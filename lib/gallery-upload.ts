type NamedFile = {
  name: string;
  type: string;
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

export function galleryUploadError(title: string, file: { type: string } | null) {
  if (!title.trim()) return "Enter a title.";
  if (!file) return "Choose a photograph.";
  if (!file.type.startsWith("image/")) return "Choose an image file.";
  return null;
}
