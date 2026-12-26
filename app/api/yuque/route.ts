import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    { error: "Document service unavailable" },
    { status: 503, headers: { "Cache-Control": "no-store" } }
  );
}
