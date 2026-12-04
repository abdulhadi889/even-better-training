import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PaymentForm } from "@/components/marketing/payment-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { packageById, type StudyPackageId } from "@/config/packages";

export const instant = false;
export const metadata: Metadata = { title: "Pay by bank transfer" };

export default async function PayPage({
  searchParams,
}: {
  searchParams?: Promise<{ package?: string } | URLSearchParams>;
}) {
  const raw = searchParams ? await searchParams : {};
  const packageParam =
    raw instanceof URLSearchParams
      ? raw.get("package") || undefined
      : (raw as { package?: string }).package;
  const packageId = (packageParam || "single") as StudyPackageId;
  const pack = packageById(packageId);

  if (pack.id === "corporate" || Number(pack.amount) === 0) {
    redirect("/business/login");
  }

  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Start courses"
        title="Pay by bank transfer"
        description={`${pack.name} · ${pack.priceLabel}. Pay by bank transfer to hello@evenbettertraining.co.uk, then upload the receipt or screenshot. An admin approves or rejects it before access opens.`}
      />
      <Section>
        <PaymentForm packageId={pack.id} />
      </Section>
    </div>
  );
}
