import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { STATS, LEADERSHIP, COACHES } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "The story, leadership, and values of Karu Table Tennis Club — behind World Gate Shopping Centre, Karu, Abuja.",
};

const VALUES = [
  { icon: "🎯", title: "Precision", desc: "We focus on the fundamentals that separate good players from great ones." },
  { icon: "🤝", title: "Community", desc: "Every member matters. Karu TTC is a family first, a club second." },
  { icon: "🔥", title: "Passion", desc: "We play with fire. The love of the game drives everything we do." },
  { icon: "💪", title: "Discipline", desc: "Consistent effort and respect for the game are the foundation of improvement." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero tag="About Us" title="A Club Built on" accentTitle="Passion & Paddles" subtitle="Karu TTC is Abuja's home for table tennis — a tight-knit community behind World Gate Shopping Centre, Karu." />

      {/* Stats */}
      <section style={{ background: "var(--bg-mid)", padding: "60px 0" }}>
        <div className="container">
          <div className="stats-strip" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,107,53,0.15)", background: "rgba(255,107,53,0.12)" }}>
            {STATS.map((s, i) => (
              <div key={i} style={{ padding: "32px 36px", background: "var(--bg-mid)" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 56, color: "var(--orange)", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div className="section-tag">Our Story</div>
              <h2 className="section-title" style={{ marginBottom: 24 }}>Where It All <span className="accent">Began</span></h2>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 16, fontSize: 16, fontWeight: 300 }}>
                Karu Table Tennis Club started with a simple idea — bring together people who love table tennis in Karu, Abuja, and give them a real home to play, train, and compete. What began as a small gathering quickly grew into one of the most energetic TT communities in the FCT.
              </p>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 16, fontSize: 16, fontWeight: 300 }}>
                Under the chairmanship of Ismaila Shuaibu — known to everyone as &ldquo;Fan Zhendong&rdquo; after his idol — the club has built a reputation for competitive spirit, genuine camaraderie, and a love of the game that makes every session special.
              </p>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 32, fontSize: 16, fontWeight: 300 }}>
                Today, 46 members strong and growing, Karu TTC continues to welcome new players. Whether you are picking up a paddle for the first time or sharpening your game for tournaments, you will find your place here — behind World Gate Shopping Centre, Karu.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["46 Active Members", "All Levels Welcome", "Competitive & Social", "Behind World Gate, Karu"].map(f => (
                  <span key={f} style={{ background: "var(--orange-dim)", border: "1px solid var(--orange-border)", color: "rgba(255,255,255,0.85)", padding: "8px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500 }}>✓ {f}</span>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", height: 500 }}>
              <div style={{ borderRadius: 16, overflow: "hidden", height: "100%", position: "relative", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
                <Image src="https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=700&q=80" alt="Club training" fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--orange),#FFD700)" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-tag">Leadership</div>
            <h2 className="section-title">Club <span className="accent">Executives</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 28, maxWidth: 720, margin: "0 auto" }} className="coaches-grid">
            {LEADERSHIP.map(l => (
              <div key={l.title} className="card" style={{ padding: "44px 36px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--orange),#FFD700)" }} />
                <div style={{ fontSize: 56, marginBottom: 20 }}>{l.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "var(--orange)", marginBottom: 10 }}>{l.title}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, letterSpacing: 1, marginBottom: 8 }}>{l.name}</h3>
                <div style={{ fontSize: 15, color: "var(--text-dim)", fontStyle: "italic" }}>&ldquo;{l.nickname}&rdquo;</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-tag">Coaching Staff</div>
            <h2 className="section-title">Meet the <span className="accent">Coaches</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 28, maxWidth: 860, margin: "0 auto" }} className="coaches-grid">
            {COACHES.map(c => (
              <div key={c.slug} className="card" style={{ padding: "40px 36px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: c.color }} />
                <div style={{ fontSize: 48, marginBottom: 16 }}>{c.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: c.color, marginBottom: 8 }}>{c.role}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 30, letterSpacing: 1, marginBottom: 4 }}>{c.name}</h3>
                <div style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic", marginBottom: 16 }}>aka &ldquo;{c.nickname}&rdquo; · {c.specialty}</div>
                <p style={{ fontSize: 15, color: "var(--text-dim)", lineHeight: 1.75, fontWeight: 300 }}>{c.bio}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/coaches" className="btn-primary">Full Coach Profiles →</Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-tag">What We Stand For</div>
            <h2 className="section-title">Our <span className="accent">Values</span></h2>
          </div>
          <div className="programs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {VALUES.map(v => (
              <div key={v.title} className="card" style={{ padding: "36px 28px", textAlign: "center" }}>
                <div style={{ fontSize: 44, marginBottom: 20 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: 1, marginBottom: 12 }}>{v.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7, fontWeight: 300 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section">
        <div className="container" style={{ maxWidth: 700, textAlign: "center" }}>
          <div className="section-tag">Find Us</div>
          <h2 className="section-title" style={{ marginBottom: 20 }}>We&apos;re Easy to <span className="accent">Find</span></h2>
          <p style={{ color: "var(--text-dim)", fontSize: 17, lineHeight: 1.75, marginBottom: 40, fontWeight: 300 }}>
            Karu TTC is located <strong style={{ color: "#fff" }}>behind World Gate Shopping Centre, Karu, Abuja.</strong> Just follow the sound of the ball.
          </p>
          <div className="card" style={{ padding: "48px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 56 }}>📍</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: 1, color: "var(--orange)" }}>Karu TTC</div>
            <div style={{ fontSize: 16, color: "var(--text-dim)", lineHeight: 1.6 }}>Behind World Gate Shopping Centre<br />Karu, Abuja, Nigeria</div>
            <div style={{ fontSize: 14, color: "var(--text-muted)" }}>Mon–Sat: 4pm–10pm &nbsp;·&nbsp; Sun: 10am–2pm</div>
            <Link href="/contact" className="btn-primary" style={{ marginTop: 8 }}>Get in Touch →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
