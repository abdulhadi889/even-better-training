import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "Refund and cancellation policy for Evenbetters Academy.",
};

export default function RefundsPage() {
  return (
    <LegalPage title="Refund & cancellation policy" updated="3 November 2026">
      <p>
        This policy explains how cancellations and refunds work for course purchases and
        subscriptions on {brand.name}.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">
        Subscriptions
      </h2>
      <p>
        You can cancel a recurring subscription from your account settings. Access normally
        continues until the end of the paid billing period. Renewal and cancellation information
        is shown clearly before purchase.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">
        Digital content
      </h2>
      <p>
        Where digital content is made available during a cancellation period, we will request
        the acknowledgements required under UK consumer rules. Final refund rules will be
        confirmed with legal counsel before launch.
      </p>
      <p>
        Contact {brand.supportEmail} for refund requests. Stripe-powered refund management will
        be available to administrators in Phase 5+.
      </p>
    </LegalPage>
  );
}
