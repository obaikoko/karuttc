import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,107,53,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,53,0.04) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 80, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>🏓</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(80px,15vw,160px)", lineHeight: 1, color: "var(--orange)", opacity: 0.15, letterSpacing: -4, marginBottom: -20 }}>404</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px,5vw,52px)", letterSpacing: 2, marginBottom: 16 }}>Ball Out of Bounds</h1>
        <p style={{ color: "var(--text-dim)", fontSize: 18, marginBottom: 40, fontWeight: 300 }}>This page doesn&apos;t exist. Let&apos;s get you back to the table.</p>
        <Link href="/" className="btn-primary">Back to Home →</Link>
      </div>
    </section>
  );
}
