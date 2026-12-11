import { type CartItem, quote } from "./pricing";
import { whatsappBookingText } from "./summary";
import { whatsappLink } from "./whatsapp";

/** Opens the resort's WhatsApp with the booking details filled in. Nothing is held until they reply. */
export function openBookingOnWhatsApp(items: readonly CartItem[], today: string): void {
  const link = whatsappLink(whatsappBookingText(quote(items, today)));
  window.open(link, "_blank", "noopener,noreferrer");
}

export const BOOKING_NOTE =
  "This opens WhatsApp with your details. Your booking is confirmed only after the resort replies.";
