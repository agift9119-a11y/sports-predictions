import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Basic validation
    const {
      title,
      sport,
      prediction,
      odds,
      confidence,
      match_datetime,
      is_premium,
      analysis,
    } = body;

    if (!title || !sport || !prediction) {
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
    }

    const { data, error } = await supabase.from("predictions").insert([
      {
        title,
        sport,
        prediction,
        odds,
        confidence,
        match_datetime,
        is_premium: !!is_premium,
        analysis,
      },
    ]);

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
