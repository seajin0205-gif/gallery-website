import { databaseUrlIsConfigured, getPrisma } from "@/lib/db";
import { readInquiryRequest } from "@/lib/inquiry";
import { emailIsConfigured } from "@/lib/email-config";
import { notifyInquiry } from "@/lib/inquiry-notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UNAVAILABLE = "We could not send your inquiry. Please try again.";

export async function POST(request: Request) {
  const result = await readInquiryRequest(request);
  if (!result.ok) {
    return Response.json(result.failure.body, { status: result.failure.status });
  }

  const databaseReady = databaseUrlIsConfigured();
  const emailReady = emailIsConfigured();
  if (!databaseReady && !emailReady) {
    return Response.json({ error: UNAVAILABLE }, { status: 503 });
  }

  let id = crypto.randomUUID();
  let createdAt = new Date();

  if (databaseReady) {
    try {
      const inquiry = await getPrisma().inquiry.create({
        data: result.data,
      });
      id = inquiry.id;
      createdAt = inquiry.createdAt;
    } catch (error) {
      console.error("Inquiry could not be stored", error);
      return Response.json({ error: UNAVAILABLE }, { status: 500 });
    }
  }

  if (emailReady) {
    try {
      await notifyInquiry({
        ...result.data,
        id,
        createdAt,
      });
    } catch (error) {
      console.error("Inquiry email failed", error);
      return Response.json({ error: UNAVAILABLE }, { status: 500 });
    }
  }

  return Response.json({ ok: true, id });
}
