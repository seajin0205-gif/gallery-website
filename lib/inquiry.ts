import { z } from "zod";

export const inquiryTypes = ["acquisition", "collaboration", "general"] as const;

export const inquiryTypeLabels: Record<(typeof inquiryTypes)[number], string> = {
  acquisition: "Acquisition",
  collaboration: "Collaboration",
  general: "General",
};

export const inquirySchema = z.object({
  type: z.enum(inquiryTypes, { error: "Choose an inquiry type." }),
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .email("Enter a valid email address.")
    .max(200, "Email must be 200 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least a short note.")
    .max(4000, "Message must be 4,000 characters or fewer."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryFailure = {
  status: 400;
  body: { error: string; fields?: Record<string, string> };
};

function fieldMessages(error: z.ZodError<InquiryInput>) {
  const fields: Record<string, string> = {};
  for (const [key, messages] of Object.entries(error.flatten().fieldErrors)) {
    const message = messages?.[0];
    if (message) fields[key] = message;
  }
  return fields;
}

export async function readInquiryRequest(
  request: Request,
): Promise<{ ok: true; data: InquiryInput } | { ok: false; failure: InquiryFailure }> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { ok: false, failure: { status: 400, body: { error: "Invalid JSON." } } };
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return {
      ok: false,
      failure: {
        status: 400,
        body: {
          error: "Please check the highlighted fields.",
          fields: fieldMessages(parsed.error),
        },
      },
    };
  }

  return { ok: true, data: parsed.data };
}
