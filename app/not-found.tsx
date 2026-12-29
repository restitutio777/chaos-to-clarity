import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NotFound() {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-bg">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] mb-6">
          Diese Seite gibt es nicht.
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Vielleicht hilft dir die{" "}
          <Link href="/" className="text-accent underline">
            Startseite
          </Link>{" "}
          oder das{" "}
          <Link href="/coaching" className="text-accent underline">
            Coaching
          </Link>{" "}
          weiter.
        </p>
      </div>
    </section>
  );
}
