import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Konsopti API: Modern ve güçlü React mimarisi!",
    status: "success",
    timestamp: Date.now(),
  });
}
