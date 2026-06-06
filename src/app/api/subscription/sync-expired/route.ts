import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

type Profile = {
  is_premium?: boolean;
  plan?: string | null;
  subscription_expires?: string | null;
};

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      const message = "Missing Supabase configuration";
      return NextResponse.json({ success: false, error: message }, { status: 500 });
    }

    if (!token) {
      return NextResponse.json({ success: false, error: "Missing authorization token" }, { status: 401 });
    }

    const authClient = createClient(supabaseUrl, anonKey);
    const { data: authData, error: authError } = await authClient.auth.getUser(token);

    if (authError || !authData.user) {
      return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: profile, error: profileError } = await adminClient
      .from("profiles")
      .select("is_premium, plan, subscription_expires")
      .eq("id", authData.user.id)
      .single<Profile>();

    if (profileError) {
      return NextResponse.json({ success: false, error: profileError.message }, { status: 500 });
    }

    const expiresAt = profile.subscription_expires ? new Date(profile.subscription_expires) : null;
    const expired = Boolean(profile.is_premium && expiresAt && expiresAt.getTime() <= Date.now());

    if (expired) {
      const { error: updateError } = await adminClient
        .from("profiles")
        .update({
          is_premium: false,
          plan: null,
        })
        .eq("id", authData.user.id);

      if (updateError) {
        return NextResponse.json({ success: false, error: updateError.message }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      expired,
      isPremium: expired ? false : profile.is_premium === true,
      plan: expired ? null : profile.plan,
      subscriptionExpires: profile.subscription_expires,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
