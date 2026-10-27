import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquirySchema } from "@/lib/validation";

const attempts = new Map<string, { count: number; reset: number }>();

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now(); const record = attempts.get(ip);
  if (record && record.reset > now && record.count >= 5) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  attempts.set(ip, !record || record.reset <= now ? { count: 1, reset: now + 15 * 60_000 } : { ...record, count: record.count + 1 });
  try {
    const parsed = inquirySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ message: "Please check the submitted details.", errors: parsed.error.flatten().fieldErrors }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true });
    if (!process.env.DATABASE_URL) return NextResponse.json({ message: "Database setup is pending. Please call or WhatsApp us for now." }, { status: 503 });
    const existing = await db.inquiry.findFirst({ where: { mobile: parsed.data.mobile, createdAt: { gte: new Date(now - 10 * 60_000) } } });
    if (existing) return NextResponse.json({ message: "We already received this inquiry and will contact you shortly." }, { status: 409 });
    const { website: _honeypot, ...input } = parsed.data;
    void _honeypot;
    await db.inquiry.create({ data: { ...input, email: input.email || null, expectedStart: input.expectedStart ? new Date(input.expectedStart) : null, ipHash: createHash("sha256").update(`${ip}:${process.env.AUTH_SECRET}`).digest("hex") } });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Inquiry submission failed", error);
    return NextResponse.json({ message: "We could not save the inquiry. Please try again or contact us by phone." }, { status: 500 });
  }
}

