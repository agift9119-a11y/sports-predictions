"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [sport, setSport] = useState("Football");
  const [prediction, setPrediction] = useState("");
  const [odds, setOdds] = useState("");
  const [confidence, setConfidence] = useState("");
  const [matchDatetime, setMatchDatetime] = useState("");
  const [isPremium, setIsPremium] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/admin/login");
        return;
      }
      setUser(data.user);
      setLoading(false);
    };
    getUser();
  }, [router]);

  const savePrediction = async (publish = true) => {
    setSaving(true);
    try {
      const payload = {
        title,
        sport,
        prediction,
        odds,
        confidence: Number(confidence || 0),
        match_datetime: matchDatetime || new Date().toISOString(),
        is_premium: isPremium,
        analysis,
      };

      const res = await fetch("/api/admin/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to save");

      // quick reset
      setTitle("");
      setPrediction("");
      setOdds("");
      setConfidence("");
      setMatchDatetime("");
      setIsPremium(false);
      setAnalysis("");

      alert("Prediction saved");
    } catch (err: any) {
      alert(err?.message || String(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#081018,#0f3460)", padding: 20 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", background: "rgba(255,255,255,0.03)", padding: 20, borderRadius: 12 }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ color: "#fff" }}>Admin Dashboard</h2>
          <div>
            <button onClick={() => supabase.auth.signOut().then(() => router.push('/'))} style={{ padding: 8, background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: '#fff', borderRadius: 8 }}>Logout</button>
          </div>
        </header>

        <section style={{ marginTop: 16 }}>
          <h3 style={{ color: '#bdbdbd' }}>Quick Add Prediction</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Match Title" />
            <select value={sport} onChange={(e) => setSport(e.target.value)}>
              <option>Football</option>
              <option>Basketball</option>
              <option>Tennis</option>
            </select>
            <input value={prediction} onChange={(e) => setPrediction(e.target.value)} placeholder="Prediction" />
            <input value={odds} onChange={(e) => setOdds(e.target.value)} placeholder="Odds" />
            <input value={confidence} onChange={(e) => setConfidence(e.target.value)} placeholder="Confidence %" />
            <input value={matchDatetime} onChange={(e) => setMatchDatetime(e.target.value)} placeholder="Match Date & Time (ISO)" />
            <label style={{ gridColumn: '1 / -1' }}><input type="checkbox" checked={isPremium} onChange={(e) => setIsPremium(e.target.checked)} /> Premium</label>
            <textarea value={analysis} onChange={(e) => setAnalysis(e.target.value)} placeholder="Analysis notes" style={{ gridColumn: '1 / -1' }} />
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button onClick={() => savePrediction(false)} disabled={saving} style={{ padding: 10, background: '#888', borderRadius: 8 }}>Save Draft</button>
            <button onClick={() => savePrediction(true)} disabled={saving} style={{ padding: 10, background: '#00ff88', borderRadius: 8, fontWeight: 700 }}>Publish Prediction</button>
          </div>
        </section>
      </div>
    </div>
  );
}
