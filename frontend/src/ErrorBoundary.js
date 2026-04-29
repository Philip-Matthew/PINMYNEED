import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unknown error" };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            background: "#0d1117",
            color: "#f0f6fc",
            fontFamily: "'DM Sans', sans-serif",
            gap: "16px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "40px" }}>⚠️</div>
          <h2 style={{ fontSize: "20px", fontWeight: 600, margin: 0 }}>
            Something went wrong
          </h2>
          <p style={{ color: "#6b7280", maxWidth: "400px", fontSize: "14px" }}>
            {this.state.message}
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: "10px 24px",
              borderRadius: "8px",
              border: "none",
              background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
              color: "#0a0a0f",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
