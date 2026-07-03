import { NextRequest, NextResponse } from "next/server";


// We'll use a simple fetch to send email via mailto/SMTP simulation
// For production use Resend/Nodemailer - here we use fetch to a free service

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  // Send notification email to admin using Resend or log
  try {
    // Try to send via Resend if API key exists, otherwise just log
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (RESEND_API_KEY) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Cart N Buy <onboarding@resend.dev>",
          to: ["admin@cartnbuy.uk"],
          subject: "New Newsletter Subscriber – Cart N Buy",
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#f9fafb;border-radius:12px;">
              <h2 style="color:#0a1628;">📩 New Newsletter Subscriber!</h2>
              <p style="color:#444;">A new user has subscribed to the Cart N Buy newsletter.</p>
              <div style="background:#fff;padding:16px;border-radius:8px;margin:16px 0;border:1px solid #e5e7eb;">
                <strong>Email:</strong> ${email}
              </div>
              <p style="color:#888;font-size:12px;">Cart N Buy Ltd · 159b, Ilford, UK</p>
            </div>
          `,
        }),
      });
    } else {
      // Log to console if no API key (development)
      console.log(`[Newsletter] New subscriber: ${email} → notify admin@cartnbuy.uk`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json({ success: true }); // Still return success to user
  }
}
