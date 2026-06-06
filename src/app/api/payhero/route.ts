import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { phone, amount, plan, userId } = await req.json();

    // 🔐 Validate input
    if (!phone || !amount || !plan || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // 🔐 Load env variables
    const ACCOUNT_ID = process.env.PAYHERO_ACCOUNT_ID;
    const AUTH = process.env.PAYHERO_BASIC_AUTH;

    if (!ACCOUNT_ID || !AUTH) {
      return NextResponse.json(
        { success: false, message: "Missing PayHero credentials" },
        { status: 500 }
      );
    }

    // 📡 Send STK Push request to PayHero
    const response = await fetch(
      "https://backend.payhero.co.ke/api/v2/payments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${AUTH}`,
        },
        body: JSON.stringify({
          amount: Number(amount),
          phone_number: phone,
          account_id: Number(ACCOUNT_ID),

          // important for callback matching
          reference: `SUB-${plan}-${userId}`,
          description: `Sports Subscription - ${plan}`,
        }),
      }
    );

    const data = await response.json();

    // ❌ If PayHero rejects request
    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: data?.message || "Payment request failed",
          data,
        },
        { status: 400 }
      );
    }

    // ✅ STK Push sent successfully
    return NextResponse.json({
      success: true,
      message: "STK Push sent successfully",
      data,
    });

  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Server error",
      },
      { status: 500 }
    );
  }
}