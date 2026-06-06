import { NextResponse } from "next/server";

type CheckoutRequest = {
  phone?: string;
  amount?: number;
  plan?: string;
  userId?: string;
};

/* =========================
   CALLBACK URL
========================= */
const getCallbackUrl = () => {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (!appUrl) return undefined;

  return `${appUrl.replace(/\/$/, "")}/api/payhero/callback`;
};

/* =========================
   BUILD PAYMENT BODY
========================= */
const buildPaymentBody = (
  phone: string,
  amount: number,
  plan: string,
  userId: string
) => {
  const formattedPhone = phone.startsWith("0")
    ? "254" + phone.slice(1)
    : phone;

  return {
    Provider: "MPESA",
    phone_number: formattedPhone,
    amount: Number(amount),
    account_id: process.env.PAYHERO_ACCOUNT_ID,
    reference: `SUB-${plan}-${userId}`,
    description: `Sports Subscription - ${plan}`,
    callback_url: getCallbackUrl(),
  };
};

/* =========================
   AUTH HEADER (FIXED)
========================= */
const buildAuthHeader = (): Record<string, string> => {
  const apiUser = process.env.PAYHERO_API_USERNAME;
  const apiPass = process.env.PAYHERO_API_PASSWORD;
  const apiKey = process.env.PAYHERO_API_KEY;
  const basicToken = process.env.PAYHERO_BASIC_AUTH_TOKEN;

  let authorization: string | null = null;

  if (basicToken) {
    authorization = basicToken.startsWith("Basic ")
      ? basicToken
      : `Basic ${basicToken}`;
  } else if (apiUser && apiPass) {
    const token = Buffer.from(`${apiUser}:${apiPass}`).toString("base64");
    authorization = `Basic ${token}`;
  } else if (apiKey) {
    authorization = `Bearer ${apiKey}`;
  }

  if (!authorization) return {};

  return {
    Authorization: authorization,
  };
};

/* =========================
   API ROUTE
========================= */
export async function POST(req: Request) {
  try {
    const { phone, amount, plan, userId } =
      (await req.json()) as CheckoutRequest;

    // VALIDATION
    if (!phone || !amount || !plan || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing fields" },
        { status: 400 }
      );
    }

    const accountId = process.env.PAYHERO_ACCOUNT_ID;

    if (!accountId) {
      return NextResponse.json(
        { success: false, message: "Missing PayHero account id" },
        { status: 500 }
      );
    }

    // AUTH HEADERS
    const authHeader = buildAuthHeader();

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(authHeader.Authorization ? authHeader : {}),
    };

    if (!headers.Authorization) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing PayHero authentication config",
        },
        { status: 500 }
      );
    }

    // PAYHERO URL (NO ACCOUNT IN URL)
    const url = `${process.env.PAYHERO_CHECKOUT_URL}/payments`;

    console.log("🔥 PAYHERO REQUEST:", {
      url,
      phone,
      amount,
      plan,
      userId,
    });

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(
        buildPaymentBody(phone, amount, plan, userId)
      ),
    });

    const text = await response.text();

    console.log("🔥 PAYHERO RAW RESPONSE:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }

    if (!response.ok) {
      console.log("❌ PAYHERO ERROR:", data);

      return NextResponse.json(
        {
          success: false,
          message: data?.error_message || "Payment failed",
          error: data,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "STK push sent",
      data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Server error",
      },
      { status: 500 }
    );
  }
}