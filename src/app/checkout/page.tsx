import { redirect } from "next/navigation";

// Bookings are sent on WhatsApp from each package or stay; there is no checkout.
export default function CheckoutPage() {
  redirect("/packages");
}
