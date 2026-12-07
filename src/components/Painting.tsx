// 用 SVG 濾鏡「畫」出來的水彩小品
export const pigment = {
  ultramarine: "#3f5f9a",
  payne: "#3b4552",
  sienna: "#a4532f",
  ochre: "#c8973f",
  sap: "#6b7d3e",
  rose: "#b8566a",
  indigo: "#2f3b5c",
};

export type PaintingKind = "spring" | "rose" | "harbor" | "autumn" | "night" | "still";

export default function Painting({ kind, className = "" }: { kind: PaintingKind; className?: string }) {
  const p = pigment;
  return (
    <svg viewBox="0 0 300 375" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label={labels[kind]}>
      <rect width="300" height="375" fill="#fbf7ef" />
      {kind === "spring" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <ellipse cx="150" cy="40" rx="230" ry="110" fill={p.ultramarine} opacity="0.22" filter="url(#wc-c)" />
          <ellipse cx="230" cy="70" rx="40" ry="30" fill={p.ochre} opacity="0.25" filter="url(#wc-a)" />
          <path d="M-20 230 L40 160 L80 190 L130 120 L190 185 L240 150 L320 220 L320 260 L-20 260Z" fill={p.ultramarine} opacity="0.35" filter="url(#wc-a)" />
          <path d="M-20 270 L60 205 L120 245 L170 200 L230 250 L320 215 L320 300 L-20 300Z" fill={p.sap} opacity="0.55" filter="url(#wc-b)" />
          <path d="M-20 320 L90 280 L200 305 L320 285 L320 400 L-20 400Z" fill={p.sap} opacity="0.75" filter="url(#wc-a)" />
          <ellipse cx="70" cy="300" rx="16" ry="10" fill={p.rose} opacity="0.6" filter="url(#wc-fine)" />
          <ellipse cx="95" cy="292" rx="10" ry="7" fill={p.rose} opacity="0.5" filter="url(#wc-fine)" />
          <ellipse cx="210" cy="310" rx="14" ry="8" fill={p.ochre} opacity="0.6" filter="url(#wc-fine)" />
        </g>
      )}
      {kind === "rose" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <ellipse cx="150" cy="190" rx="170" ry="150" fill={p.ochre} opacity="0.12" filter="url(#wc-c)" />
          <path d="M150 190 C145 250 160 300 150 380" stroke={p.sap} strokeWidth="4" fill="none" opacity="0.7" filter="url(#wc-fine)" />
          <path d="M110 160 C100 240 120 300 115 380" stroke={p.sap} strokeWidth="3" fill="none" opacity="0.55" filter="url(#wc-fine)" />
          <ellipse cx="185" cy="270" rx="34" ry="13" transform="rotate(-30 185 270)" fill={p.sap} opacity="0.6" filter="url(#wc-b)" />
          <ellipse cx="118" cy="285" rx="30" ry="11" transform="rotate(35 118 285)" fill={p.sap} opacity="0.5" filter="url(#wc-b)" />
          <circle cx="150" cy="170" r="52" fill={p.rose} opacity="0.55" filter="url(#wc-a)" />
          <circle cx="160" cy="160" r="30" fill={p.rose} opacity="0.5" filter="url(#wc-b)" />
          <circle cx="152" cy="168" r="13" fill="#7c2f42" opacity="0.5" filter="url(#wc-fine)" />
          <circle cx="98" cy="140" r="34" fill={p.rose} opacity="0.35" filter="url(#wc-a)" />
          <circle cx="215" cy="115" r="22" fill={p.ochre} opacity="0.45" filter="url(#wc-b)" />
        </g>
      )}
      {kind === "harbor" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <rect x="-20" y="-20" width="340" height="200" fill={p.ochre} opacity="0.35" filter="url(#wc-c)" />
          <ellipse cx="150" cy="150" rx="210" ry="60" fill={p.rose} opacity="0.3" filter="url(#wc-c)" />
          <circle cx="200" cy="150" r="26" fill="#fbf7ef" opacity="0.9" filter="url(#wc-fine)" />
          <path d="M-20 195 L320 190 L320 400 L-20 400Z" fill={p.ultramarine} opacity="0.5" filter="url(#wc-a)" />
          <path d="M-20 250 L320 240 L320 400 L-20 400Z" fill={p.indigo} opacity="0.35" filter="url(#wc-b)" />
          <path d="M150 215 h80 M120 260 h50 M190 290 h70" stroke="#fbf7ef" strokeWidth="3" opacity="0.8" filter="url(#dry-brush)" />
          <path d="M80 225 L135 225 L125 238 L90 238Z" fill={p.sienna} opacity="0.85" filter="url(#wc-fine)" />
          <path d="M104 225 L104 175 L128 220Z" fill={p.payne} opacity="0.55" filter="url(#wc-fine)" />
        </g>
      )}
      {kind === "autumn" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <rect x="-20" y="-20" width="340" height="420" fill={p.ochre} opacity="0.15" filter="url(#wc-c)" />
          <circle cx="90" cy="130" r="80" fill={p.sienna} opacity="0.45" filter="url(#wc-a)" />
          <circle cx="200" cy="110" r="70" fill={p.ochre} opacity="0.55" filter="url(#wc-b)" />
          <circle cx="160" cy="190" r="65" fill={p.sienna} opacity="0.35" filter="url(#wc-c)" />
          <circle cx="245" cy="200" r="45" fill={p.rose} opacity="0.3" filter="url(#wc-a)" />
          <path d="M95 200 L100 360 M200 170 L195 360 M160 240 L163 360" stroke={p.payne} strokeWidth="5" opacity="0.6" filter="url(#wc-fine)" />
          <path d="M-20 340 L320 330 L320 400 L-20 400Z" fill={p.sienna} opacity="0.45" filter="url(#wc-b)" />
        </g>
      )}
      {kind === "night" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <rect x="-20" y="-20" width="340" height="420" fill={p.indigo} opacity="0.55" filter="url(#wc-c)" />
          <rect x="-20" y="-20" width="340" height="220" fill={p.payne} opacity="0.35" filter="url(#wc-a)" />
          <path d="M-20 230 L50 190 L110 215 L180 175 L250 210 L320 190 L320 250 L-20 250Z" fill={p.payne} opacity="0.7" filter="url(#wc-b)" />
          <path d="M-20 255 L320 248 L320 400 L-20 400Z" fill={p.ultramarine} opacity="0.4" filter="url(#wc-a)" />
        </g>
      )}
      {kind === "night" && (
        <g>
          <circle cx="80" cy="90" r="24" fill="#fbf7ef" filter="url(#wc-fine)" />
          <path d="M70 280 h28 M62 305 h44 M74 330 h22" stroke="#fbf7ef" strokeWidth="3" opacity="0.85" filter="url(#dry-brush)" />
        </g>
      )}
      {kind === "still" && (
        <g style={{ mixBlendMode: "multiply" }}>
          <rect x="-20" y="-20" width="340" height="240" fill={p.sienna} opacity="0.18" filter="url(#wc-c)" />
          <path d="M-20 230 L320 225 L320 400 L-20 400Z" fill={p.ochre} opacity="0.2" filter="url(#wc-a)" />
          <ellipse cx="170" cy="275" rx="95" ry="18" fill={p.payne} opacity="0.3" filter="url(#wc-a)" />
          <path d="M120 150 C150 140 160 190 175 215 C195 255 170 290 130 285 C85 280 80 240 100 210 C110 190 100 160 120 150Z" fill={p.ochre} opacity="0.7" filter="url(#wc-b)" />
          <path d="M150 220 C170 250 160 280 135 282" stroke={p.sap} strokeWidth="14" fill="none" opacity="0.35" filter="url(#wc-a)" />
          <path d="M122 150 L128 128" stroke={p.sienna} strokeWidth="3" opacity="0.8" filter="url(#wc-fine)" />
          <circle cx="215" cy="252" r="30" fill={p.rose} opacity="0.55" filter="url(#wc-b)" />
          <circle cx="222" cy="245" r="10" fill="#fbf7ef" opacity="0.6" filter="url(#wc-fine)" />
        </g>
      )}
    </svg>
  );
}

const labels: Record<PaintingKind, string> = {
  spring: "水彩畫：春山",
  rose: "水彩畫：茜花",
  harbor: "水彩畫：海港黃昏",
  autumn: "水彩畫：秋林",
  night: "水彩畫：夜河",
  still: "水彩畫：梨與石榴",
};
