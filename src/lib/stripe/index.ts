/**
 * Stripe integration stub — implemented in Phase 5.
 * Secret keys must only be used on the server.
 */
export function isStripeConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  );
}

export const stripeConfig = {
  currency: "gbp",
  webhookPath: "/api/stripe/webhooks",
} as const;
