import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { GsapProvider } from "@/components/motion/gsap-provider";
import { PageLoader } from "@/spa/async-page";
import { AuthLayout, MarketingLayout } from "@/spa/layouts";
import { Page } from "@/spa/page";
import { ParamPage } from "@/spa/param-page";

const AuthCallbackPage = lazy(() =>
  import("@/spa/auth-callback").then((m) => ({ default: m.AuthCallbackPage })),
);
const StudentLayout = lazy(() =>
  import("@/spa/portal-layouts").then((m) => ({ default: m.StudentLayout })),
);

function AuthCodeBridge() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname.startsWith("/auth/callback")) return;
    const params = new URLSearchParams(location.search);
    const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
    const code = params.get("code");
    const tokenHash = params.get("token_hash") || hash.get("token_hash");
    const accessToken = hash.get("access_token");
    if (!code && !tokenHash && !accessToken) return;
    const next = new URLSearchParams();
    if (code) next.set("code", code);
    if (tokenHash) next.set("token_hash", tokenHash);
    const type = params.get("type") || hash.get("type");
    if (type) next.set("type", type);
    next.set("next", params.get("next") || (type === "recovery" ? "/student/settings" : "/student/dashboard"));
    navigate(`/auth/callback?${next.toString()}${location.hash}`, { replace: true });
  }, [location, navigate]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthCodeBridge />
      <GsapProvider>
        <Suspense fallback={<PageLoader />}>
        <div
          className="flex min-h-full flex-1 flex-col antialiased"
          style={
            {
              "--font-sora": "Sora, ui-sans-serif, system-ui, sans-serif",
              "--font-figtree": "Figtree, ui-sans-serif, system-ui, sans-serif",
              fontFamily: "var(--font-figtree)",
            } as React.CSSProperties
          }
        >
          <Routes>
            <Route element={<MarketingLayout />}>
              <Route index element={<Page module={() => import("@/app/(marketing)/page")} />} />
              <Route path="about" element={<Page module={() => import("@/app/(marketing)/about/page")} />} />
              <Route path="contact" element={<Page module={() => import("@/app/(marketing)/contact/page")} />} />
              <Route path="courses" element={<Page module={() => import("@/app/(marketing)/courses/page")} />} />
              <Route path="courses/:slug" element={<ParamPage module={() => import("@/app/(marketing)/courses/[slug]/page")} />} />
              <Route path="categories" element={<Page module={() => import("@/app/(marketing)/categories/page")} />} />
              <Route path="pricing" element={<Page module={() => import("@/app/(marketing)/pricing/page")} />} />
              <Route path="corporate" element={<Page module={() => import("@/app/(marketing)/corporate/page")} />} />
              <Route path="portals" element={<Page module={() => import("@/app/(marketing)/portals/page")} />} />
              <Route path="company" element={<Page module={() => import("@/app/(marketing)/company/page")} />} />
              <Route path="how-to-book" element={<Page module={() => import("@/app/(marketing)/how-to-book/page")} />} />
              <Route path="certificate-guidance" element={<Page module={() => import("@/app/(marketing)/certificate-guidance/page")} />} />
              <Route path="cpd-certificates" element={<Navigate to="/certificate-guidance" replace />} />
              <Route path="become-instructor" element={<Page module={() => import("@/app/(marketing)/become-instructor/page")} />} />
              <Route path="faqs" element={<Page module={() => import("@/app/(marketing)/faqs/page")} />} />
              <Route path="blog" element={<Page module={() => import("@/app/(marketing)/blog/page")} />} />
              <Route path="blog/:slug" element={<ParamPage module={() => import("@/app/(marketing)/blog/[slug]/page")} />} />
              <Route path="pay" element={<ParamPage module={() => import("@/app/(marketing)/pay/page")} />} />
              <Route path="terms" element={<Page module={() => import("@/app/(marketing)/terms/page")} />} />
              <Route path="privacy" element={<Page module={() => import("@/app/(marketing)/privacy/page")} />} />
              <Route path="cookies" element={<Page module={() => import("@/app/(marketing)/cookies/page")} />} />
              <Route path="accessibility" element={<Page module={() => import("@/app/(marketing)/accessibility/page")} />} />
              <Route path="safeguarding" element={<Page module={() => import("@/app/(marketing)/safeguarding/page")} />} />
              <Route path="refunds" element={<Page module={() => import("@/app/(marketing)/refunds/page")} />} />
            </Route>

            <Route element={<AuthLayout />}>
              <Route path="login" element={<ParamPage module={() => import("@/app/(auth)/login/page")} />} />
              <Route path="register" element={<Page module={() => import("@/app/(auth)/register/page")} />} />
              <Route path="forgot-password" element={<Page module={() => import("@/app/(auth)/forgot-password/page")} />} />
              <Route path="admin/login" element={<ParamPage module={() => import("@/app/admin/login/page")} />} />
              <Route path="instructor/login" element={<ParamPage module={() => import("@/app/instructor/login/page")} />} />
              <Route path="business/login" element={<ParamPage module={() => import("@/app/business/login/page")} />} />
            </Route>

            <Route path="auth/callback" element={<AuthCallbackPage />} />
            <Route path="verify" element={<Page module={() => import("@/app/verify/page")} />} />
            <Route path="certificate/:code" element={<ParamPage module={() => import("@/app/certificate/[code]/page")} />} />

            <Route path="student" element={<StudentLayout />}>
              <Route path="dashboard" element={<Page module={() => import("@/app/student/dashboard/page")} />} />
              <Route path="catalogue" element={<Page module={() => import("@/app/student/catalogue/page")} />} />
              <Route path="courses" element={<Page module={() => import("@/app/student/courses/page")} />} />
              <Route path="certificates" element={<Page module={() => import("@/app/student/certificates/page")} />} />
              <Route path="support" element={<Page module={() => import("@/app/student/support/page")} />} />
              <Route path="settings" element={<Page module={() => import("@/app/student/settings/page")} />} />
              <Route path="learn/package/:id" element={<ParamPage module={() => import("@/app/student/learn/package/[id]/page")} />} />
              <Route path="learn/:slug" element={<ParamPage module={() => import("@/app/student/learn/[slug]/page")} />} />
            </Route>

            <Route path="admin/dashboard" element={<Page module={() => import("@/app/admin/dashboard/page")} />} />
            <Route path="admin/students" element={<Page module={() => import("@/app/admin/students/page")} />} />
            <Route path="admin/trainers" element={<Page module={() => import("@/app/admin/trainers/page")} />} />
            <Route path="admin/courses" element={<Page module={() => import("@/app/admin/courses/page")} />} />
            <Route path="admin/scorm" element={<Page module={() => import("@/app/admin/scorm/page")} />} />
            <Route path="admin/payments" element={<Page module={() => import("@/app/admin/payments/page")} />} />
            <Route path="admin/enquiries" element={<Page module={() => import("@/app/admin/enquiries/page")} />} />
            <Route path="admin/revenue" element={<Page module={() => import("@/app/admin/revenue/page")} />} />
            <Route path="admin/organisations" element={<Page module={() => import("@/app/admin/organisations/page")} />} />

            <Route path="instructor/dashboard" element={<Page module={() => import("@/app/instructor/dashboard/page")} />} />
            <Route path="instructor/courses" element={<Page module={() => import("@/app/instructor/courses/page")} />} />
            <Route path="instructor/students" element={<Page module={() => import("@/app/instructor/students/page")} />} />
            <Route path="instructor/lectures" element={<Page module={() => import("@/app/instructor/lectures/page")} />} />
            <Route path="instructor/scorm" element={<Page module={() => import("@/app/instructor/scorm/page")} />} />

            <Route path="business/dashboard" element={<Page module={() => import("@/app/business/dashboard/page")} />} />
            <Route path="business/people" element={<Page module={() => import("@/app/business/people/page")} />} />
            <Route path="business/training" element={<Page module={() => import("@/app/business/training/page")} />} />
            <Route path="business/reports" element={<Page module={() => import("@/app/business/reports/page")} />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        </Suspense>
      </GsapProvider>
    </BrowserRouter>
  );
}
