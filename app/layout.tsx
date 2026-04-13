import type { Metadata } from "next";
import { Instrument_Serif, Fira_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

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
  title: {
    default: "Von Chaos zu Klarheit | Coaching für vielbeschäftigte Menschen",
    template: "%s | Von Chaos zu Klarheit",
  },
  description:
    "Weniger Chaos. Mehr Klarheit. Persönliches 1:1 Coaching für Menschen, die Ordnung und Einfachheit in ihr Leben bringen wollen.",
  keywords: [
    "Coaching",
    "Klarheit",
    "Ordnung",
    "Einfachheit",
    "Persönlichkeitsentwicklung",
    "Business Coaching",
    "Life Coaching",
    "DACH",
  ],
  openGraph: {
    title: "Von Chaos zu Klarheit",
    description:
      "Weniger Chaos. Mehr Klarheit. Dein nächster Schritt.",
    locale: "de_DE",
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
      lang="de"
      className={`${instrumentSerif.variable} ${firaSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <Header />
        <ScrollProgress />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
