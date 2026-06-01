import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { bookingReference } from "@/lib/airline";
import { getDb } from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { scheduleId, title, firstName, lastName, email } = body;

  if (!scheduleId || !title || !firstName || !lastName || !email) {
    return NextResponse.json({ error: "All booking fields are required" }, { status: 400 });
  }

  const db = await getDb();
  const schedule = await db.collection("schedules").findOne({ _id: new ObjectId(scheduleId) });
  if (!schedule) return NextResponse.json({ error: "Flight not found" }, { status: 404 });

  const bookings = schedule.bookings || [];
  if (bookings.length >= schedule.capacity) {
    return NextResponse.json({ error: "This flight is full" }, { status: 409 });
  }

  let reference = bookingReference();
  while (await db.collection("schedules").findOne({ "bookings.reference": reference })) {
    reference = bookingReference();
  }

  const booking = {
    reference,
    title,
    firstName,
    lastName,
    email: String(email).toLowerCase(),
    createdAt: new Date().toISOString()
  };

await db.collection<any>("schedules").updateOne(
  { _id: new ObjectId(scheduleId) },
  { $push: { bookings: booking } } as any
);

  const updated = await db.collection("schedules").findOne({ _id: new ObjectId(scheduleId) });
  return NextResponse.json({ booking, schedule: { ...updated, _id: updated?._id.toString() } }, { status: 201 });
}
