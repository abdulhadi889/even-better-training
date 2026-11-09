import type { Metadata } from "next";

export const instant = false;
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Create your Evenbetters Academy account.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
