import type { Metadata } from "next";
import { Abel, Alef } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const abel = Abel({
  variable: "--font-abel",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const alef = Alef({
  variable: "--font-alef",
  subsets: ["latin"],
  weight: ["400", "700"],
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
      className={`${abel.variable} ${alef.variable} antialiased`}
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
