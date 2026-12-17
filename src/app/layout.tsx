import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import { LanguageProvider } from "@/lib/language";
import "./globals.css";

// Latin type is below the fold on first paint (the site opens in Arabic),
// so it loads on demand instead of competing for bandwidth.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

// Amiri, subset to the characters this site actually renders and self-hosted:
// half the bytes of the Google build, and it is the first font the page needs.
// Regenerate with `./scripts/subset-amiri.sh`.
const amiri = localFont({
  src: "./fonts/amiri-arabic-subset.woff2",
  variable: "--font-amiri",
  weight: "400",
  style: "normal",
  display: "swap",
  fallback: ["Noto Naskh Arabic", "Times New Roman", "serif"],
});

export const metadata: Metadata = {
  title: "إلى بسملة · To Besmala",
  description:
    "رسالةٌ رقمية في ثمانية فصول، كُتبت لشخصٍ واحد. — A digital letter in eight chapters, written for one person.",
  authors: [{ name: "CL4Y" }],
  keywords: ["To Besmala", "إلى بسملة", "letter", "chapters"],
  openGraph: {
    title: "إلى بسملة · To Besmala",
    description:
      "Some people enter our lives as moments. Others become chapters.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cormorant.variable} ${amiri.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-void text-paper">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
