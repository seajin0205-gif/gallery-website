import { databaseUrlIsConfigured, getPrisma } from "@/lib/db";
import { readInquiryRequest } from "@/lib/inquiry";
import { notifyInquiry } from "@/lib/inquiry-notify";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const result = await readInquiryRequest(request);
  if (!result.ok) {
    return Response.json(result.failure.body, { status: result.failure.status });
  }

  let id = crypto.randomUUID();
  let createdAt = new Date();

  if (databaseUrlIsConfigured()) {
    try {
      const inquiry = await getPrisma().inquiry.create({
        data: result.data,
      });
      id = inquiry.id;
      createdAt = inquiry.createdAt;
    } catch (error) {
      console.error("Inquiry could not be stored", error);
    }
  }

  try {
    await notifyInquiry({
      ...result.data,
      id,
      createdAt,
    });
  } catch (error) {
    console.error("Inquiry email failed", error);
    return Response.json(
      { error: "We could not send your inquiry. Please try again." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, id });
}
