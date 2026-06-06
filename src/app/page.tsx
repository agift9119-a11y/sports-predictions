export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0f3460 100%)",
      color: "white",
      padding: "0",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflow: "hidden"
    }}>
      {/* HERO SECTION */}
      <section style={{
        textAlign: "center",
        paddingTop: "120px",
        paddingBottom: "80px",
        background: "linear-gradient(180deg, rgba(0,255,136,0.1) 0%, rgba(11,111,157,0.05) 100%)",
        position: "relative"
      }}>
        <div style={{
          position: "absolute",
          top: "0",
          left: "0",
          right: "0",
          bottom: "0",
          opacity: "0.05",
          backgroundImage: "radial-gradient(circle at 20% 50%, #00ff88, transparent 50%), radial-gradient(circle at 80% 80%, #0b6f9d, transparent 50%)",
          pointerEvents: "none"
        }} />
        
        <h1 style={{
          fontSize: "64px",
          fontWeight: "900",
          margin: "0 0 20px 0",
          background: "linear-gradient(135deg, #00ff88 0%, #0b6f9d 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "-1px"
        }}>
          ELITE SPORTS ANALYSIS
        </h1>

        <p style={{
          marginTop: "15px",
          color: "#bbb",
          fontSize: "20px",
          fontWeight: "300",
          maxWidth: "600px",
          margin: "15px auto 0"
        }}>
          Data-driven predictions for Football, Basketball & Tennis
        </p>

        <p style={{
          marginTop: "10px",
          color: "#999",
          fontSize: "16px",
          fontWeight: "300"
        }}>
          Get expert insights. Make winning decisions.
        </p>

        <div style={{
          marginTop: "50px",
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          <a href="/login" style={{
            display: "inline-block",
            padding: "14px 32px",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            color: "white",
            textDecoration: "none",
            border: "2px solid #00ff88",
            cursor: "pointer",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "16px",
            transition: "all 0.3s ease",
            backdropFilter: "blur(10px)"
          }}>
            Login
          </a>

          <a href="/signup" style={{
            display: "inline-block",
            padding: "14px 32px",
            backgroundColor: "#00ff88",
            color: "#0a0a0a",
            textDecoration: "none",
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "16px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            boxShadow: "0 8px 32px rgba(0, 255, 136, 0.3)"
          }}>
            Sign Up
          </a>

          <a href="/subscribe" style={{
            display: "inline-block",
            padding: "14px 32px",
            background: "linear-gradient(135deg, #0b6f9d 0%, #0f3460 100%)",
            color: "white",
            textDecoration: "none",
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "16px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            boxShadow: "0 8px 32px rgba(11, 111, 157, 0.3)"
          }}>
            Subscribe Now
          </a>
        </div>
      </section>

      {/* PRICING */}
      <section style={{
        marginTop: "60px",
        paddingBottom: "100px",
        paddingLeft: "40px",
        paddingRight: "40px"
      }}>
        <h2 style={{
          textAlign: "center",
          fontSize: "48px",
          fontWeight: "700",
          marginBottom: "15px",
          color: "#fff"
        }}>Subscription Plans</h2>
        
        <p style={{
          textAlign: "center",
          color: "#aaa",
          fontSize: "18px",
          marginBottom: "60px",
          maxWidth: "500px",
          margin: "15px auto 60px"
        }}>Choose the perfect plan for your analysis needs</p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          <div style={{
            backgroundColor: "rgba(17, 17, 17, 0.8)",
            padding: "30px",
            width: "220px",
            border: "1px solid #333",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            position: "relative"
          }}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "10px", marginTop: "0" }}>Daily</h3>
            <p style={{ color: "#aaa", marginBottom: "15px", fontSize: "14px" }}>Perfect for testing</p>
            <p style={{ fontSize: "32px", fontWeight: "900", margin: "15px 0", color: "#00ff88" }}>KSh 200</p>
            <p style={{ color: "#777", fontSize: "13px" }}>24-hour access</p>
          </div>

          <div style={{
            backgroundColor: "rgba(17, 17, 17, 0.8)",
            padding: "30px",
            width: "220px",
            border: "1px solid #333",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            cursor: "pointer"
          }}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "10px", marginTop: "0" }}>Weekly</h3>
            <p style={{ color: "#aaa", marginBottom: "15px", fontSize: "14px" }}>Trending choice</p>
            <p style={{ fontSize: "32px", fontWeight: "900", margin: "15px 0", color: "#00ff88" }}>KSh 1,000</p>
            <p style={{ color: "#777", fontSize: "13px" }}>7-day access</p>
          </div>

          <div style={{
            backgroundColor: "rgba(17, 17, 17, 0.9)",
            padding: "30px",
            width: "220px",
            border: "2px solid #00ff88",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            position: "relative",
            transform: "scale(1.05)",
            boxShadow: "0 12px 48px rgba(0, 255, 136, 0.2)"
          }}>
            <div style={{
              position: "absolute",
              top: "-12px",
              right: "20px",
              backgroundColor: "#00ff88",
              color: "#0a0a0a",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "700"
            }}>POPULAR</div>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "10px", marginTop: "0" }}>Monthly</h3>
            <p style={{ color: "#aaa", marginBottom: "15px", fontSize: "14px" }}>Best value</p>
            <p style={{ fontSize: "32px", fontWeight: "900", margin: "15px 0", color: "#00ff88" }}>KSh 3,000</p>
            <p style={{ color: "#777", fontSize: "13px" }}>30-day access</p>
          </div>

          <div style={{
            backgroundColor: "rgba(17, 17, 17, 0.8)",
            padding: "30px",
            width: "220px",
            border: "1px solid #0b6f9d",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            cursor: "pointer"
          }}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "10px", marginTop: "0" }}>Yearly</h3>
            <p style={{ color: "#aaa", marginBottom: "15px", fontSize: "14px" }}>Maximum savings</p>
            <p style={{ fontSize: "32px", fontWeight: "900", margin: "15px 0", color: "#0b6f9d" }}>KSh 5,000</p>
            <p style={{ color: "#777", fontSize: "13px" }}>365-day access</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        marginTop: "60px",
        textAlign: "center",
        color: "#555",
        paddingBottom: "40px",
        borderTop: "1px solid #222",
        fontSize: "14px"
      }}>
        <p>© 2026 Elite Sports Analysis. All rights reserved.</p>
        <p style={{ marginTop: "10px", fontSize: "12px", color: "#444" }}>
          Need help? Call us for expert assistance
        </p>
      </footer>

    </main>
  );
}
