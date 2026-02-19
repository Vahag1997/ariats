import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

const values = [
  "Clarity in planning, scope, and execution.",
  "Clean, maintainable code with testing discipline.",
  "Fast iteration cycles based on user feedback.",
  "Long-term partnership beyond the initial launch.",
];

export const metadata = createPageMetadata({
  title: "About",
  description: "Learn about Aria Ts and how we build reliable mobile apps for modern businesses.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="About"
        title={`About ${siteConfig.companyName}`}
        description="We are a focused app studio helping teams launch high-quality mobile products with confidence."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="surface-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Who we are</h2>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            {siteConfig.companyName} is a product-minded engineering team specializing in iOS, Android, and cross-platform
            app delivery. We partner with startups and growing teams to build user-centric mobile experiences.
          </p>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            Our process combines strong product thinking, transparent communication, and practical engineering decisions
            that keep delivery predictable.
          </p>
        </article>

        <aside className="surface-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">What we value</h2>
          <ul className="mt-5 space-y-3">
            {values.map((value) => (
              <li key={value} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                {value}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Container>
  );
}
