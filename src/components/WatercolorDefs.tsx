// 全站共用的 SVG 濾鏡：模擬水彩的不規則邊緣、顏料沉澱顆粒與邊緣積色
const washes: [id: string, seed: number, freq: number, scale: number][] = [
  ["wc-a", 3, 0.025, 26],
  ["wc-b", 11, 0.035, 18],
  ["wc-c", 27, 0.018, 34],
  ["wc-fine", 5, 0.06, 8],
];

export default function WatercolorDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        {washes.map(([id, seed, freq, scale]) => (
          <filter key={id} id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={4} seed={seed} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} xChannelSelector="R" yChannelSelector="G" result="shape" />
            <feGaussianBlur in="shape" stdDeviation="0.7" result="soft" />
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves={2} seed={seed + 1} result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0.3" result="grainMask" />
            <feComposite in="soft" in2="grainMask" operator="in" result="body" />
            <feMorphology in="shape" operator="erode" radius="1.6" result="inner" />
            <feComposite in="shape" in2="inner" operator="out" result="edge" />
            <feGaussianBlur in="edge" stdDeviation="0.6" result="edgeSoft" />
            <feMerge>
              <feMergeNode in="body" />
              <feMergeNode in="edgeSoft" />
            </feMerge>
          </filter>
        ))}
        {/* 毛邊紙 */}
        <filter id="deckle" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves={3} seed={9} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* 筆刷乾擦 */}
        <filter id="dry-brush" x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.6" numOctaves={3} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.9" numOctaves={2} seed={12} result="streak" />
          <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.55" result="mask" />
          <feComposite in="d" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
