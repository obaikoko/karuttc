"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { STATS, PROGRAMS, LEADERSHIP, MEMBERS } from "@/lib/data";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  { name: "Fanzhendong", text: "The energy at Karu TTC is unmatched. From the first session I felt at home. The coaches push you hard but always with good humour." },
  { name: "Nony", text: "Sessions with MOF are on another level. High intensity, lots of laughs, and you genuinely improve every time you show up." },
  { name: "Sam Gayya", text: "Best decision I made this year was walking through that door. Great people, great coaches, great vibes. Karu TTC is a family." },
  { name: "Uche Venza", text: "Sharafa MIP spotted flaws in my backhand on the first session that I had no idea about. My game has completely transformed." },
];

const SCROLL_IMAGES = [
  "https://images.unsplash.com/photo-1534158914592-062992fbe900?w=400&q=70",
  "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&q=70",
  "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=70",
  "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&q=70",
  "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=70",
  "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=400&q=70",
];

export default function HomePage() {
  const [ballPos, setBallPos] = useState({ x: 25, y: 35 });
  const [activeT, setActiveT] = useState(0);

  useEffect(() => {
    let frame: number;
    let t = 0;
    const tick = () => {
      t += 0.007;
      setBallPos({ x: 25 + Math.sin(t * 1.3) * 18 + Math.sin(t * 2.1) * 6, y: 28 + Math.cos(t * 1.1) * 13 + Math.cos(t * 1.9) * 5 });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActiveT(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* HERO */}
      <section style={{ minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", background: "linear-gradient(135deg,#0A0A0F 0%,#0F0F1A 60%,#0A0A0F 100%)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,107,53,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,53,0.04) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", right: -100, top: -100, width: 800, height: 800, background: "radial-gradient(circle,rgba(255,107,53,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: `${ballPos.x}%`, top: `${ballPos.y}%`, width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#fff 0%,#FF6B35 45%,#c44420 100%)", boxShadow: "0 0 40px rgba(255,107,53,0.6)", pointerEvents: "none", zIndex: 1, transition: "left 0.05s linear,top 0.05s linear" }} />

        <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: 110, paddingBottom: 60 }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,107,53,0.12)", border: "1px solid rgba(255,107,53,0.3)", padding: "8px 18px", borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "var(--orange)", textTransform: "uppercase", marginBottom: 36 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--orange)", animation: "pulse-dot 2s infinite", display: "inline-block" }} />
              Karu, Abuja · Est. World Gate Area
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(72px,12vw,160px)", lineHeight: 0.9, letterSpacing: -2, marginBottom: 28 }}>
              <span style={{ color: "#fff" }}>MASTER</span><br />
              <span style={{ WebkitTextStroke: "2px var(--orange)", color: "transparent" }}>THE TABLE.</span>
            </h1>
            <p style={{ fontSize: "clamp(15px,2vw,18px)", color: "var(--text-dim)", maxWidth: 520, lineHeight: 1.75, marginBottom: 44, fontWeight: 300 }}>
              Karu Table Tennis Club — a passionate community of 46 players behind World Gate Shopping Centre, Karu. All levels welcome. Come play.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/contact" className="btn-primary">Join the Club <ArrowRight size={16} style={{ display: "inline", marginLeft: 6 }} /></Link>
              <Link href="/programs" className="btn-outline">See Programs</Link>
            </div>
          </div>
        </div>

        {/* Floating photo cards */}
        <div className="hero-image-wrap" style={{ position: "absolute", right: "4%", top: "50%", transform: "translateY(-50%)", zIndex: 2, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ width: 300, height: 380, borderRadius: 16, overflow: "hidden", position: "relative", boxShadow: "0 32px 80px rgba(0,0,0,0.6),0 0 0 1px rgba(255,107,53,0.2)", animation: "float 6s ease-in-out infinite" }}>
            <Image src="https://images.unsplash.com/photo-1534158914592-062992fbe900?w=600&q=80" alt="Table Tennis Action" fill style={{ objectFit: "cover" }} priority />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(10,10,15,0.8) 0%,transparent 60%)" }} />
            <div style={{ position: "absolute", bottom: 16, left: 16, display: "flex", alignItems: "center", gap: 10, background: "rgba(255,107,53,0.9)", padding: "10px 14px", borderRadius: 10 }}>
              <span style={{ fontSize: 22 }}>🏓</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>46 Members</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>& growing</div>
              </div>
            </div>
          </div>
          <div style={{ width: 190, height: 130, borderRadius: 12, overflow: "hidden", alignSelf: "flex-end", boxShadow: "0 16px 48px rgba(0,0,0,0.4)", position: "relative", animation: "float 6s ease-in-out infinite 2s" }}>
            <Image src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&q=80" alt="Training" fill style={{ objectFit: "cover" }} />
          </div>
        </div>

        {/* Stats strip */}
        <div className="container stats-strip" style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(255,107,53,0.15)", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,107,53,0.15)", marginTop: 48 }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ padding: "28px 32px", background: "rgba(10,10,15,0.9)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 52, color: "var(--orange)", letterSpacing: 1, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-tag">Club Leadership</div>
            <h2 className="section-title">The <span className="accent">Executives</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24, maxWidth: 700, margin: "0 auto" }} className="coaches-grid">
            {LEADERSHIP.map(l => (
              <div key={l.title} className="card" style={{ padding: "44px 36px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--orange),#FFD700)" }} />
                <div style={{ fontSize: 52, marginBottom: 16 }}>{l.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "var(--orange)", marginBottom: 8 }}>{l.title}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 30, letterSpacing: 1, marginBottom: 6 }}>{l.name}</h3>
                <div style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic" }}>aka &ldquo;{l.nickname}&rdquo;</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="section">
        <div className="container">
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 16, overflow: "hidden", position: "relative", height: 460, boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
                <Image src="https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=700&q=80" alt="Club training" fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,var(--orange),#FFD700)" }} />
              </div>
              <div style={{ position: "absolute", bottom: -28, right: -28, width: 160, height: 120, borderRadius: 12, overflow: "hidden", border: "4px solid var(--bg)", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", animation: "float 5s ease-in-out infinite" }}>
                <Image src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=300&q=80" alt="Action" fill style={{ objectFit: "cover" }} />
              </div>
            </div>
            <div>
              <div className="section-tag">About the Club</div>
              <h2 className="section-title" style={{ marginBottom: 24 }}>More Than a Club —<br /><span className="accent">A Family</span></h2>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 16, fontSize: 16, fontWeight: 300 }}>
                Karu TTC is Abuja&apos;s home for table tennis — a tight-knit community of players who love the game. We are based behind World Gate Shopping Centre, Karu, and open our doors to players of every level.
              </p>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, marginBottom: 32, fontSize: 16, fontWeight: 300 }}>
                With coaches Sharafa MIP and MOF leading sessions, and chairman Ismaila &ldquo;Fan Zhendong&rdquo; Shuaibu steering the club, every session is competitive, fun, and full of energy.
              </p>
              <Link href="/about" className="btn-primary">Learn More <ArrowRight size={16} style={{ display: "inline", marginLeft: 6 }} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-tag">Training</div>
            <h2 className="section-title">Something for <span className="accent">Everyone</span></h2>
            <p style={{ color: "var(--text-dim)", marginTop: 12, fontSize: 16, fontWeight: 300 }}>From your first session to competitive play</p>
          </div>
          <div className="programs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginBottom: 48 }}>
            {PROGRAMS.map(p => (
              <div key={p.slug} className="card" style={{ padding: "32px 24px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color }} />
                <div style={{ fontSize: 32, marginBottom: 16 }}>{p.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: p.color, marginBottom: 10 }}>{p.level}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: 0.5, marginBottom: 12 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7, marginBottom: 20, fontWeight: 300 }}>{p.description}</p>
                <Link href={`/programs#${p.slug}`} style={{ fontSize: 14, fontWeight: 700, color: p.color }}>Learn more →</Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}><Link href="/programs" className="btn-outline">View All Programs</Link></div>
        </div>
      </section>

      {/* GALLERY SCROLL */}
      <section style={{ overflow: "hidden", height: 220, display: "flex", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 16, animation: "gallery-scroll 24s linear infinite", width: "max-content" }}>
          {[...SCROLL_IMAGES, ...SCROLL_IMAGES].map((src, i) => (
            <div key={i} style={{ width: 320, height: 200, borderRadius: 12, overflow: "hidden", flexShrink: 0, position: "relative" }}>
              <Image src={src} alt="Club photo" fill style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </section>

      {/* MEMBERS SNAPSHOT */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-tag">Our People</div>
            <h2 className="section-title">The Karu TTC <span className="accent">Family</span></h2>
            <p style={{ color: "var(--text-dim)", marginTop: 12, fontWeight: 300 }}>{MEMBERS.length} members and counting</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 40 }}>
            {MEMBERS.slice(0, 24).map(m => (
              <div key={m.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 100, padding: "8px 18px", fontSize: 14, fontWeight: 500 }}>
                {m.name}
              </div>
            ))}
            <div style={{ background: "var(--orange-dim)", border: "1px solid var(--orange-border)", borderRadius: 100, padding: "8px 18px", fontSize: 14, fontWeight: 700, color: "var(--orange)" }}>
              +{MEMBERS.length - 24} more
            </div>
          </div>
          <div style={{ textAlign: "center" }}><Link href="/members" className="btn-primary">View Full Roster →</Link></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, textAlign: "center" }}>
          <div className="section-tag">From the Members</div>
          <h2 className="section-title" style={{ marginBottom: 56 }}>What They <span className="accent">Say</span></h2>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: "48px 40px", minHeight: 200 }}>
            <div style={{ fontSize: 40, marginBottom: 16, opacity: 0.25 }}>&ldquo;</div>
            <p style={{ fontSize: "clamp(16px,2vw,19px)", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, marginBottom: 28, fontStyle: "italic", fontWeight: 300 }}>
              {TESTIMONIALS[activeT].text}
            </p>
            <div style={{ fontWeight: 700, fontSize: 15, color: "var(--orange)" }}>{TESTIMONIALS[activeT].name}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Karu TTC Member</div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 24 }}>
            <button onClick={() => setActiveT(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "#fff", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><ChevronLeft size={18} /></button>
            {TESTIMONIALS.map((_, i) => <button key={i} onClick={() => setActiveT(i)} style={{ width: i === activeT ? 24 : 8, height: 8, borderRadius: 4, background: i === activeT ? "var(--orange)" : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />)}
            <button onClick={() => setActiveT(p => (p + 1) % TESTIMONIALS.length)} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "#fff", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><ChevronRight size={18} /></button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg,var(--orange) 0%,var(--orange-dark) 100%)", padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ fontSize: 100, opacity: 0.08, position: "absolute", left: "6%", top: "50%", transform: "translateY(-50%)", animation: "float 4s ease-in-out infinite" }}>🏓</div>
        <div style={{ fontSize: 100, opacity: 0.08, position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%) scaleX(-1)", animation: "float 4s ease-in-out infinite 2s" }}>🏓</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,7vw,80px)", letterSpacing: 2, marginBottom: 12 }}>Ready to Play?</h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", marginBottom: 40, fontWeight: 300 }}>Behind World Gate Shopping Centre, Karu. Your first session is free.</p>
          <Link href="/contact" style={{ background: "#fff", color: "var(--orange)", padding: "16px 40px", borderRadius: 6, fontSize: 16, fontWeight: 700, display: "inline-block" }}>Find Us →</Link>
        </div>
      </section>
    </>
  );
}
