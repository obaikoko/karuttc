import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { COACHES, LEADERSHIP } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Coaches",
  description: "Meet the coaching staff at Karu TTC — Sharafa MIP and MOF (Man on Fire).",
};

export default function CoachesPage() {
  return (
    <>
      <PageHero tag="Coaching Staff" title="Trained by the" accentTitle="Best in Karu" subtitle="Our coaches bring competitive fire, sharp technical knowledge, and a genuine passion for developing every player." />

      <section className="section">
        <div className="container">
          {COACHES.map((c, i) => (
            <div key={c.slug} id={c.slug} className="coaches-detail-grid" style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1fr 1.6fr" : "1.6fr 1fr", gap: 60, marginBottom: 80, paddingBottom: 80, borderBottom: i < COACHES.length - 1 ? "1px solid var(--border)" : "none", alignItems: "start" }}>

              {/* Card */}
              <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <div className="card" style={{ padding: "52px 36px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: c.color }} />
                  <div style={{ fontSize: 80, marginBottom: 20 }}>{c.icon}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: c.color, marginBottom: 10 }}>{c.role}</div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: 48, letterSpacing: 2, marginBottom: 6 }}>{c.name}</h2>
                  <div style={{ fontSize: 18, color: "var(--text-dim)", fontStyle: "italic", marginBottom: 20 }}>&ldquo;{c.nickname}&rdquo;</div>
                  <div style={{ display: "inline-block", background: `${c.color}20`, border: `1px solid ${c.color}50`, color: c.color, padding: "8px 20px", borderRadius: 100, fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
                    {c.specialty}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                <div className="section-tag">{c.role}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,4vw,52px)", letterSpacing: 1, marginBottom: 8, lineHeight: 1.1 }}>{c.name}</h3>
                <div style={{ fontSize: 18, color: c.color, fontWeight: 600, marginBottom: 24, fontStyle: "italic" }}>Known as &ldquo;{c.nickname}&rdquo;</div>
                <p style={{ fontSize: 16, color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 36, fontWeight: 300 }}>{c.bio}</p>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 16 }}>What to Expect in Sessions</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {c.highlights.map(h => (
                      <div key={h} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <CheckCircle size={16} style={{ color: c.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 15, color: "rgba(255,255,255,0.8)" }}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="section section--dark">
        <div className="container" style={{ maxWidth: 860 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-tag">Club Leadership</div>
            <h2 className="section-title">Guided by <span className="accent">Champions</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24 }} className="coaches-grid">
            {LEADERSHIP.map(l => (
              <div key={l.title} className="card" style={{ padding: "36px 32px", display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ fontSize: 48, flexShrink: 0 }}>{l.icon}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--orange)", marginBottom: 6 }}>{l.title}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: 0.5, marginBottom: 4 }}>{l.name}</div>
                  <div style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic" }}>&ldquo;{l.nickname}&rdquo;</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-tag">Come Train</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Ready to Learn from <span className="accent">MIP & MOF?</span></h2>
          <p style={{ color: "var(--text-dim)", maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7, fontWeight: 300 }}>Come find us behind World Gate Shopping Centre, Karu. Your first session is free.</p>
          <Link href="/contact" className="btn-primary">Book a Free Session →</Link>
        </div>
      </section>
    </>
  );
}
