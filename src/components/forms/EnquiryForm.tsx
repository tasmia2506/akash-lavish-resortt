"use client";

import { type FormEvent, useState } from "react";
import { resort } from "@/data/resort";
import { whatsappLink } from "@/lib/whatsapp";

interface EnquiryFormProps {
  kind?: "enquiry" | "story";
  stayOptions?: readonly string[];
}

const TYPES = [
  "Accommodation",
  "Day Out Package",
  "Activities",
  "Group Booking",
  "General Enquiry",
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Contact enquiry. It opens WhatsApp with the message ready; nothing is stored or emailed. */
export default function EnquiryForm({ kind = "enquiry", stayOptions = [] }: EnquiryFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);
  const story = kind === "story";

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const problems: Record<string, string> = {};
    if (d.name.trim().length < 2) problems.name = "Please tell us your name.";
    if (d.phone.replace(/\D/g, "").length < 8)
      problems.phone = "Please enter a phone number we can reach.";
    if (d.email.trim() && !EMAIL.test(d.email.trim()))
      problems.email = "That email looks incomplete.";
    if (d.message.trim().length < 5) problems.message = "Please write a short message.";
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const lines = story
      ? [
          `Hello ${resort.name}! I would like to share my story.`,
          `Name: ${d.name}`,
          `Phone: ${d.phone}`,
          ...(d.email.trim() ? [`Email: ${d.email}`] : []),
          ...(d.stay ? [`Where I stayed: ${d.stay}`] : []),
          "",
          d.message,
          "",
          "Thank you!",
        ]
      : [
          `Hello ${resort.name}!`,
          "",
          `Name: ${d.name}`,
          `Phone: ${d.phone}`,
          ...(d.email.trim() ? [`Email: ${d.email}`] : []),
          `Enquiry type: ${d.type}`,
          `Message: ${d.message}`,
          "",
          "Thank you!",
        ];
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  const field = (
    name: string,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label className="field">
        <span>
          {label}
          {props.required && <span aria-hidden="true"> *</span>}
        </span>
        <input name={name} aria-invalid={!!errors[name]} {...props} />
      </label>
      {errors[name] && <em className="warn">{errors[name]}</em>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field-pair">
        {field("name", "Full name", { autoComplete: "name", required: true })}
        {field("phone", "Phone number", {
          type: "tel",
          autoComplete: "tel",
          inputMode: "tel",
          required: true,
        })}
      </div>
      <div className="field-pair">
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        {story ? (
          <label className="field">
            <span>Where you stayed</span>
            <select name="stay" defaultValue="">
              <option value="">Select</option>
              {stayOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ) : (
          <label className="field">
            <span>Enquiry type</span>
            <select name="type" defaultValue={TYPES[4]}>
              {TYPES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div>
        <label className="field">
          <span>
            {story ? "Your story" : "Message"}
            <span aria-hidden="true"> *</span>
          </span>
          <textarea name="message" rows={4} required aria-invalid={!!errors.message} />
        </label>
        {errors.message && <em className="warn">{errors.message}</em>}
      </div>
      <div data-avoid-float>
        <button type="submit" className="btn btn-solid">
          Send on WhatsApp
        </button>
      </div>
      <p className="fine" role="status">
        {opened
          ? "WhatsApp should have opened with your message. Press send there to reach the resort."
          : "This opens WhatsApp with your message ready to send. Nothing is sent until you press send there."}
      </p>
    </form>
  );
}
