import { NextResponse } from "next/server";

const financingApplicationUrl =
  "https://app.gethearth.com/partners/supreme-pro-builders/motuma/apply";

export function GET() {
  const destination =
    process.env.NEXT_PUBLIC_HEARTH_FINANCING_URL?.trim() ||
    financingApplicationUrl;

  return NextResponse.redirect(destination, 307);
}
