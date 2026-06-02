import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { MenuDock } from "@/components/layout/MenuDock";
import { Providers } from "./providers";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studio-portfolio.example.com"),
  title: "Studio Portfolio — UI Kit",
  description:
    "A boutique-agency personal portfolio: editorial serif display, clean sans interface, one electric lime accent, and spring-physics motion.",
  openGraph: {
    title: "Studio Portfolio",
    description:
      "Developer by training, designer by obsession. Selected work, kind words, and the long way round.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Portfolio",
    description:
      "Developer by training, designer by obsession. Selected work, kind words, and the long way round.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior: opt-in so future Next.js keeps suppressing
    // native smooth-scroll during route transitions.
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <Providers>
          {children}
          {/* Floating nav dock, present on every page. */}
          <MenuDock />
        </Providers>
      </body>
    </html>
  );
}
