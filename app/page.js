import Button from "@/components/Button";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { processSteps, services, siteConfig, testimonials, trustBadges } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

const heroMetrics = [
  { value: "40+", label: "Projects Shipped" },
  { value: "4.9/5", label: "Client Satisfaction" },
  { value: "8-14w", label: "Typical MVP Timeline" },
];

export const metadata = createPageMetadata({
  title: "Home",
  description: "Aria Ts builds fast, scalable iOS and Android apps with clean UX and reliable delivery.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow">Mobile App Studio</p>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                We build iOS & Android apps that users love
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {siteConfig.tagline} From idea to launch, we deliver polished products with a clear roadmap and dependable
                execution.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/contact">{siteConfig.ctaLabel}</Button>
                <Button href="/services" variant="secondary">
                  See Services
                </Button>
              </div>

              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {heroMetrics.map((item) => (
                  <div key={item.label} className="surface-card rounded-2xl p-4">
                    <p className="text-xl font-extrabold text-slate-900">{item.value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -top-8 -right-6 h-44 w-44 rounded-full bg-sky-300/30 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-8 -left-6 h-44 w-44 rounded-full bg-teal-300/30 blur-3xl" aria-hidden="true" />

              <div className="surface-card-strong relative rounded-[28px] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">App Dashboard Preview</p>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">Production Ready</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-4">
                    <div className="h-24 rounded-xl bg-sky-100" />
                    <div className="mt-3 h-2 rounded-full bg-sky-100" />
                    <div className="mt-2 h-2 w-2/3 rounded-full bg-sky-100" />
                  </div>
                  <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-4">
                    <div className="h-24 rounded-xl bg-teal-100" />
                    <div className="mt-3 h-2 rounded-full bg-teal-100" />
                    <div className="mt-2 h-2 w-2/3 rounded-full bg-teal-100" />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="h-2 rounded-full bg-slate-100" />
                  <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-100" />
                  <div className="mt-2 h-2 w-2/5 rounded-full bg-slate-100" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-12">
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trustBadges.map((badge) => (
              <div key={badge} className="surface-card rounded-xl px-4 py-3 text-sm font-semibold text-slate-700">
                {badge}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="End-to-end mobile app development"
            description="Flexible support for new builds, app upgrades, and long-term growth."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="surface-card rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Process" title="A clear delivery framework" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="surface-card rounded-2xl p-5">
                <p className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-sky-100 px-2 text-xs font-bold text-sky-700">
                  {index + 1}
                </p>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="Trusted by product teams" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="surface-card rounded-2xl p-6">
                <blockquote className="text-sm leading-7 text-slate-700">“{item.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-slate-200 pt-4 text-sm">
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-slate-500">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20 pt-6">
        <Container>
          <div className="surface-card-strong rounded-3xl bg-gradient-to-r from-sky-600 to-cyan-500 p-8 text-white sm:p-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Ready to scope your app?</h2>
            <p className="mt-3 max-w-2xl text-sm text-sky-50 sm:text-base">
              Share your product goals and we will send a practical roadmap with timeline and budget direction.
            </p>
            <Button href="/contact" variant="secondary" className="mt-6 border-white/70 bg-white text-sky-700 hover:bg-sky-50">
              {siteConfig.ctaLabel}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
