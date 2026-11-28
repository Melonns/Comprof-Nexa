import { NextRequest, NextResponse } from "next/server";

const DEFAULT_MESSAGE =
  "Halo Nexa Clean, saya ingin konsultasi layanan commercial laundry untuk hotel/bisnis kami.";

const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|curl|wget|python|scrapy|headless|lighthouse/i;

export async function GET(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent || BOT_UA_PATTERN.test(userAgent)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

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

  const response = NextResponse.redirect(target, 302);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
