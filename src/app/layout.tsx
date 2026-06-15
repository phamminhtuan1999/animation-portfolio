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
  // TODO: replace with your live domain — used to absolutize OG/canonical URLs.
  metadataBase: new URL("https://tuanpham.dev"),
  title: {
    default: "Tuan Pham — Senior Backend Engineer (Node.js, .NET, AWS)",
    template: "%s — Tuan Pham",
  },
  description:
    "Minh Tuan Pham is a Senior Backend Engineer with 4+ years building high-availability distributed systems in Node.js (NestJS), .NET 8, and AWS for government, healthcare, and e-commerce.",
  applicationName: "Tuan Pham — Portfolio",
  authors: [{ name: "Minh Tuan Pham" }],
  creator: "Minh Tuan Pham",
  keywords: [
    "Tuan Pham",
    "Minh Tuan Pham",
    "Senior Backend Engineer",
    "Backend Engineer",
    "Software Engineer",
    "Node.js",
    "NestJS",
    ".NET 8",
    "ASP.NET Core",
    "TypeScript",
    "AWS",
    "AWS Certified Solutions Architect",
    "Microservices",
    "Event-Driven Architecture",
    "Distributed Systems",
    "PostgreSQL",
    "Redis",
    "SQL Server",
    "Ho Chi Minh City",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "profile",
    siteName: "Tuan Pham",
    url: "/",
    locale: "en_US",
    title: "Tuan Pham — Senior Backend Engineer",
    description:
      "4+ years building high-availability systems in Node.js (NestJS), .NET 8, and AWS for government, healthcare, and e-commerce. Cut API latency by 75%.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuan Pham — Senior Backend Engineer",
    description:
      "Backend engineer (Node.js/NestJS, .NET 8, AWS). High-availability distributed systems for government, healthcare, and e-commerce.",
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
