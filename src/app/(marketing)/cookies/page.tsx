import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: `How ${brand.name} uses cookies and similar technologies under UK PECR.`,
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      updated="9 November 2026"
      currentPath="/cookies"
      summary={`This policy explains how ${brand.name} uses cookies and similar technologies on our websites and learner portals, in line with the Privacy and Electronic Communications Regulations (PECR) and UK GDPR.`}
    >
      <LegalH2>1. What are cookies?</LegalH2>
      <p>
        Cookies are small text files stored on your device. Similar technologies include local
        storage, session storage, and pixels. Some are essential to run the site; others help us
        understand usage and improve the service.
      </p>

      <LegalH2>2. How we use cookies</LegalH2>
      <LegalList
        items={[
          "Essential cookies — required for security, authentication sessions, load balancing, and remembering your cookie preference. These do not require consent under PECR’s “strictly necessary” exception, but we still tell you about them.",
          "Optional analytics cookies — help us understand aggregated traffic and feature use. These stay off until you choose “Accept optional” on the cookie banner.",
          "We do not currently use advertising or social-media tracking cookies on the marketing site.",
        ]}
      />

      <LegalH2>3. Cookies we expect to use</LegalH2>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-[var(--eb-navy)]">
            <tr>
              <th className="px-3 py-2 font-bold">Name / type</th>
              <th className="px-3 py-2 font-bold">Purpose</th>
              <th className="px-3 py-2 font-bold">Duration</th>
              <th className="px-3 py-2 font-bold">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-3 py-2">Supabase / auth session</td>
              <td className="px-3 py-2">Keep you signed in securely</td>
              <td className="px-3 py-2">Session / provider default</td>
              <td className="px-3 py-2">Essential</td>
            </tr>
            <tr>
              <td className="px-3 py-2">pft_demo_portal</td>
              <td className="px-3 py-2">Demo portal role during development</td>
              <td className="px-3 py-2">Session</td>
              <td className="px-3 py-2">Essential (demo)</td>
            </tr>
            <tr>
              <td className="px-3 py-2">pft_cookie_prefs_v1</td>
              <td className="px-3 py-2">Stores your cookie choice</td>
              <td className="px-3 py-2">Local storage</td>
              <td className="px-3 py-2">Essential</td>
            </tr>
            <tr>
              <td className="px-3 py-2">Analytics (future)</td>
              <td className="px-3 py-2">Aggregate usage insights</td>
              <td className="px-3 py-2">As configured</td>
              <td className="px-3 py-2">Optional — consent required</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-600">
        Exact third-party cookie names will be listed here once production analytics and media
        vendors are enabled.
      </p>

      <LegalH2>4. Managing preferences</LegalH2>
      <p>
        On first visit you can choose <strong>Essential only</strong> or{" "}
        <strong>Accept optional</strong>. To change your mind later, clear site data for this
        domain in your browser (or ask support to document a preference-reset control once live).
        You can also block cookies in browser settings; essential features such as login may then
        stop working.
      </p>

      <LegalH2>5. More information</LegalH2>
      <p>
        See our{" "}
        <a href="/privacy" className="font-bold text-[var(--eb-sky)] underline">
          Privacy policy
        </a>{" "}
        and ICO guidance on cookies at ico.org.uk. Questions: {brand.supportEmail}.
      </p>
    </LegalPage>
  );
}
