import Link from "next/link";
import { NAV_LINKS, CLUB_EMAIL, CLUB_PHONE, CLUB_ADDRESS } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ background: "#050508", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "72px 0 32px" }}>
      <div className="container">
        <div className="footer-inner" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 48, marginBottom: 56 }}>
          <div style={{ maxWidth: 280 }}>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>🏓</span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: 3 }}>KARU<span style={{ color: "var(--orange)" }}>TTC</span></span>
            </Link>
            <p style={{ color: "var(--text-dim)", fontSize: 14, lineHeight: 1.7, fontWeight: 300 }}>
              Where Champions Are Made. Behind World Gate Shopping Centre, Karu, Abuja.
            </p>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "var(--orange)", marginBottom: 20 }}>Pages</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {NAV_LINKS.map(l => (
                <Link key={l.href} href={l.href} style={{ color: "var(--text-dim)", fontSize: 14, fontWeight: 500 }}>{l.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "var(--orange)", marginBottom: 20 }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[{ icon: "📍", val: CLUB_ADDRESS }, { icon: "📞", val: CLUB_PHONE }, { icon: "✉️", val: CLUB_EMAIL }].map(d => (
                <div key={d.icon} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span>{d.icon}</span>
                  <span style={{ color: "var(--text-dim)", fontSize: 13, lineHeight: 1.6 }}>{d.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13, color: "var(--text-muted)" }}>
          <span>© {new Date().getFullYear()} Karu Table Tennis Club. All rights reserved.</span>
          <span>Karu, Abuja, Nigeria 🇳🇬</span>
        </div>
      </div>
    </footer>
  );
}
