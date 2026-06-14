"use client";
import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SCHEDULE } from "@/lib/data";

const LEVEL_COLORS: Record<string, string> = {
  "All Levels": "#FF6B35",
  Intermediate: "#00D4FF",
  Advanced: "#FFD700",
  Beginner: "#7CFF6B",
};

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <>
      <PageHero tag="Weekly Schedule" title="Find Your" accentTitle="Session" subtitle="Sessions run through the week for all programs and levels. Members get priority — contact us to reserve your spot." />

      <section className="section">
        <div className="container">
          <div className="schedule-wrap" style={{ display: "grid", gridTemplateColumns: "200px 1fr", border: "1px solid var(--border)", borderRadius: 20, overflow: "hidden", marginBottom: 60 }}>
            {/* Day tabs */}
            <div className="schedule-days" style={{ display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.02)", borderRight: "1px solid var(--border)" }}>
              {SCHEDULE.map((s, i) => (
                <button key={i} onClick={() => setActiveDay(i)} style={{ background: activeDay === i ? "rgba(255,107,53,0.12)" : "none", border: "none", borderBottom: "1px solid var(--border)", borderLeft: activeDay === i ? "3px solid var(--orange)" : "3px solid transparent", color: activeDay === i ? "var(--orange)" : "var(--text-dim)", padding: "18px 20px", textAlign: "left", cursor: "pointer", fontSize: 15, fontWeight: 600, transition: "all 0.2s", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {s.day}
                  <span style={{ background: "rgba(255,107,53,0.15)", color: "var(--orange)", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 100 }}>{s.sessions.length}</span>
                </button>
              ))}
            </div>

            {/* Session detail */}
            <div style={{ padding: "40px 48px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 48, letterSpacing: 2, color: "var(--orange)", marginBottom: 32 }}>{SCHEDULE[activeDay].day}</div>
              {SCHEDULE[activeDay].sessions.map((s, i) => (
                <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderLeft: `4px solid ${LEVEL_COLORS[s.level] || "var(--orange)"}`, borderRadius: "0 12px 12px 0", padding: "20px 24px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{s.name}</div>
                    <div style={{ fontSize: 13, color: "var(--text-dim)" }}>🕐 {s.time} &nbsp;·&nbsp; 👤 {s.coach}</div>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: LEVEL_COLORS[s.level] || "var(--orange)", background: `${LEVEL_COLORS[s.level] || "var(--orange)"}18`, padding: "5px 12px", borderRadius: 100 }}>
                    {s.level}
                  </div>
                </div>
              ))}
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 24, fontStyle: "italic" }}>
                * Contact us to confirm session times and reserve your spot.
              </p>
            </div>
          </div>

          {/* Week grid */}
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="section-tag">Overview</div>
            <h2 className="section-title">Week at a <span className="accent">Glance</span></h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
              <thead>
                <tr>
                  {SCHEDULE.map(s => (
                    <th key={s.day} style={{ padding: "14px 10px", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--orange)", borderBottom: "1px solid var(--border)", textAlign: "left" }}>
                      {s.day.slice(0, 3)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {SCHEDULE.map((s, di) => (
                    <td key={di} style={{ padding: "10px", verticalAlign: "top", borderRight: "1px solid var(--border)" }}>
                      {s.sessions.map((sess, si) => (
                        <div key={si} style={{ background: `${LEVEL_COLORS[sess.level] || "var(--orange)"}18`, borderLeft: `3px solid ${LEVEL_COLORS[sess.level] || "var(--orange)"}`, borderRadius: "0 6px 6px 0", padding: "8px 10px", marginBottom: 8, fontSize: 12 }}>
                          <div style={{ fontWeight: 600, marginBottom: 2 }}>{sess.name}</div>
                          <div style={{ color: "var(--text-muted)" }}>{sess.time.split("–")[0].trim()}</div>
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ background: "linear-gradient(135deg,var(--orange) 0%,var(--orange-dark) 100%)", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px,5vw,56px)", letterSpacing: 2, marginBottom: 12 }}>Ready to Book?</h2>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", marginBottom: 32, fontWeight: 300 }}>Contact us to reserve your spot or learn about membership.</p>
        <Link href="/contact" style={{ background: "#fff", color: "var(--orange)", padding: "14px 36px", borderRadius: 6, fontSize: 16, fontWeight: 700, display: "inline-block" }}>Get in Touch →</Link>
      </section>
    </>
  );
}
