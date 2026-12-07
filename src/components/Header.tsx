const navItems = [
  { href: "#preface", label: "序", en: "Preface" },
  { href: "#pigments", label: "顏料", en: "Pigments" },
  { href: "#techniques", label: "技法", en: "Techniques" },
  { href: "#gallery", label: "畫廊", en: "Gallery" },
  { href: "#classes", label: "課程", en: "Classes" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b hairline bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex w-[min(1180px,90%)] items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-[3px] bg-seal text-[11px] leading-none text-[#f6e9df] shadow-[inset_0_0_0_2px_rgba(246,233,223,0.6)]">
            <span className="vertical tracking-[0.1em]">水彩</span>
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-medium tracking-[0.25em]">水彩時光</span>
            <span className="block font-display text-[11px] italic tracking-[0.2em] text-sepia">Atelier of Watercolour</span>
          </span>
        </a>

        <nav aria-label="主選單">
          <ul className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group flex flex-col items-center text-[15px] tracking-[0.2em] transition-colors hover:text-seal">
                  {item.label}
                  <span className="font-display text-[10px] italic tracking-[0.15em] text-sepia group-hover:text-seal">{item.en}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#classes"
          className="border border-ink/70 px-4 py-2 text-sm tracking-[0.2em] transition-colors hover:bg-ink hover:text-paper"
        >
          預約課程
        </a>
      </div>
    </header>
  );
}
