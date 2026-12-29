import type { Metadata } from "next";
import { Instrument_Serif, Fira_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph } from "@/lib/jsonld";
import { site } from "@/lib/site";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const firaSans = Fira_Sans({
  variable: "--font-fira-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Von Chaos zu Klarheit | Coaching für vielbeschäftigte Menschen",
    template: "%s | Von Chaos zu Klarheit",
  },
  description: site.beschreibung,
  // "./" ergibt auf jeder Seite deren eigene Adresse
  alternates: { canonical: "./" },
  openGraph: {
    siteName: site.name,
    url: "./",
    locale: "de_DE",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { "max-image-preview": "large", "max-snippet": -1 },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${instrumentSerif.variable} ${firaSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;translate:none!important;scale:none!important;rotate:none!important}"}</style>
        </noscript>
        <JsonLd data={siteGraph()} />
        <Header />
        <ScrollProgress />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
