
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/lib/security/rate-limit";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional().default(""),
  monthlyAiSpend: z.number().finite().nonnegative().max(100_000_000),
});

export async function POST(request: NextRequest) {
  const rateLimitResponse = await enforceRateLimit(request, {
    limit: 5,
    windowSeconds: 60 * 60,
    route: "leads",
  });

  if (rateLimitResponse) return rateLimitResponse;

  try {
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 5000) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 }
      );
    }

    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid lead details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, company, monthlyAiSpend } = parsed.data;

    // Save lead in Supabase first.
    const supabase = createSupabaseServerClient();

    const { error: databaseError } = await supabase
      .from("leads")
      .insert({
        name,
        email,
        company: company || null,
        monthly_ai_spend: monthlyAiSpend,
      });

    if (databaseError) {
      console.error("Lead database error:", databaseError);
      return NextResponse.json(
        { error: "Unable to save your details." },
        { status: 500 }
      );
    }

    // Send notification email. Email failure does not undo the saved lead.
    const apiKey = process.env.RESEND_API_KEY;
    const notificationEmail = process.env.LEAD_NOTIFICATION_EMAIL;

    if (apiKey && notificationEmail) {
      try {
        const resend = new Resend(apiKey);

        const { error: emailError } = await resend.emails.send({
          from: "TokenTrim <onboarding@resend.dev>",
          to: [notificationEmail],
          replyTo: email,
          subject: `New TokenTrim lead: ${name}`,
          text: `
New lead received!

Name: ${name}
Email: ${email}
Company: ${company || "Not provided"}
Monthly AI Spend: $${monthlyAiSpend}

Check your Supabase leads table for the record.
          `,
        });

        if (emailError) {
          console.error("Lead notification email failed:", emailError);
        }
      } catch (emailError) {
        console.error("Email notification failed:", emailError);
      }
    }

    return NextResponse.json(
      { message: "Your details were submitted successfully!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead submission error:", error);

    return NextResponse.json(
      { error: "Something went wrong while submitting your details." },
      { status: 500 }
    );
  }
}
