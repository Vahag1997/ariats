import Container from "@/components/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Aria Ts website and services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: February 18, 2026</p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">1. Information We Collect</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          We collect information you submit through contact forms, including name, email, company, and message content.
          We may also collect standard analytics and technical usage data.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">2. How We Use Information</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          We use submitted information to respond to inquiries, prepare project proposals, improve service quality, and
          maintain communication regarding requested services.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">3. Data Sharing</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          We do not sell personal data. We may share limited data with service providers involved in hosting, analytics,
          and communication tools under appropriate confidentiality controls.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">4. Data Retention</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          We retain data only for as long as necessary to fulfill business, legal, or operational requirements. You may
          request deletion of personal data by contacting us.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">5. Security</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          We apply reasonable technical and organizational safeguards to protect submitted data. No method of online
          transmission is guaranteed to be fully secure.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">6. Contact</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">For privacy requests, contact: ariatsat13@gmail.com</p>
      </article>
    </Container>
  );
}
