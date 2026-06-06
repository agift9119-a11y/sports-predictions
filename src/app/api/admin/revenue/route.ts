import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

type Payment = {
  id?: string;
  user_id?: string;
  plan?: string | null;
  amount?: number | string | null;
  phone?: string | null;
  reference?: string | null;
  transaction_id?: string | null;
  status?: string | null;
  paid_at?: string | null;
  created_at?: string | null;
};

const toAmount = (value?: number | string | null) => {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : 0;
};

const isSameDay = (date: Date, today: Date) =>
  date.getFullYear() === today.getFullYear() &&
  date.getMonth() === today.getMonth() &&
  date.getDate() === today.getDate();

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      const message = "Missing Supabase service configuration";
      return NextResponse.json({ success: false, error: message }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data, error } = await supabase
      .from("payments")
      .select("id, user_id, plan, amount, phone, reference, transaction_id, status, paid_at, created_at")
      .order("paid_at", { ascending: false })
      .limit(500);

    if (error) {
      return NextResponse.json(
        {
          success: false,
          setupRequired: true,
          error: error.message,
        },
        { status: 500 }
      );
    }

    const payments = (data ?? []) as Payment[];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const planRevenue: Record<string, { count: number; revenue: number }> = {};

    let totalRevenue = 0;
    let todayRevenue = 0;
    let monthRevenue = 0;

    for (const payment of payments) {
      const amount = toAmount(payment.amount);
      const paidAt = new Date(payment.paid_at ?? payment.created_at ?? "");
      const plan = payment.plan ?? "unknown";

      totalRevenue += amount;

      if (!planRevenue[plan]) {
        planRevenue[plan] = { count: 0, revenue: 0 };
      }

      planRevenue[plan].count += 1;
      planRevenue[plan].revenue += amount;

      if (!Number.isNaN(paidAt.getTime())) {
        if (isSameDay(paidAt, now)) {
          todayRevenue += amount;
        }

        if (paidAt.getMonth() === currentMonth && paidAt.getFullYear() === currentYear) {
          monthRevenue += amount;
        }
      }
    }

    return NextResponse.json({
      success: true,
      totalRevenue,
      todayRevenue,
      monthRevenue,
      paymentsCount: payments.length,
      planRevenue,
      recentPayments: payments.slice(0, 10),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
