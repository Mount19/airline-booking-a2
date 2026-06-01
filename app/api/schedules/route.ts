import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const date1 = params.get("date1");
  const date2 = params.get("date2");
  const orig = params.get("orig");
  const dest = params.get("dest");

  if (!date1 || !date2 || !orig || !dest) {
    return NextResponse.json({ error: "date1, date2, orig and dest are required" }, { status: 400 });
  }

  const db = await getDb();
  const schedules = await db.collection("schedules")
    .find({ origin: orig, destination: dest, departDate: { $gte: date1, $lte: date2 } })
    .sort({ departDate: 1, departTime: 1 })
    .toArray();

  return NextResponse.json(schedules.map(s => ({ ...s, _id: s._id.toString(), seatsLeft: s.capacity - (s.bookings?.length || 0) })));
}
