import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARSIS Law — The AI operations platform for US personal injury firms",
  description:
    "Answer every call. Follow up on every case. See everything happening. Own your market. AI Workers, Second Brain, Expert Marketplace, and Integrated CRM for PI law firms.",
  keywords: [
    "personal injury AI",
    "law firm intake",
    "AI Workers",
    "Second Brain",
    "Litify",
    "Filevine",
    "ARSIS Law",
    "PI law firm software",
  ],
  authors: [{ name: "ARSI Solutions" }],
  openGraph: {
    title: "ARSIS Law — AI operations for US personal injury firms",
    description:
      "AI Workers · Second Brain · Expert Marketplace · CRM & Case Data. Built for PI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ink-950 font-sans text-ink-50 antialiased">
        {children}
      </body>
    </html>
  );
}
