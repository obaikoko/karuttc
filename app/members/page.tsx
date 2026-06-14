import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { MEMBERS, LEADERSHIP, COACHES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Members",
  description: "Meet all 46 members of Karu Table Tennis Club, Karu, Abuja.",
};

const AVATARS = ["🏓","⚡","🔥","🎯","🥇","💪","🎮","🏆","⭐","🌟","🎲","🎳","🃏","🎪","🎨","🎭","🎬","🎤","🎸","🥊","🤺","🏹","🎯","🛡️","⚔️","🔮","🌀","💎","🔱","⚜️","🏅","🎖️","🥋","🤼","🧠","👊","🦅","🦁","🐯","🦊","🦈","🐉","🌊","⚡","🔥","🌪️"];

export default function MembersPage() {
  return (
    <>
      <PageHero tag="Club Roster" title="The Karu TTC" accentTitle="Family" subtitle={`${MEMBERS.length} members united by one love — table tennis. Behind World Gate Shopping Centre, Karu, Abuja.`} />

      {/* Leadership & Coaches strip */}
      <section style={{ background: "var(--bg-mid)", padding: "60px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="section-tag">Club Officials</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px,4vw,44px)" }}>Leadership & <span className="accent">Coaches</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="programs-grid">
            {[...LEADERSHIP.map(l => ({ name: l.name, sub: l.title, badge: l.icon, highlight: true })),
              ...COACHES.map(c => ({ name: c.name, sub: c.role, badge: c.icon, highlight: false }))
            ].map((p, i) => (
              <div key={i} className="card" style={{ padding: "28px 24px", textAlign: "center", position: "relative", overflow: "hidden", borderColor: p.highlight ? "rgba(255,107,53,0.3)" : undefined }}>
                {p.highlight && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,var(--orange),#FFD700)" }} />}
                <div style={{ fontSize: 40, marginBottom: 12 }}>{p.badge}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--orange)", marginBottom: 6 }}>{p.sub}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: 0.5 }}>{p.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full member roster */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 48 }}>
            <div>
              <div className="section-tag">Active Members</div>
              <h2 className="section-title">All <span className="accent">{MEMBERS.length} Players</span></h2>
            </div>
            <div style={{ background: "var(--orange-dim)", border: "1px solid var(--orange-border)", borderRadius: 12, padding: "16px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, color: "var(--orange)", lineHeight: 1 }}>{MEMBERS.length}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Members</div>
            </div>
          </div>

          <div className="members-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
            {MEMBERS.map((m, i) => (
              <div
                key={m.id}
                className="card"
                style={{ padding: "20px 20px", display: "flex", alignItems: "center", gap: 14, position: "relative", overflow: "hidden" }}
              >
                {/* Number badge */}
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--orange-dim)", border: "1px solid var(--orange-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "var(--orange)", letterSpacing: 0 }}>{m.id}</span>
                </div>
                {/* Avatar emoji */}
                <div style={{ fontSize: 22, flexShrink: 0 }}>{AVATARS[i % AVATARS.length]}</div>
                {/* Name */}
                <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{m.name}</div>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div style={{ marginTop: 60, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "32px 36px", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <div style={{ fontSize: 48 }}>🏓</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: 0.5, marginBottom: 8 }}>Want to be on this list?</div>
              <p style={{ color: "var(--text-dim)", fontSize: 15, lineHeight: 1.6, fontWeight: 300 }}>
                Membership is open to all levels — from first-timers to competitive players. Come down to the club behind World Gate Shopping Centre, Karu, and join the family.
              </p>
            </div>
            <Link href="/contact" className="btn-primary" style={{ flexShrink: 0 }}>Join the Club →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
