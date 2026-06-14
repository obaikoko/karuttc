"use client";
import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { PROGRAMS, CLUB_EMAIL, CLUB_PHONE, CLUB_ADDRESS, CLUB_HOURS } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <PageHero tag="Get in Touch" title="Come Find" accentTitle="Us" subtitle="We are behind World Gate Shopping Centre, Karu, Abuja. Drop in during session hours or send us a message." />

      <section className="section">
        <div className="container">
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>

            {/* Info */}
            <div>
              <div className="section-tag">Contact Information</div>
              <h2 className="section-title" style={{ marginBottom: 12 }}>Find <span className="accent">Us</span></h2>
              <p style={{ color: "var(--text-dim)", lineHeight: 1.7, marginBottom: 40, fontWeight: 300 }}>
                We are easy to find — just head behind World Gate Shopping Centre in Karu. Come during session hours and introduce yourself. Everyone is welcome.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 48 }}>
                {[
                  { icon: <MapPin size={20} />, label: "Address", val: CLUB_ADDRESS },
                  { icon: <Phone size={20} />, label: "Phone", val: CLUB_PHONE },
                  { icon: <Mail size={20} />, label: "Email", val: CLUB_EMAIL },
                  { icon: <Clock size={20} />, label: "Hours", val: CLUB_HOURS },
                ].map(d => (
                  <div key={d.label} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--orange-dim)", border: "1px solid var(--orange-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--orange)", flexShrink: 0 }}>{d.icon}</div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 4 }}>{d.label}</div>
                      <div style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>{d.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{ borderRadius: 16, height: 240, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, color: "var(--text-muted)" }}>
                <MapPin size={40} style={{ color: "var(--orange)", opacity: 0.5 }} />
                <div style={{ fontSize: 15, textAlign: "center", lineHeight: 1.6 }}>
                  Behind World Gate Shopping Centre<br />Karu, Abuja, Nigeria
                </div>
                <a href="https://maps.google.com/?q=World+Gate+Shopping+Centre+Karu+Abuja" target="_blank" rel="noreferrer" style={{ background: "var(--orange)", color: "#fff", padding: "10px 20px", borderRadius: 6, fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  Open in Maps →
                </a>
              </div>
            </div>

            {/* Form */}
            <div>
              <div className="card" style={{ padding: "44px 40px" }}>
                {submitted ? (
                  <div style={{ textAlign: "center", padding: "40px 20px" }}>
                    <CheckCircle size={64} style={{ color: "var(--orange)", margin: "0 auto 20px" }} />
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: 36, letterSpacing: 1, marginBottom: 12 }}>Message Sent!</h3>
                    <p style={{ color: "var(--text-dim)", lineHeight: 1.7, fontWeight: 300, marginBottom: 28 }}>
                      Thanks for reaching out. We will get back to you shortly. See you at the table!
                    </p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", program: "", message: "" }); }} className="btn-primary">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: 1, marginBottom: 8 }}>Send a Message</h3>
                    <p style={{ color: "var(--text-dim)", fontSize: 14, marginBottom: 28, fontWeight: 300 }}>Fill in the form and we will get back to you within 24 hours.</p>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <div>
                          <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Full Name *</label>
                          <input required className="input-field" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                        </div>
                        <div>
                          <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Phone</label>
                          <input className="input-field" placeholder="+234..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                        </div>
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Email *</label>
                        <input required type="email" className="input-field" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Interested In</label>
                        <select className="input-field" value={form.program} onChange={e => setForm({ ...form, program: e.target.value })}>
                          <option value="">Select a program...</option>
                          {PROGRAMS.map(p => <option key={p.slug} value={p.title}>{p.title}</option>)}
                          <option value="membership">Membership Info</option>
                          <option value="general">General Enquiry</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Message *</label>
                        <textarea required className="input-field" placeholder="Tell us about yourself and what you are looking for..." rows={5} style={{ resize: "vertical" }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                      </div>
                      <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: 8, width: "100%", opacity: loading ? 0.7 : 1 }}>
                        {loading ? "Sending..." : "Send Message →"}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-tag">Quick Links</div>
            <h2 className="section-title">What Are You <span className="accent">Looking For?</span></h2>
          </div>
          <div className="coaches-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {[
              { icon: "🏓", title: "Free Trial Session", desc: "Come in and play for free. No commitment, no pressure — just table tennis.", link: "#", cta: "I Want a Free Trial" },
              { icon: "📋", title: "Program Info", desc: "Not sure which program suits your level? Browse all our training options.", link: "/programs", cta: "See All Programs" },
              { icon: "📍", title: "Find the Club", desc: "We are behind World Gate Shopping Centre, Karu. Easy to find, open most days.", link: "https://maps.google.com/?q=World+Gate+Shopping+Centre+Karu+Abuja", cta: "Get Directions" },
            ].map(card => (
              <div key={card.title} className="card" style={{ padding: "32px 28px" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{card.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: 0.5, marginBottom: 10 }}>{card.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7, marginBottom: 20, fontWeight: 300 }}>{card.desc}</p>
                <a href={card.link} style={{ fontSize: 14, fontWeight: 700, color: "var(--orange)" }}>{card.cta} →</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
