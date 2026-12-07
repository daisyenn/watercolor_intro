import type { Metadata } from "next";
import { Noto_Serif_TC, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const serifTC = Noto_Serif_TC({
  variable: "--font-serif-tc",
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  preload: false,
});

const garamond = Cormorant_Garamond({
  variable: "--font-garamond",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "水彩時光｜水彩插畫畫室",
  description: "以水調色，以紙留白。介紹傳統水彩插畫的顏料、技法與作品。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${serifTC.variable} ${garamond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
