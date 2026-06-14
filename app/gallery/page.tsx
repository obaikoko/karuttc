"use client";
import { useState } from "react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { GALLERY_IMAGES } from "@/lib/data";
import { X } from "lucide-react";

const CATEGORIES = ["All", "Action", "Training", "Tournament"];

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === active);

  return (
    <>
      <PageHero tag="Gallery" title="Life at" accentTitle="Karu TTC" subtitle="Table tennis in motion — action, training, and the moments that make the club." />

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 48, flexWrap: "wrap" }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{ background: active === cat ? "var(--orange)" : "var(--bg-card)", border: active === cat ? "1px solid var(--orange)" : "1px solid var(--border)", color: active === cat ? "#fff" : "var(--text-dim)", padding: "9px 22px", borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="coaches-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {filtered.map((img, i) => (
              <div key={i} onClick={() => setLightbox(img.src)} style={{ borderRadius: 12, overflow: "hidden", position: "relative", height: i % 5 === 0 ? 360 : 240, cursor: "pointer", border: "1px solid var(--border)", transition: "transform 0.25s" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
                <Image src={img.thumb} alt={img.alt} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", transition: "background 0.25s", display: "flex", alignItems: "flex-end", padding: 14 }} onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.45)")} onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0)")}>
                  <span style={{ background: "rgba(255,107,53,0.85)", color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 10px", borderRadius: 4 }}>{img.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.93)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <button onClick={() => setLightbox(null)} style={{ position: "fixed", top: 24, right: 24, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", width: 44, height: 44, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={20} />
          </button>
          <div style={{ maxWidth: 900, width: "100%", position: "relative", borderRadius: 12, overflow: "hidden" }} onClick={e => e.stopPropagation()}>
            <Image src={lightbox} alt="Gallery" width={900} height={600} style={{ width: "100%", height: "auto", objectFit: "contain" }} />
          </div>
        </div>
      )}
    </>
  );
}
