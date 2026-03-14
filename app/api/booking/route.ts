import { NextRequest, NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations";
import { sendBookingEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = bookingSchema.parse(body);
    await sendBookingEmail(data);
    return NextResponse.json({ success: true, message: "Booking request sent successfully!" });
  } catch (error: unknown) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to submit booking. Please try again." },
      { status: 500 }
    );
  }
}
