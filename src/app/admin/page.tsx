"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

type Sport = "Football" | "Basketball" | "Tennis";
type MarketOptions = Record<Sport, Record<string, string[]>>;
type RevenueSummary = {
  totalRevenue: number;
  todayRevenue: number;
  monthRevenue: number;
  paymentsCount: number;
  planRevenue: Record<string, { count: number; revenue: number }>;
  recentPayments: Array<{
    id?: string;
    plan?: string | null;
    amount?: number | string | null;
    phone?: string | null;
    transaction_id?: string | null;
    paid_at?: string | null;
    created_at?: string | null;
  }>;
};

const marketOptions: MarketOptions = {
  Football: {
    "Match Result": ["Home Win", "Draw", "Away Win"],
    "Goals Markets": ["Over 1.5", "Over 2.5", "Under 2.5"],
    BTTS: ["BTTS Yes", "BTTS No"],
    "Double Chance": ["1X", "X2", "12"],
    Handicap: ["-1.5 Home", "+1.5 Away"],
  },
  Basketball: {
    Winner: ["Home Win", "Away Win"],
    Totals: ["Over 180.5", "Under 180.5"],
  },
  Tennis: {
    Winner: ["Player 1", "Player 2"],
  },
};

export default function AdminPage() {
  const [step, setStep] = useState(1);
  const [revenue, setRevenue] = useState<RevenueSummary | null>(null);
  const [revenueError, setRevenueError] = useState("");
  const [sport, setSport] = useState<Sport>("Football");
  const [marketType, setMarketType] = useState("");
  const [market, setMarket] = useState("");
  const [home, setHome] = useState("");
  const [away, setAway] = useState("");
  const [odds, setOdds] = useState("");
  const [confidence, setConfidence] = useState("");
  const [league, setLeague] = useState("");
  const [premium, setPremium] = useState(false);

  useEffect(() => {
    const loadRevenue = async () => {
      const response = await fetch("/api/admin/revenue");
      const data = await response.json();

      if (!response.ok) {
        setRevenueError(data.error || "Unable to load revenue");
        return;
      }

      setRevenue(data);
    };

    loadRevenue();
  }, []);

  const money = (amount: number) =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0,
    }).format(amount);

  const publish = async () => {
    const { error } = await supabase.from("predictions").insert([
      {
        title: `${home} vs ${away}`,
        sport,
        league,
        prediction: market,
        odds: Number(odds),
        confidence: Number(confidence),
        premium,
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Prediction published");
    setStep(1);
    setHome("");
    setAway("");
    setMarket("");
    setMarketType("");
    setOdds("");
    setConfidence("");
    setLeague("");
    setPremium(false);
  };

  return (
    <main className="book-page">
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">SA</span>
            <span className="brand-copy">
              Sports Analysis
              <small>Admin trading desk</small>
            </span>
          </Link>
          <nav className="nav">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/subscribe">Subscribe</Link>
          </nav>
        </div>
      </header>

      <section className="content-band">
        <div className="shell">
          <div className="section-header" style={{ border: "1px solid var(--line)", borderRadius: 8, marginBottom: 18 }}>
            <div>
              <h1 className="section-title" style={{ fontSize: 24 }}>Admin Revenue Dashboard</h1>
              <p className="fine" style={{ margin: "6px 0 0" }}>Track earnings, subscriptions, and publishing.</p>
            </div>
            <span className="badge">{sport}</span>
          </div>

          {revenueError ? (
            <section className="panel" style={{ padding: 18, marginBottom: 18 }}>
              <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>Revenue setup needed</h2>
              <p className="muted" style={{ margin: 0 }}>
                {revenueError}. Run the Supabase SQL setup file added to this project, then successful callbacks will populate earnings.
              </p>
            </section>
          ) : (
            <section className="stats-grid">
              <div className="stat-card">
                <span className="fine">Total Earnings</span>
                <strong style={{ color: "var(--green)" }}>{money(revenue?.totalRevenue ?? 0)}</strong>
              </div>
              <div className="stat-card">
                <span className="fine">Today</span>
                <strong>{money(revenue?.todayRevenue ?? 0)}</strong>
              </div>
              <div className="stat-card">
                <span className="fine">This Month</span>
                <strong>{money(revenue?.monthRevenue ?? 0)}</strong>
              </div>
              <div className="stat-card">
                <span className="fine">Paid Orders</span>
                <strong style={{ color: "var(--gold)" }}>{revenue?.paymentsCount ?? 0}</strong>
              </div>
            </section>
          )}

          {revenue && (
            <div className="layout-grid" style={{ gridTemplateColumns: "minmax(0, 1fr) 360px", marginBottom: 18 }}>
              <section className="panel">
                <div className="section-header">
                  <h2 className="section-title">Recent Payments</h2>
                  <span className="board-sub">Latest 10</span>
                </div>
                {revenue.recentPayments.length === 0 ? (
                  <p className="muted" style={{ padding: 16, margin: 0 }}>No successful payments recorded yet.</p>
                ) : (
                  revenue.recentPayments.map((payment) => (
                    <div className="match-row" key={payment.transaction_id ?? payment.id}>
                      <div className="teams">
                        <div className="league">{payment.plan ?? "unknown"} plan</div>
                        <div className="fixture">{money(Number(payment.amount ?? 0))}</div>
                        <div className="pick">{payment.phone ?? "No phone"} / {payment.transaction_id ?? "No transaction id"}</div>
                      </div>
                      <div className="odd" style={{ gridColumn: "span 3" }}>
                        <span>Paid</span>
                        {payment.paid_at ? new Date(payment.paid_at).toLocaleDateString() : "Today"}
                      </div>
                    </div>
                  ))
                )}
              </section>

              <aside className="panel">
                <div className="section-header">
                  <h2 className="section-title">Plan Revenue</h2>
                </div>
                <div style={{ padding: 16, display: "grid", gap: 10 }}>
                  {Object.entries(revenue.planRevenue).map(([plan, summary]) => (
                    <div className="menu-item" style={{ paddingInline: 0 }} key={plan}>
                      <span>{plan} ({summary.count})</span>
                      <strong>{money(summary.revenue)}</strong>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          )}

          <section className="panel" style={{ padding: 20, maxWidth: 760 }}>
            <h2 style={{ marginTop: 0 }}>Publish Prediction</h2>
            <p className="fine">Step {step} of 3</p>
            {step === 1 && (
              <div>
                <h2 style={{ marginTop: 0 }}>Select sport</h2>
                <div className="form-field">
                  <label htmlFor="sport">Sport</label>
                  <select
                    id="sport"
                    className="input"
                    value={sport}
                    onChange={(event) => {
                      setSport(event.target.value as Sport);
                      setMarketType("");
                      setMarket("");
                    }}
                  >
                    <option>Football</option>
                    <option>Basketball</option>
                    <option>Tennis</option>
                  </select>
                </div>
                <button className="btn primary" style={{ marginTop: 20 }} onClick={() => setStep(2)}>
                  Next
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ marginTop: 0 }}>Choose market</h2>
                <div className="form-field">
                  <label htmlFor="marketType">Market type</label>
                  <select
                    id="marketType"
                    className="input"
                    value={marketType}
                    onChange={(event) => {
                      setMarketType(event.target.value);
                      setMarket("");
                    }}
                  >
                    <option value="">Select market</option>
                    {Object.keys(marketOptions[sport]).map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {marketType && (
                  <div className="form-field">
                    <label htmlFor="market">Selection</label>
                    <select
                      id="market"
                      className="input"
                      value={market}
                      onChange={(event) => setMarket(event.target.value)}
                    >
                      <option value="">Select option</option>
                      {marketOptions[sport][marketType].map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  <button className="btn" onClick={() => setStep(1)}>Back</button>
                  <button className="btn primary" onClick={() => setStep(3)} disabled={!market}>Next</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 style={{ marginTop: 0 }}>Match details</h2>
                <div className="form-field">
                  <label htmlFor="home">Home team / player</label>
                  <input id="home" className="input" value={home} onChange={(event) => setHome(event.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="away">Away team / player</label>
                  <input id="away" className="input" value={away} onChange={(event) => setAway(event.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="league">League</label>
                  <input id="league" className="input" value={league} onChange={(event) => setLeague(event.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="odds">Odds</label>
                  <input id="odds" className="input" value={odds} onChange={(event) => setOdds(event.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="confidence">Confidence %</label>
                  <input id="confidence" className="input" value={confidence} onChange={(event) => setConfidence(event.target.value)} />
                </div>
                <label className="menu-item" style={{ marginTop: 16, paddingInline: 0 }}>
                  <span>Premium prediction</span>
                  <input type="checkbox" checked={premium} onChange={() => setPremium((value) => !value)} />
                </label>
                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  <button className="btn" onClick={() => setStep(2)}>Back</button>
                  <button className="btn primary" onClick={publish}>Publish</button>
                </div>
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
