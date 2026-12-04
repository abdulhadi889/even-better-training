import { type ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AuthScreen } from "@/components/auth/auth-screen";
import { CookieNotice } from "@/components/marketing/cookie-notice";
import { SaleBanner } from "@/components/marketing/offer-banner";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function MarketingLayout() {
  return (
    <>
      <SiteHeader />
      <SaleBanner />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <CookieNotice />
    </>
  );
}

export function AuthLayout() {
  const { pathname } = useLocation();
  const ownFrame =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/instructor") ||
    pathname.startsWith("/business");

  if (ownFrame) {
    return (
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    );
  }

  return (
    <AuthScreen>
      <Outlet />
    </AuthScreen>
  );
}

export function PlainLayout({ children }: { children?: ReactNode }) {
  return children ? <>{children}</> : <Outlet />;
}
