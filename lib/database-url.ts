export function databaseUrlIsConfigured(raw = process.env.DATABASE_URL) {
  const url = raw?.trim();
  if (!url) return false;
  try {
    return new URL(url).hostname !== "HOST";
  } catch {
    return false;
  }
}
