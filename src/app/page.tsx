import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WatercolorDefs from "@/components/WatercolorDefs";
import Painting, { pigment, type PaintingKind } from "@/components/Painting";
import VisitorWelcome from "@/components/VisitorWelcome";

const pigments = [
  { zh: "群青", en: "French Ultramarine", color: pigment.ultramarine, note: "半透明 · 強沉澱", use: "天空與遠山的主色，乾後會留下細緻的顆粒。" },
  { zh: "赭石", en: "Burnt Sienna", color: pigment.sienna, note: "透明 · 微沉澱", use: "與群青調和可得千變萬化的灰，是畫面的骨架。" },
  { zh: "土黃", en: "Yellow Ochre", color: pigment.ochre, note: "半不透明 · 不沉澱", use: "陽光、沙地與舊紙的顏色，溫暖而穩重。" },
  { zh: "樹綠", en: "Sap Green", color: pigment.sap, note: "透明 · 不沉澱", use: "清新的植物綠，加一點赭石便沉入陰影。" },
  { zh: "茜紅", en: "Rose Madder", color: pigment.rose, note: "透明 · 不沉澱", use: "花瓣與晚霞，薄塗時有如肌膚般的柔光。" },
  { zh: "佩恩灰", en: "Payne's Grey", color: pigment.payne, note: "半透明 · 微沉澱", use: "代替黑色的深色，讓暗部依然能夠呼吸。" },
];

const techniques = [
  { no: "一", zh: "濕中濕", en: "Wet-in-wet", text: "先以清水打濕紙面，再點入顏料，任其自然暈開。邊緣柔軟如霧，適合天空與遠景。", demo: "wet" },
  { no: "二", zh: "乾疊", en: "Glazing", text: "待前一層完全乾透，再疊上透明色。每一層都像薄紗，顏色在紙上混合，而非在調色盤。", demo: "glaze" },
  { no: "三", zh: "渲染", en: "Graded wash", text: "從濃到淡，一筆接一筆地拉開漸層。考驗的是水量與節奏，而非筆觸。", demo: "graded" },
  { no: "四", zh: "留白", en: "Reserving white", text: "水彩不用白色顏料，最亮之處就是紙本身。下筆之前，先想好哪裡不畫。", demo: "reserve" },
] as const;

const works: { kind: PaintingKind; title: string; en: string; size: string }[] = [
  { kind: "rose", title: "茜花", en: "Rose Madder Study", size: "24 × 32 cm" },
  { kind: "harbor", title: "海港黃昏", en: "Harbour at Dusk", size: "31 × 41 cm" },
  { kind: "autumn", title: "秋林", en: "Autumn Grove", size: "24 × 32 cm" },
  { kind: "night", title: "夜河", en: "River by Night", size: "31 × 41 cm" },
  { kind: "still", title: "梨與石榴", en: "Pear & Pomegranate", size: "20 × 25 cm" },
  { kind: "spring", title: "春山", en: "Spring Hills", size: "36 × 51 cm" },
];

const classes = [
  { name: "初識水彩", en: "Foundations", time: "週六 10:00 – 12:30", length: "八堂", desc: "認識紙、筆與顏料，從平塗與渲染開始。" },
  { name: "花卉寫生", en: "Botanical", time: "週三 19:00 – 21:30", length: "六堂", desc: "以真花為本，練習濕中濕與細部描寫。" },
  { name: "風景速寫", en: "Landscape", time: "週日 14:00 – 17:00", length: "六堂", desc: "鋼筆淡彩與戶外寫生，捕捉光線與空氣。" },
];

function SectionTitle({ no, zh, en }: { no: string; zh: string; en: string }) {
  return (
    <div className="mb-14 flex items-end gap-6 border-b hairline pb-5">
      <span className="font-display text-5xl italic leading-none text-seal/80">{no}</span>
      <h2 className="text-3xl tracking-[0.3em]">{zh}</h2>
      <span className="ml-auto font-display text-sm italic tracking-[0.2em] text-sepia">{en}</span>
    </div>
  );
}

