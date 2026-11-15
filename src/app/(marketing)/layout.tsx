import { CookieNotice } from "@/components/marketing/cookie-notice";
import { SaleBanner } from "@/components/marketing/offer-banner";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <SaleBanner />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CookieNotice />
    </>
  );
}
