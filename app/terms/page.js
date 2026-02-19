import Container from "@/components/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms of Use",
  description: "Terms of use for Aria Ts website and app development services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Terms of Use</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: February 18, 2026</p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">1. Acceptance of Terms</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          By using this website, you agree to these terms. If you do not agree, please discontinue use of this website
          and related services.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">2. Service Scope</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Aria Ts provides app development and related consulting services as defined in signed project
          proposals or agreements. Website content is informational and may change without notice.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">3. Intellectual Property</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          All website content, branding, and materials are owned by Aria Ts unless stated otherwise. Client
          deliverable ownership is governed by project contracts.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">4. Limitation of Liability</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          To the maximum extent permitted by law, Aria Ts is not liable for indirect or consequential damages
          arising from website use or service interruptions.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">5. Payment and Project Terms</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Pricing, timelines, acceptance criteria, and payment schedules are defined per project in a written agreement.
          Delays caused by unmet client dependencies may affect delivery timelines.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">6. Contact</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">For legal inquiries, contact: ariatsat13@gmail.com</p>
      </article>
    </Container>
  );
}
