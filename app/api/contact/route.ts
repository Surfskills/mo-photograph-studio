import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);
    await sendContactEmail(data);
    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error: unknown) {
    console.error("Contact API error:", error);
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ success: false, message: "Invalid form data" }, { status: 400 });
    }
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
