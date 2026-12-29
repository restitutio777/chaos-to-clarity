"use client";

import { useState, type FormEvent } from "react";

type Zustand = "bereit" | "sendet" | "gesendet" | "nicht-eingerichtet" | "fehler";

const feld =
  "w-full px-4 py-3.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all duration-300 placeholder:text-text-muted/60";

export function ContactForm({ email }: { email: string }) {
  const [zustand, setZustand] = useState<Zustand>("bereit");

  async function absenden(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setZustand("sendet");
    try {
      const antwort = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (antwort.ok) {
        form.reset();
        setZustand("gesendet");
      } else {
        setZustand(antwort.status === 503 ? "nicht-eingerichtet" : "fehler");
      }
    } catch {
      setZustand("fehler");
    }
  }

  return (
    <form className="space-y-5" onSubmit={absenden}>
      <div>
        <label htmlFor="name" className="block text-sm text-text-muted mb-2">
          Name
        </label>
        <input type="text" id="name" name="name" required autoComplete="name" placeholder="Dein vollständiger Name" className={feld} />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm text-text-muted mb-2">
          E-Mail
        </label>
        <input type="email" id="email" name="email" required autoComplete="email" placeholder="deine@email.de" className={feld} />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm text-text-muted mb-2">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Erzähl mir kurz, was dich gerade beschäftigt und was du dir vom Coaching erhoffst..."
          className={`${feld} resize-none`}
        />
      </div>

      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button
        type="submit"
        disabled={zustand === "sendet"}
        className="btn-shimmer btn-press w-full bg-accent text-white px-8 py-4.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-[0_12px_40px_-8px_rgba(181,106,92,0.4)] hover:bg-accent/90 disabled:opacity-60"
      >
        {zustand === "sendet" ? "Wird gesendet …" : "Nachricht senden"}
      </button>

      <p role="status" className="text-sm text-text-muted text-center min-h-5">
        {zustand === "gesendet" && "Danke, deine Nachricht ist angekommen. Ich melde mich bei dir."}
        {zustand === "nicht-eingerichtet" &&
          "Das Formular ist noch nicht mit einem Postfach verbunden. Deine Nachricht wurde nicht gesendet."}
        {zustand === "fehler" && (
          <>
            Das hat leider nicht geklappt, deine Nachricht wurde nicht gesendet. Bitte versuch es noch einmal
            {email && (
              <>
                {" "}
                oder schreib an <a href={`mailto:${email}`} className="text-accent underline">{email}</a>
              </>
            )}
            .
          </>
        )}
      </p>
    </form>
  );
}
