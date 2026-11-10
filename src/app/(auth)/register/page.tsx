import type { Metadata } from "next";

export const instant = false;
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Create your Even Better Training account.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
