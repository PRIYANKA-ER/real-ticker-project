import { useState, useEffect } from "react";

function App() {
  const [status, setStatus] = useState("loading");
  const [data, setData]     = useState(null);
  const [error, setError]   = useState(null);

  useEffect(() => {
    console.log("⏳ Fetching from backend...");

    fetch("http://localhost:8000/stocks")
      .then(res => {
        console.log("📡 Response status:", res.status);
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then(json => {
        console.log("✅ Data received:", json);
        setData(json);
        setStatus("success");
      })
      .catch(err => {
        console.error("❌ Fetch error:", err.message);
        setError(err.message);
        setStatus("error");
      });
  }, []);

  // ── Render based on status ──────────────────────────
  if (status === "loading") return (
    <div style={styles.center}>
      <p style={{ color: "#38bdf8", fontSize: 20 }}>⏳ Connecting to backend...</p>
      <p style={{ color: "#94a3b8", marginTop: 8 }}>
        Check: is <b>http://localhost:8000/stocks</b> returning data?
      </p>
    </div>
  );

  if (status === "error") return (
    <div style={styles.center}>
      <p style={{ color: "#f87171", fontSize: 20 }}>❌ Error: {error}</p>
      <div style={styles.errorBox}>
        <p>🔧 Try these fixes:</p>
        <ol style={{ marginTop: 8, lineHeight: 2 }}>
          <li>Is backend running? → <code>uvicorn main:app --reload --port 8000</code></li>
          <li>Open <a href="http://localhost:8000/stocks" style={{ color: "#38bdf8" }}>
            http://localhost:8000/stocks
          </a> — do you see JSON?</li>
          <li>Check browser Console (F12) for CORS errors</li>
        </ol>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "2rem", background: "#0f172a", minHeight: "100vh" }}>
      <h1 style={{ color: "#38bdf8" }}>✅ Backend Connected!</h1>
      <p style={{ color: "#94a3b8", marginBottom: "1rem" }}>
        {data.length} stocks loaded
      </p>
      <pre style={styles.pre}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

const styles = {
  center: {
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    height: "100vh", background: "#0f172a", color: "#e2e8f0",
    fontFamily: "Segoe UI, sans-serif", textAlign: "center", padding: "2rem"
  },
  errorBox: {
    marginTop: "1.5rem", background: "#1e293b",
    padding: "1.5rem", borderRadius: "12px",
    textAlign: "left", color: "#e2e8f0", maxWidth: 500
  },
  pre: {
    background: "#1e293b", padding: "1rem",
    borderRadius: "8px", color: "#4ade80",
    fontSize: "13px", overflowX: "auto"
  }
};

export default App;