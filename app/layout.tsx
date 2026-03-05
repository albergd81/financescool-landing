import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "FinancesCool – Aprende a invertir sin humo",
  description:
    "Micro-lecciones de finanzas para entender dinero, inflación, interés compuesto y carteras. 5 minutos al día, sin jerga ni estrés.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "FinancesCool – Educación financiera en 5 minutos al día",
    description:
      "Aprende a invertir desde cero con lecciones cortas, retos y rachas. Sin bancos conectados, sin trading loco.",
    url: siteUrl,
    siteName: "FinancesCool",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "FinancesCool – Aprende a invertir sin humo",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FinancesCool – Aprende a invertir sin humo",
    description:
      "Lecciones cortas para entender dinero, inflación, interés compuesto y carteras. Sin jerga, sin estrés.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
