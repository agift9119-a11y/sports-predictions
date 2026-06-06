import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { status, reference } = body;

    if (status !== "success") {
      return NextResponse.json({ ok: true });
    }

    const [, plan, userId] = reference.split("-");

    const now = new Date();

    const daysMap: Record<string, number> = {
      daily: 1,
      weekly: 7,
      monthly: 30,
      yearly: 365,
    };

    const expiry = new Date();
    expiry.setDate(now.getDate() + daysMap[plan]);

    const { error } = await supabase
      .from("profiles")
      .update({
        is_premium: true,
        plan,
        subscription_expires: expiry.toISOString(),
      })
      .eq("id", userId);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}