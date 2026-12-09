/** Shared JSX for Open Graph images (rendered by next/og, so inline styles only). */

export function OgKeycap({ size = 72, dark = false }: { size?: number; dark?: boolean }) {
  const s = size / 40;
  return (
    <div style={{ display: "flex", position: "relative", width: size, height: size }}>
      <div
        style={{
          position: "absolute",
          left: 2 * s,
          top: 4 * s,
          width: 36 * s,
          height: 34 * s,
          borderRadius: 9 * s,
          backgroundColor: dark ? "#D1D5DB" : "#000000",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 2 * s,
          top: 2 * s,
          width: 36 * s,
          height: 32 * s,
          borderRadius: 9 * s,
          backgroundColor: dark ? "#FFFFFF" : "#111111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: dark ? "#111111" : "#FFFFFF",
          fontSize: 14 * s,
          fontWeight: 800,
          letterSpacing: "-0.03em",
        }}
      >
        IH
      </div>
      <div
        style={{
          position: "absolute",
          left: 7.3 * s,
          top: 6.8 * s,
          width: 4.4 * s,
          height: 4.4 * s,
          borderRadius: 9999,
          backgroundColor: "#2563EB",
        }}
      />
    </div>
  );
}

export function OgCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#FFFBEB",
        color: "#111111",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <OgKeycap size={64} />
        <div style={{ fontSize: 28, fontWeight: 600 }}>Ihsan Dev</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 22, letterSpacing: "0.18em", textTransform: "uppercase", color: "#6B7280" }}>
          {eyebrow}
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 18, letterSpacing: "-0.02em" }}>
          {title}
        </div>
        <div style={{ fontSize: 30, color: "#6B7280", marginTop: 22, maxWidth: 980 }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#6B7280" }}>
        <div style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#10B981" }} />
        ihsan.dev · Semarang, Indonesia
      </div>
    </div>
  );
}
