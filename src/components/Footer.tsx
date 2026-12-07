export default function Footer() {
  return (
    <footer className="mt-32 border-t hairline">
      <div className="mx-auto grid w-[min(1180px,90%)] gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex gap-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[4px] bg-seal text-[#f6e9df] shadow-[inset_0_0_0_3px_rgba(246,233,223,0.55)]">
            <span className="vertical text-sm tracking-[0.15em]">時光</span>
          </span>
          <div>
            <p className="mb-3 text-xl tracking-[0.3em]">水彩時光</p>
            <p className="max-w-xs text-sm leading-7 text-sepia">
              一間安靜的小畫室。我們相信好的水彩不是被控制出來的，而是在水、顏料與紙之間，耐心等出來的。
            </p>
          </div>
        </div>

        <div className="text-sm leading-8">
          <p className="mb-2 font-display text-xs italic tracking-[0.25em] text-sepia">Index</p>
          <ul>
            <li><a href="#preface" className="hover:text-seal">序 — 關於水彩</a></li>
            <li><a href="#pigments" className="hover:text-seal">顏料 — 六色調色盤</a></li>
            <li><a href="#techniques" className="hover:text-seal">技法 — 四種筆法</a></li>
            <li><a href="#gallery" className="hover:text-seal">畫廊 — 近期作品</a></li>
          </ul>
        </div>

        <div className="text-sm leading-8">
          <p className="mb-2 font-display text-xs italic tracking-[0.25em] text-sepia">Visit</p>
          <p>hello@watercolor.example</p>
          <p>週二至週日　10:00 – 18:00</p>
          <p className="text-sepia">畫室採預約制，歡迎來信。</p>
        </div>
      </div>
      <div className="border-t hairline">
        <div className="mx-auto flex w-[min(1180px,90%)] flex-col justify-between gap-2 py-6 font-display text-xs italic tracking-[0.15em] text-sepia md:flex-row">
          <span>© 2026 水彩時光 · Atelier of Watercolour</span>
          <span>Painted on cold-pressed paper, with patience.</span>
        </div>
      </div>
    </footer>
  );
}
