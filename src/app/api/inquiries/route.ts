import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { submitFormspreeEnquiry } from "@/lib/formspree";
import { createSubmissionLimiter } from "@/lib/submission-limit";
import { inquirySchema } from "@/lib/validation";
import { serviceByProjectType } from "@/lib/project-types";

const canSubmit = createSubmissionLimiter(5);

export async function POST(request: Request) {
  if (!canSubmit(request)) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  const payload = await request.json().catch(() => null);
  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ message: "Please check your contact and project details.", errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  const { website, ...input } = parsed.data;
  if (website) return NextResponse.json({ ok: true });

  const service = serviceByProjectType[input.projectType];
  const delivered = await submitFormspreeEnquiry(input).catch((error: unknown) => {
    console.error("Formspree enquiry failed.", error instanceof Error ? error.message : "Unknown error");
    return false;
  });

  let saved = false;
  if (process.env.DATABASE_URL) {
    try {
      await db.inquiry.create({ data: { ...input, service } });
      saved = true;
    } catch {
      console.error("Enquiry could not be saved to the dashboard.");
    }
  }

  if (delivered || saved) return NextResponse.json({ ok: true }, { status: 201 });

  return NextResponse.json({
    message: "We couldn’t submit your enquiry online. You can open a prefilled email and send it from your email app.",
    emailFallback: true,
  }, { status: 503 });
}
