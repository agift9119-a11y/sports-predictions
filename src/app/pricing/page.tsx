"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

const plans = [
  {
    name: "Free Plan",
    price: "0 KES",
    features: ["Free predictions", "Basic dashboard", "Limited updates"],
    premium: false,
  },
  {
    name: "Weekly Plan",
    price: "1,000 KES",
    features: ["Premium predictions", "Daily tips", "Priority updates", "VIP picks"],
    premium: true,
  },
  {
    name: "Monthly Plan",
    price: "3,000 KES",
    features: ["Everything in Weekly", "Full VIP access", "Higher confidence notes", "Exclusive markets"],
    premium: true,
  },
  {
    name: "Yearly Plan",
    price: "5,000 KES",
    features: ["Best value", "Long-term market reports", "Jackpot guidance", "VIP desk access"],
    premium: true,
  },
];

export default function PricingPage() {
  const router = useRouter();

  const subscribeFree = () => {
    router.push("/dashboard");
  };

  const subscribePremium = async (plan: string) => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.push("/login");
      return;
    }

    if (plan) {
      router.push("/subscribe");
    }
  };

  return (
    <main className="book-page">
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">SA</span>
            <span className="brand-copy">
              Sports Analysis
              <small>Pricing board</small>
            </span>
          </Link>
          <nav className="nav">
            <Link href="/">Markets</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/subscribe" className="pill active">Pay with M-Pesa</Link>
          </nav>
        </div>
      </header>

      <section className="content-band">
        <div className="shell">
          <div className="section-header" style={{ border: "1px solid var(--line)", borderRadius: 8, marginBottom: 18 }}>
            <div>
              <h1 className="section-title" style={{ fontSize: 24 }}>Subscription Markets</h1>
              <p className="fine" style={{ margin: "6px 0 0" }}>Pick the access level that matches your betting rhythm.</p>
            </div>
            <span className="badge">M-Pesa ready</span>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => (
              <section className={`plan-card ${plan.name === "Monthly Plan" ? "selected" : ""}`} key={plan.name}>
                {plan.name === "Monthly Plan" && <span className="badge">Most balanced</span>}
                <h3>{plan.name}</h3>
                <div className="price">{plan.price}</div>
                <div style={{ display: "grid", gap: 10, margin: "16px 0 18px" }}>
                  {plan.features.map((feature) => (
                    <div className="fine" key={feature} style={{ color: "#d9e5da" }}>
                      <span style={{ color: "var(--green)", fontWeight: 1000 }}>✓</span> {feature}
                    </div>
                  ))}
                </div>

                {plan.premium ? (
                  <button onClick={() => subscribePremium(plan.name)} className="btn primary" style={{ width: "100%" }}>
                    Subscribe
                  </button>
                ) : (
                  <button onClick={subscribeFree} className="btn" style={{ width: "100%" }}>
                    Continue Free
                  </button>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
