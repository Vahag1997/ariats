import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

const checklist = [
  "Dedicated project manager",
  "Weekly progress updates",
  "Source code handoff",
  "Quality assurance and testing",
  "Launch support for app stores",
  "Post-launch stabilization",
];

export const metadata = createPageMetadata({
  title: "Services",
  description: "Explore iOS, Android, React Native, backend, design, and maintenance services from Aria Ts.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Services"
        title="Mobile app services built for quality and speed"
        description="Choose full product delivery or targeted support where your team needs extra leverage."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {services.map((service, index) => (
          <article key={service.slug} className="surface-card rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sky-600">Service {index + 1}</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">{service.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Deliverables</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="surface-card-strong mt-12 rounded-2xl p-6 sm:p-7">
        <h2 className="text-xl font-bold text-slate-900">What you get with every engagement</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {checklist.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">
              <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
