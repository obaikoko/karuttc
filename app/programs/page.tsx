import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { PROGRAMS } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Programs",
  description: "Training programs at Karu TTC — beginner, intermediate, competitive, and open play for all ages and levels.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero tag="Training Programs" title="A Program for" accentTitle="Every Player" subtitle="Whether you are brand new to the sport or a seasoned competitor, there is a session at Karu TTC built for you." />

      <section className="section">
        <div className="container">
          {PROGRAMS.map((p, i) => (
            <div key={p.slug} id={p.slug} className="about-grid" style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1fr 2fr" : "2fr 1fr", gap: 60, alignItems: "start", marginBottom: 80, paddingBottom: 80, borderBottom: i < PROGRAMS.length - 1 ? "1px solid var(--border)" : "none" }}>

              {/* Summary card */}
              <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <div className="card" style={{ padding: "40px 32px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: p.color }} />
                  <div style={{ fontSize: 52, marginBottom: 16 }}>{p.icon}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: p.color, marginBottom: 8 }}>{p.level}</div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: 30, letterSpacing: 1, marginBottom: 28 }}>{p.title}</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                    {[{ label: "Sessions", val: p.sessions }, { label: "Age", val: p.age }, { label: "Duration", val: p.duration }, { label: "Fee", val: p.fee }].map(d => (
                      <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 13, color: "var(--text-muted)", width: 70, flexShrink: 0 }}>{d.label}</span>
                        <span style={{ fontSize: 14, fontWeight: 600 }}>{d.val}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" style={{ display: "block", background: p.color, color: "#fff", padding: "13px 24px", borderRadius: 6, textAlign: "center", fontWeight: 700, fontSize: 15 }}>
                    Enquire Now
                  </Link>
                </div>
              </div>

              {/* Detail */}
              <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                <div className="section-tag">{p.level} Program</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,4vw,44px)", letterSpacing: 1, marginBottom: 20, lineHeight: 1.1 }}>{p.title}</h3>
                <p style={{ fontSize: 16, color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 32, fontWeight: 300 }}>{p.longDescription}</p>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 16 }}>Highlights</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {p.highlights.map(h => (
                      <div key={h} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <CheckCircle size={16} style={{ color: p.color, flexShrink: 0 }} />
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

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg,var(--orange) 0%,var(--orange-dark) 100%)", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px,5vw,56px)", letterSpacing: 2, marginBottom: 12 }}>Not Sure Where to Start?</h2>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", marginBottom: 32, fontWeight: 300 }}>Come in and we&apos;ll figure it out together. First session is always free.</p>
        <Link href="/contact" style={{ background: "#fff", color: "var(--orange)", padding: "14px 36px", borderRadius: 6, fontSize: 16, fontWeight: 700, display: "inline-block" }}>Get in Touch →</Link>
      </section>
    </>
  );
}
