// The booking request as plain text, for the email and for WhatsApp.
import { formatDate } from "./dates.ts";
import { nightsBetween, type PricedItem, type Quote, rupees } from "./pricing.ts";

export interface Customer {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export function validateCustomer(c: Customer, consent: boolean): Record<string, string> {
  const errors: Record<string, string> = {};
  if (c.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (c.phone.replace(/\D/g, "").length < 8)
    errors.phone = "Please enter a phone number we can reach.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()))
    errors.email = "Please enter your email address.";
  if (!consent) errors.consent = "Please tick the box so we can contact you.";
  return errors;
}

export function whenText(priced: PricedItem): string {
  const { item } = priced;
  if (item.type === "package") return item.date ? formatDate(item.date) : "Date not chosen";
  const nights = nightsBetween(item.checkIn, item.checkOut);
  if (!nights) return "Dates not chosen";
  return `${formatDate(item.checkIn)} to ${formatDate(item.checkOut)}`;
}

export function requestText(q: Quote, customer?: Customer): string {
  const blocks = q.items.map((p) => {
    const guests = p.item.type === "stay" ? [`Guests: ${p.item.guests}`] : [];
    return [
      p.name,
      `When: ${whenText(p)}`,
      ...guests,
      ...p.lines.map((l) => `${l.label}: ${rupees(l.amount)}`),
      ...(p.addons.length ? [`Add-ons (price on request): ${p.addons.join(", ")}`] : []),
      `Subtotal: ${rupees(p.total)}`,
    ].join("\n");
  });
  const who = customer
    ? [
        `Name: ${customer.name}`,
        `Phone: ${customer.phone}`,
        `Email: ${customer.email}`,
        ...(customer.notes.trim() ? [`Notes: ${customer.notes.trim()}`] : []),
      ].join("\n")
    : "";
  return [
    "Booking request for Akash Lavish Resort",
    ...blocks,
    `Estimate, confirmed by the resort: ${rupees(q.total)}`,
    who,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** The message sent to the resort on WhatsApp. Nothing is booked until the resort replies. */
export function whatsappBookingText(q: Quote): string {
  const blocks = q.items.map((p) => {
    const guests = p.item.type === "stay" ? [`Guests: ${p.item.guests}`] : [];
    const people =
      p.item.type === "package"
        ? [`Adults: ${p.item.adults}`, `Children: ${p.item.children}`, `Under 6: ${p.item.infants}`]
        : [];
    return [
      p.name,
      `When: ${whenText(p)}`,
      ...guests,
      ...people,
      ...(p.addons.length ? [`Add-ons: ${p.addons.join(", ")}`] : []),
      `Estimate: ${rupees(p.total)}`,
    ].join("\n");
  });
  return [
    "Hello Akash Lavish Resort!",
    "I would like to enquire about a booking.",
    ...blocks,
    `Estimated total: ${rupees(q.total)}`,
    "Please share availability and further details.",
    "Thank you!",
  ].join("\n\n");
}
