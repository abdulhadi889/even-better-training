import type { Metadata } from "next";
import { PaymentForm } from "@/components/marketing/payment-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { packageById, type StudyPackageId } from "@/config/packages";

export const instant = false;
export const metadata: Metadata = { title: "Pay by bank transfer" };

export default async function PayPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  const packageId = (params.package || "single") as StudyPackageId;
  const pack = packageById(packageId);

  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Start courses"
        title="Pay by bank transfer"
        description={`${pack.name} · ${pack.priceLabel}. Send that amount to the same UK account used for every package, then upload a screenshot. An admin accepts or declines it before access opens.`}
      />
      <Section>
        <PaymentForm packageId={pack.id} />
      </Section>
    </div>
  );
}
