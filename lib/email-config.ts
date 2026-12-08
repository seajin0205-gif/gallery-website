export function emailIsConfigured(raw = process.env.RESEND_API_KEY) {
  const value = raw?.trim() ?? "";
  return value.length > 0 && !value.includes("xxxx");
}