function TechniqueDemo({ kind }: { kind: (typeof techniques)[number]["demo"] }) {
  const p = pigment;
  return (
    <svg viewBox="0 0 160 100" className="h-24 w-40 shrink-0" aria-hidden>
      <g style={{ mixBlendMode: "multiply" }}>
        {kind === "wet" && (
          <>
            <ellipse cx="60" cy="50" rx="45" ry="32" fill={p.ultramarine} opacity="0.4" filter="url(#wc-c)" />
            <ellipse cx="100" cy="55" rx="40" ry="30" fill={p.rose} opacity="0.35" filter="url(#wc-c)" />
          </>
        )}
        {kind === "glaze" && (
          <>
            <rect x="20" y="20" width="70" height="55" fill={p.ochre} opacity="0.5" filter="url(#wc-fine)" />
            <rect x="60" y="32" width="75" height="50" fill={p.ultramarine} opacity="0.4" filter="url(#wc-fine)" />
          </>
        )}
        {kind === "graded" && (
          <>
            <defs>
              <linearGradient id="graded-fade" x1="0" x2="1">
                <stop offset="0" stopColor={p.sienna} stopOpacity="0.8" />
                <stop offset="1" stopColor={p.sienna} stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <rect x="12" y="25" width="136" height="50" fill="url(#graded-fade)" filter="url(#wc-b)" />
          </>
        )}
        {kind === "reserve" && (
          <>
            <rect x="14" y="18" width="132" height="64" fill={p.sap} opacity="0.5" filter="url(#wc-b)" />
            <circle cx="80" cy="50" r="18" fill="#fbf7ef" filter="url(#wc-fine)" />
          </>
        )}
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top" className="relative">
      <WatercolorDefs />
      <Header />

      <main className="mx-auto w-[min(1180px,90%)]">
        {/* ── 首頁 ── */}
        <section className="relative grid gap-16 pb-28 pt-20 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div className="relative">
            <VisitorWelcome />
            <h1 className="mb-10 text-[2.6rem] font-light leading-[1.45] tracking-[0.15em] md:text-[3.6rem]">
              透過水彩
              <br />
              記錄生活中的美好
              <span className="relative inline-block">
                <svg viewBox="0 0 200 40" className="absolute -bottom-1 left-0 -z-10 h-6 w-full" preserveAspectRatio="none" aria-hidden>
                  <path d="M4 26 C50 18 120 30 196 20" stroke={pigment.rose} strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.4" filter="url(#dry-brush)" />
                </svg>
                筆
              </span>
              。
            </h1>
            <p className="mb-12 max-w-md text-[15px] leading-9 text-ink/80">
              水彩以水調色，以紙留白。它無法被完全掌控——顏料在濕潤的紙上流動、沉澱、乾涸，每一筆都留下時間的痕跡。這裡記錄我們對這門古老技藝的熱愛。
            </p>
            <div className="flex items-center gap-8 text-sm tracking-[0.2em]">
              <a href="#gallery" className="bg-ink px-7 py-3 text-paper transition-colors hover:bg-seal">
                走進畫廊
              </a>
              <a href="#preface" className="border-b border-ink/50 pb-1 transition-colors hover:border-seal hover:text-seal">
                閱讀序言 →
              </a>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[520px]">
            <div className="sheet relative rotate-[1.2deg] p-5 pb-16">
              <span className="tape -left-6 top-3 -rotate-[38deg]" />
              <span className="tape -right-6 top-3 rotate-[38deg]" />
              <Painting kind="spring" className="block aspect-[4/5] w-full" />
              <span className="absolute bottom-5 right-6 font-display text-lg italic text-ink/70">— Spring Hills</span>
            </div>
            <figcaption className="mt-8 flex justify-between border-t hairline pt-3 text-xs tracking-[0.15em] text-sepia">
              <span>《春山》</span>
              <span className="font-display italic">Watercolour on cold-pressed paper, 36 × 51 cm</span>
            </figcaption>
            <p className="vertical absolute -right-14 top-6 hidden text-sm tracking-[0.6em] text-sepia xl:block">
              以水調色　以紙留白
            </p>
          </figure>
        </section>

        {/* ── 序 ── */}
        <section id="preface" className="scroll-mt-28 py-20">
          <SectionTitle no="i." zh="序" en="Preface" />
          <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr]">
            <blockquote className="relative pl-8 text-2xl font-light leading-[1.9] tracking-[0.12em]">
              <span className="absolute left-0 top-0 h-full w-px bg-seal/60" />
              畫水彩，一半在畫，
              <br />
              一半在等。
              <footer className="mt-6 font-display text-sm italic tracking-[0.2em] text-sepia">— 畫室裡常說的一句話</footer>
            </blockquote>
            <div className="space-y-6 text-[15px] leading-9 text-ink/85 md:columns-2 md:gap-10 md:space-y-0">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:leading-none first-letter:text-seal">
                水彩是一種以阿拉伯膠為媒介、以水稀釋的顏料。它最大的特色在於透明——光線穿過薄薄的顏色層，碰到白紙再反射回來，於是畫面像是從內部發著光。
              </p>
              <p className="mt-6 md:mt-0">
                也正因為透明，水彩幾乎無法覆蓋修改。每一筆都必須想清楚，卻又要留給水一點自由。這種在計畫與偶然之間的平衡，正是它迷人又難以捉摸之處。
              </p>
            </div>
          </div>
        </section>

        {/* ── 顏料 ── */}
        <section id="pigments" className="scroll-mt-28 py-20">
          <SectionTitle no="ii." zh="顏料" en="The Palette" />
          <p className="mb-14 max-w-xl text-[15px] leading-9 text-ink/80">
            我們的調色盤只有六色。少即是多——限制顏色，反而能讓畫面更和諧，也更認識每一支顏料的脾氣。
          </p>
          <div className="sheet grid gap-x-10 gap-y-12 p-10 sm:grid-cols-2 lg:grid-cols-3">
            {pigments.map((pg) => (
              <div key={pg.zh}>
                <svg viewBox="0 0 220 70" className="mb-4 h-16 w-full" aria-hidden>
                  <defs>
                    <linearGradient id={`swatch-${pg.zh}`} x1="0" x2="1">
                      <stop offset="0" stopColor={pg.color} stopOpacity="0.95" />
                      <stop offset="1" stopColor={pg.color} stopOpacity="0.08" />
                    </linearGradient>
                  </defs>
                  <rect x="8" y="10" width="204" height="50" fill={`url(#swatch-${pg.zh})`} filter="url(#wc-b)" style={{ mixBlendMode: "multiply" }} />
                </svg>
                <div className="mb-2 flex items-baseline gap-3">
                  <h3 className="text-xl tracking-[0.25em]">{pg.zh}</h3>
                  <span className="font-display text-sm italic text-sepia">{pg.en}</span>
                </div>
                <p className="mb-2 text-xs tracking-[0.2em] text-seal/80">{pg.note}</p>
                <p className="text-sm leading-7 text-ink/75">{pg.use}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 技法 ── */}
        <section id="techniques" className="scroll-mt-28 py-20">
          <SectionTitle no="iii." zh="技法" en="Techniques" />
          <ol className="divide-y hairline border-y">
            {techniques.map((t) => (
              <li key={t.zh} className="grid items-center gap-6 py-8 md:grid-cols-[4rem_12rem_1fr_auto]">
                <span className="text-3xl font-light text-seal/80">{t.no}</span>
                <div>
                  <h3 className="text-xl tracking-[0.3em]">{t.zh}</h3>
                  <span className="font-display text-sm italic text-sepia">{t.en}</span>
                </div>
                <p className="max-w-lg text-[15px] leading-8 text-ink/80">{t.text}</p>
                <TechniqueDemo kind={t.demo} />
              </li>
            ))}
          </ol>
        </section>

        {/* ── 畫廊 ── */}
        <section id="gallery" className="scroll-mt-28 py-20">
          <SectionTitle no="iv." zh="畫廊" en="Gallery" />
          <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((w, i) => (
              <figure key={w.title} className={i % 3 === 1 ? "lg:mt-16" : ""}>
                <div className="border-[10px] border-[#4a3b2e] bg-[#f8f4ec] p-6 shadow-[0_18px_30px_-14px_rgba(40,28,18,0.55),inset_0_0_0_1px_rgba(0,0,0,0.08)]">
                  <div className="shadow-[inset_0_2px_6px_rgba(0,0,0,0.18)]">
                    <Painting kind={w.kind} className="block aspect-[4/5] w-full" />
                  </div>
                </div>
                <figcaption className="mt-5 text-sm">
                  <span className="tracking-[0.25em]">《{w.title}》</span>
                  <span className="mt-1 block font-display italic text-sepia">
                    {w.en} · Watercolour · {w.size}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── 課程 ── */}
        <section id="classes" className="scroll-mt-28 py-20">
          <SectionTitle no="v." zh="課程" en="Classes" />
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="mb-8 text-2xl font-light leading-[1.9] tracking-[0.12em]">
                一張紙、一支筆、
                <br />
                一杯清水，就可以開始。
              </p>
              <p className="mb-10 text-[15px] leading-9 text-ink/80">
                每班最多八人，畫材由畫室提供。不需要任何基礎，只需要一點耐心，和願意弄髒手的心情。
              </p>
              <a href="mailto:hello@watercolor.example" className="inline-block bg-ink px-8 py-3 text-sm tracking-[0.25em] text-paper transition-colors hover:bg-seal">
                來信報名
              </a>
            </div>
            <ul className="divide-y hairline border-y">
              {classes.map((c) => (
                <li key={c.name} className="grid gap-2 py-7 sm:grid-cols-[1fr_auto]">
                  <div>
                    <div className="mb-1 flex items-baseline gap-3">
                      <h3 className="text-lg tracking-[0.25em]">{c.name}</h3>
                      <span className="font-display text-sm italic text-sepia">{c.en}</span>
                    </div>
                    <p className="text-sm leading-7 text-ink/75">{c.desc}</p>
                  </div>
                  <div className="text-sm leading-7 text-sepia sm:text-right">
                    <p>{c.time}</p>
                    <p>共 {c.length}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
