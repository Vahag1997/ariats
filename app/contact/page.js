import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Aria Ts for mobile app development quotes and project planning.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Contact"
        title="Tell us what you want to build"
        description="Share your app idea, timeline, and priorities. We will respond with clear next steps."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ContactForm />

        <aside className="surface-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-xl font-extrabold text-slate-900">Direct contact</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Prefer direct communication? Reach out by email and we will schedule a project discovery call.
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Email</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-flex text-sm font-semibold text-sky-700 hover:text-sky-600">
              {siteConfig.email}
            </a>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Response time</p>
            <p className="mt-2 text-sm font-medium text-slate-700">Usually within 1 business day.</p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
