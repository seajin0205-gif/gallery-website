import type { Metadata } from "next";
import {
  Gowun_Batang,
  Hahmlet,
  Newsreader,
  Noto_Sans_KR,
  Source_Sans_3,
} from "next/font/google";
import { InquiryToaster } from "@/components/InquiryToaster";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { brand } from "@/lib/brand";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Literary Hangul serif — pairs with Newsreader for display copy */
const gowunBatang = Gowun_Batang({
  variable: "--font-gowun-batang",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/** Clean Hangul sans — pairs with Source Sans 3 for body copy */
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Contemporary Hangul serif — case-study statement lines */
const hahmlet = Hahmlet({
  variable: "--font-hahmlet",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} — Gallery`,
  description: brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${sourceSans.variable} ${gowunBatang.variable} ${notoSansKr.variable} ${hahmlet.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-ink">
        <MotionRoot>{children}</MotionRoot>
        <InquiryToaster />
      </body>
    </html>
  );
}
