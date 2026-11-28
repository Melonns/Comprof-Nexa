import { NextRequest, NextResponse } from "next/server";

const DEFAULT_MESSAGE =
  "Halo Nexa Clean, saya ingin konsultasi layanan commercial laundry untuk hotel/bisnis kami.";

export async function GET(request: NextRequest) {
  const number = process.env.WHATSAPP_NUMBER?.trim();
  if (!number) {
    return NextResponse.json(
      { error: "WhatsApp number not configured" },
      { status: 503 }
    );
  }

  const text =
    request.nextUrl.searchParams.get("text")?.trim() || DEFAULT_MESSAGE;
  const target = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

  return NextResponse.redirect(target, 302);
}
