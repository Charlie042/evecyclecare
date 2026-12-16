import { NextResponse } from "next/server";
import {
  countActiveSubscribers,
  remainingWaitlistSpots,
} from "@/lib/subscribers";

export async function GET() {
  const count = remainingWaitlistSpots(await countActiveSubscribers());
  return NextResponse.json(
    { count },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      },
    },
  );
}
