import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email")?.toLowerCase().trim();
  const name = req.nextUrl.searchParams.get("name")?.trim();

  if (!email && !name) {
    return NextResponse.json({ error: "Please provide an email or name" }, { status: 400 });
  }

  const db = await getDb();
  const query = email
    ? { "bookings.email": email }
    : { $or: [
        { "bookings.firstName": { $regex: name, $options: "i" } },
        { "bookings.lastName": { $regex: name, $options: "i" } }
      ] };

  const schedules = await db.collection("schedules")
    .find(query)
    .sort({ departDate: 1, departTime: 1 })
    .toArray();

  const trips = schedules.flatMap(s => (s.bookings || [])
    .filter((b: any) => email ? b.email === email : `${b.firstName} ${b.lastName}`.toLowerCase().includes(String(name).toLowerCase()))
    .map((b: any) => ({ booking: b, schedule: { ...s, _id: s._id.toString(), bookings: undefined } })));

  return NextResponse.json(trips);
}
