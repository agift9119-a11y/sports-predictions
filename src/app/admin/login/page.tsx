"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    // Redirect to admin dashboard
    router.push("/admin/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#081018,#0f3460)" }}>
      <div style={{ background: "rgba(255,255,255,0.03)", padding: 24, borderRadius: 12, width: 420 }}>
        <h2 style={{ color: "#fff", margin: 0 }}>Admin Login</h2>
        <p style={{ color: "#bdbdbd" }}>Sign in to manage predictions</p>

        {error && <div style={{ color: "#ff8080", marginBottom: 8 }}>{error}</div>}

        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: 10, marginBottom: 8 }} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: 10, marginBottom: 8 }} />

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={submit} disabled={loading} style={{ flex: 1, padding: 10, background: "#00ff88", border: "none", borderRadius: 8, fontWeight: 700 }}>{loading ? "Signing in..." : "Sign in"}</button>
        </div>
      </div>
    </div>
  );
}
