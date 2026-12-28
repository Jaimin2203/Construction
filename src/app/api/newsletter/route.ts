import { NextResponse } from "next/server";
import { z } from "zod";
import { sendSiteMessage } from "@/lib/site-mail";
import { createSubmissionLimiter } from "@/lib/submission-limit";

const canSubmit = createSubmissionLimiter(5);
const emailSchema = z.string().trim().max(254).email();

export async function POST(request: Request) {
  if (!canSubmit(request)) return NextResponse.json({ message: "Please try again later." }, { status: 429 });
  const payload = await request.json().catch(() => null);
  const email = emailSchema.safeParse(payload?.email);
  if (!email.success) return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });

  try {
    const delivered = await sendSiteMessage("Newsletter signup request", "Please add this address to the construction newsletter: " + email.data, email.data);
    if (delivered) return NextResponse.json({ message: "Your signup request was sent." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "We could not send your request. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ message: "Newsletter signup is temporarily unavailable." }, { status: 503 });
}
