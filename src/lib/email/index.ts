/**
 * Resend email integration stub — implemented in Phase 9.
 */
export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export const emailTemplates = [
  "welcome",
  "email-verification",
  "password-reset",
  "purchase-confirmation",
  "payment-receipt",
  "subscription-renewal",
  "payment-failure",
  "course-enrolment",
  "course-completion",
  "certificate-issued",
  "instructor-approval",
  "corporate-employee-invitation",
] as const;
