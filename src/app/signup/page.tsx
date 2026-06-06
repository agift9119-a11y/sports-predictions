"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signup = async () => {
    if (!email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    const { error } = await supabase!.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Account created! Check your email to verify.");
      window.location.href = "/subscribe";
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0f3460 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        backgroundColor: "rgba(17, 17, 17, 0.9)",
        padding: "50px",
        borderRadius: "16px",
        width: "100%",
        maxWidth: "420px",
        border: "1px solid #333",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 32px rgba(0, 255, 136, 0.1)"
      }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "900",
          textAlign: "center",
          marginBottom: "10px",
          background: "linear-gradient(135deg, #00ff88 0%, #0b6f9d 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>Join Elite</h1>
        
        <p style={{
          textAlign: "center",
          color: "#aaa",
          fontSize: "14px",
          marginBottom: "30px"
        }}>Create your account to access premium sports analysis</p>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          disabled={loading}
          onKeyPress={(e) => e.key === "Enter" && signup()}
          style={{
            display: "block",
            width: "100%",
            margin: "15px 0",
            padding: "14px 16px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            color: "white",
            border: "1px solid #444",
            borderRadius: "8px",
            fontSize: "14px",
            boxSizing: "border-box",
            transition: "all 0.3s ease"
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#00ff88")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#444")}
        />

        <input
          placeholder="Password (min 8 characters)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          onKeyPress={(e) => e.key === "Enter" && signup()}
          style={{
            display: "block",
            width: "100%",
            margin: "15px 0",
            padding: "14px 16px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            color: "white",
            border: "1px solid #444",
            borderRadius: "8px",
            fontSize: "14px",
            boxSizing: "border-box",
            transition: "all 0.3s ease"
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#00ff88")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#444")}
        />

        <input
          placeholder="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
          onKeyPress={(e) => e.key === "Enter" && signup()}
          style={{
            display: "block",
            width: "100%",
            margin: "15px 0",
            padding: "14px 16px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            color: "white",
            border: "1px solid #444",
            borderRadius: "8px",
            fontSize: "14px",
            boxSizing: "border-box",
            transition: "all 0.3s ease"
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#00ff88")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#444")}
        />

        <button
          onClick={signup}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#00ff88",
            color: "#0a0a0a",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: "20px",
            opacity: loading ? 0.7 : 1,
            transition: "all 0.3s ease",
            boxShadow: "0 8px 32px rgba(0, 255, 136, 0.3)"
          }}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p style={{
          textAlign: "center",
          color: "#777",
          fontSize: "14px",
          marginTop: "20px"
        }}>
          Already have an account?{" "}
          <Link href="/login" style={{
            color: "#00ff88",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}