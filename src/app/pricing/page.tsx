import { redirect } from "next/navigation";

// Pricing now lives inline on the homepage (one-pager). Keep the old route
// working by sending it to the on-page section.
export default function PricingPage() {
  redirect("/#pricing");
}
