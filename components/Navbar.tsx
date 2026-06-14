"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/data";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "background 0.3s, box-shadow 0.3s", background: scrolled ? "rgba(10,10,15,0.96)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", boxShadow: scrolled ? "0 1px 0 rgba(255,107,53,0.2)" : "none" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 24 }}>🏓</span>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: 3, color: "#fff" }}>
            KARU<span style={{ color: "var(--orange)" }}>TTC</span>
          </span>
        </Link>

        <div className="nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} style={{ color: pathname === l.href ? "var(--orange)" : "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: 500, letterSpacing: 0.5, borderBottom: pathname === l.href ? "1px solid var(--orange)" : "1px solid transparent", paddingBottom: 2, transition: "color 0.2s" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" style={{ background: "var(--orange)", color: "#fff", padding: "10px 20px", borderRadius: 4, fontSize: 14, fontWeight: 700 }}>
            Join Now
          </Link>
        </div>

        <button className="nav-menu-btn" onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 4 }}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div style={{ background: "rgba(10,10,15,0.98)", borderTop: "1px solid rgba(255,107,53,0.2)", padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}>
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} style={{ color: pathname === l.href ? "var(--orange)" : "rgba(255,255,255,0.8)", fontSize: 18, fontWeight: 500 }}>{l.label}</Link>
          ))}
          <Link href="/contact" style={{ background: "var(--orange)", color: "#fff", padding: "14px 22px", borderRadius: 4, fontSize: 16, fontWeight: 700, textAlign: "center", marginTop: 8 }}>
            Join Now
          </Link>
        </div>
      )}
    </nav>
  );
}
