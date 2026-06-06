"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Prediction = {
  id?: string;
  title?: string;
  sport?: string;
  league?: string | null;
  prediction?: string;
  confidence?: number;
  odds?: string | number;
  created_at?: string;
};

export default function DashboardPage() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPredictions = async () => {
      const { data, error } = await supabase
        .from("predictions")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setPredictions(data ?? []);
      }
      setLoading(false);
    };

    fetchPredictions();
  }, []);

  useEffect(() => {
    const channel = supabase
      .channel("public:predictions")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "predictions" }, (payload) => {
        setPredictions((prev) => [payload.new, ...(prev || [])]);
      })
      .subscribe();

    return () => {
      try {
        supabase.removeChannel(channel);
      } catch {
        // ignore
      }
    };
  }, []);

  if (loading) return <div style={{ padding: 20, color: "#ddd" }}>{"Loading predictions..."}</div>;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0a0a0a,#0f3460)", padding: 24, color: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>{"Today\u2019s Predictions"}</h1>
        <p style={{ color: '#bdbdbd' }}>Fresh sports predictions updated live</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: 16, marginTop: 16 }}>
          {predictions.length === 0 ? (
            <div style={{ color: '#bdbdbd' }}>No predictions yet.</div>
          ) : (
            predictions.map((item: Prediction) => (
              <div key={item.id ?? item.title} style={{ background: 'rgba(255,255,255,0.03)', padding: 16, borderRadius: 10 }}>
                <h3 style={{ margin: 0 }}>{item.title}</h3>
                <p style={{ margin: '6px 0', color: '#bdbdbd' }}>{item.sport} • {item.league ?? ''}</p>
                <p style={{ margin: '6px 0' }}><strong>Prediction:</strong> {item.prediction}</p>
                <p style={{ margin: '4px 0' }}><strong>Confidence:</strong> {item.confidence ?? 0}%</p>
                <p style={{ margin: '4px 0', color: '#00ff88' }}><strong>Odds:</strong> {item.odds}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}