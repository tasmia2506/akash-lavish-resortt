"use client";

import { type FormEvent, useState } from "react";
import { resort } from "@/data/resort";
import { formatDate } from "@/lib/dates";
import { packages, stays } from "@/lib/booking/catalog";
import { whatsappLink } from "@/lib/whatsapp";

const count = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String(from + i));

/** Booking enquiry. It opens WhatsApp with the details ready; the booking is confirmed by the resort. */
export default function BookingForm() {
  const [type, setType] = useState<"Accommodation" | "Day Out Package">("Day Out Package");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);
  const options = type === "Accommodation" ? stays.map((s) => s.name) : packages.map((p) => p.name);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const problems: Record<string, string> = {};
    if (d.name.trim().length < 2) problems.name = "Please tell us your name.";
    if (d.phone.replace(/\D/g, "").length < 8)
      problems.phone = "Please enter a phone number we can reach.";
    if (!d.date) problems.date = "Please choose a preferred date.";
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const text = [
      `Hello ${resort.name}!`,
      "",
      "I would like to enquire about a booking.",
      "",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Booking Type: ${type}`,
      `Preferred Date: ${formatDate(d.date)}`,
      `Adults: ${d.adults}`,
      `Children: ${d.children}`,
      `Package/Accommodation: ${d.choice || "Not chosen yet"}`,
      `Additional Requirements: ${d.notes.trim() || "None"}`,
      "",
      "Please share availability and further details.",
      "",
      "Thank you!",
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  const err = (name: string) => errors[name] && <em className="warn">{errors[name]}</em>;

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field-pair">
        <div>
          <label className="field">
            <span>Full name *</span>
            <input name="name" autoComplete="name" required aria-invalid={!!errors.name} />
          </label>
          {err("name")}
        </div>
        <div>
          <label className="field">
            <span>Phone number *</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              aria-invalid={!!errors.phone}
            />
          </label>
          {err("phone")}
        </div>
      </div>
      <div className="field-pair">
        <label className="field">
          <span>Booking type</span>
          <select name="type" value={type} onChange={(e) => setType(e.target.value as typeof type)}>
            <option>Day Out Package</option>
            <option>Accommodation</option>
          </select>
        </label>
        <div>
          <label className="field">
            <span>Preferred date *</span>
            <input name="date" type="date" required aria-invalid={!!errors.date} />
          </label>
          {err("date")}
        </div>
      </div>
      <div className="field-pair">
        <label className="field">
          <span>Adults</span>
          <select name="adults" defaultValue="2">
            {count(1, 20).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Children</span>
          <select name="children" defaultValue="0">
            {count(0, 10).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>{type === "Accommodation" ? "Accommodation" : "Package"}</span>
        <select key={type} name="choice" defaultValue="">
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Additional requirements</span>
        <textarea name="notes" rows={3} />
      </label>
      <div data-avoid-float>
        <button type="submit" className="btn btn-solid">
          Enquire on WhatsApp
        </button>
      </div>
      <p className="fine" role="status">
        {opened
          ? "WhatsApp should have opened with your details. Your booking is confirmed only after the resort replies."
          : "This opens WhatsApp with your details ready to send. Your booking is confirmed only after the resort replies."}
      </p>
    </form>
  );
}
