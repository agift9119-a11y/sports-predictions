import { NextResponse } from "next/server";

function buildAuthHeader(): string | null {
  const basicToken = process.env.PAYHERO_BASIC_AUTH_TOKEN || process.env.PAYHERO_BASIC_AUTH;
  const apiUser = process.env.PAYHERO_API_USERNAME;
  const apiPass = process.env.PAYHERO_API_PASSWORD;
  const apiKey = process.env.PAYHERO_API_KEY;

  if (basicToken) {
    const trimmed = basicToken.trim();
    return /^Basic\s+/i.test(trimmed) ? trimmed : `Basic ${trimmed}`;
  }

  if (apiUser && apiPass) {
    // Node runtime: Buffer is available. Keep credentials out of logs.
    return `Basic ${Buffer.from(`${apiUser}:${apiPass}`).toString("base64")}`;
  }

  if (apiKey) {
    return `Bearer ${apiKey}`;
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const payload = await req.json().catch(() => null);
    const phone = payload?.phone;
    const plan = payload?.plan;
    const userId = payload?.userId;

    if (!phone || !plan || !userId) {
      return NextResponse.json({ success: false, message: "Missing phone, plan or userId in request" }, { status: 400 });
    }

    const ACCOUNT_ID = process.env.PAYHERO_ACCOUNT_ID;
    const CHECKOUT_URL = process.env.PAYHERO_CHECKOUT_URL;

    if (!ACCOUNT_ID) {
      return NextResponse.json({ success: false, message: "PayHero account id not configured" }, { status: 500 });
    }

    if (!CHECKOUT_URL) {
      return NextResponse.json({ success: false, message: "PayHero checkout URL not configured" }, { status: 500 });
    }

    const amountMap: Record<string, number> = {
      daily: 199,
      weekly: 999,
      monthly: 2999,
      yearly: 6999,
    };

    const amount = amountMap[plan] ?? 0;
    if (amount <= 0) {
      return NextResponse.json({ success: false, message: "Invalid plan selected" }, { status: 400 });
    }

    const authHeader = buildAuthHeader();
    if (!authHeader) {
      return NextResponse.json({ success: false, message: "Missing PayHero auth configuration" }, { status: 500 });
    }

    const endpoint = CHECKOUT_URL.replace(/\/$/, "") + "/account/" + encodeURIComponent(ACCOUNT_ID) + "/payments";

    const resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify({
        amount,
        phone_number: phone,
        account_id: Number(ACCOUNT_ID),
        reference: `SUB-${plan}-${userId}`,
        description: "Sports Subscription",
      }),
    });

    const text = await resp.text();
    let data: unknown = text;
    try {
      data = JSON.parse(text);
    } catch {
      /* leave as text if not JSON */
    }

    if (!resp.ok) {
      // Don't leak secret details — return the provider message and status.
      return NextResponse.json({ success: false, status: resp.status, error: data }, { status: resp.status });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, message: "Internal server error: " + message }, { status: 500 });
  }
}