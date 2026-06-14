interface PageHeroProps {
  tag: string;
  title: string;
  accentTitle?: string;
  subtitle?: string;
}

export default function PageHero({ tag, title, accentTitle, subtitle }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-content" style={{ textAlign: "center" }}>
        <div className="section-tag">{tag}</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,8vw,96px)", letterSpacing: 2, lineHeight: 1, marginBottom: 24 }}>
          {title}
          {accentTitle && <><br /><span style={{ color: "var(--orange)" }}>{accentTitle}</span></>}
        </h1>
        {subtitle && (
          <p style={{ fontSize: "clamp(15px,2vw,19px)", color: "var(--text-dim)", maxWidth: 600, margin: "0 auto", lineHeight: 1.7, fontWeight: 300 }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
