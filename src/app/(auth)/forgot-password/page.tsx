import type { Metadata } from "next";

export const instant = false;
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your Positive Futures Training password.",
};

export default function ForgotPasswordPage() {
  return <AuthForm mode="forgot-password" />;
}
