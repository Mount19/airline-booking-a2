import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { ref: string } }
) {
  const reference = params.ref.toUpperCase();
  const db = await getDb();

  const result = await db.collection<any>("schedules").updateOne(
  { "bookings.reference": reference },
  { $pull: { bookings: { reference } } } as any
);

  if (result.modifiedCount === 0) {
    return NextResponse.json(
      { error: "Booking not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    ok: true,
    reference,
  });
}