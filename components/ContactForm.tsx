"use client";

import type { FormEvent } from "react";
import { SITE } from "@/lib/site";

// No backend yet, so this opens the visitor's email app with the message filled in.
// TODO: swap for a form service (Formspree, a Next.js route handler + email API, etc.) when one is chosen.
export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "");
    const subject = "Website enquiry: " + (get("interest") || "General");
    const body =
      "Name: " + get("name") + "\n" +
      "Company: " + (get("company") || "-") + "\n" +
      "Email: " + get("email") + "\n" +
      "Interested in: " + (get("interest") || "-") + "\n\n" +
      "Where we are and where we want to be:\n" + get("message");
    window.location.href =
      `mailto:${SITE.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form mt-16" id="contact-form" onSubmit={onSubmit}>
      <div className="pair">
        <label>Name<input name="name" type="text" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="pair">
        <label>Company <span className="hint">Optional</span><input name="company" type="text" autoComplete="organization" /></label>
        <label>Interested in
          <select name="interest">
            <option>Consulting</option>
            <option>GDI Platform (Beacon, Luna, Stellar)</option>
            <option>US Expansion</option>
            <option>BeamX Foundation</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>Where you are and where you want to be<textarea name="message" required></textarea></label>
      <div className="actions">
        <button className="btn btn-primary" type="submit">Send message</button>
        <span className="hint">Opens your email app with the message ready</span>
      </div>
    </form>
  );
}
