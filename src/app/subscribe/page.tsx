"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

const PLAN_PRICES: Record<string, number> = {
  daily: 200,
  weekly: 1000,
  monthly: 3000,
  yearly: 5000,
};

export default function SubscribePage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        window.location.href = "/login";
        return;
      }

      setUserId(data.user.id);
      setLoading(false);
    };

    init();
  }, []);

  const subscribe = async () => {
    if (!selected) return alert("Select plan");
    if (!phone) return alert("Enter phone number");
    if (!userId) return alert("Login required");

    setProcessing(true);

    const amount = PLAN_PRICES[selected];

    const res = await fetch("/api/payhero/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone,
        amount,
        plan: selected,
        userId,
      }),
    });

    const data = await res.json();

    setProcessing(false);

    if (!res.ok) {
      alert(data.message || "Payment failed");
      return;
    }

    alert("STK push sent to your phone 📲");
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20, color: "white" }}>
      <h1>Subscribe</h1>

      <input
        placeholder="Enter M-Pesa number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: 10, marginBottom: 10 }}
      />

      <div>
        {Object.keys(PLAN_PRICES).map((p) => (
          <button
            key={p}
            onClick={() => setSelected(p)}
            style={{
              margin: 5,
              padding: 10,
              background: selected === p ? "green" : "gray",
            }}
          >
            {p} - KES {PLAN_PRICES[p]}
          </button>
        ))}
      </div>

      <button
        onClick={subscribe}
        disabled={processing}
        style={{ marginTop: 20, padding: 10 }}
      >
        {processing ? "Processing..." : "Proceed to Pay"}
      </button>
    </div>
  );
}