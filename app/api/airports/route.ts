import { NextResponse } from "next/server";
import { airports } from "@/lib/airline";

export async function GET() {
  return NextResponse.json(airports);
}
