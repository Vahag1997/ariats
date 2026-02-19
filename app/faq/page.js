import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { faqItems } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "FAQ",
  description: "Frequently asked questions about process, timelines, and app development engagement.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions"
        description="Answers to frequent questions before kicking off a mobile app project."
      />

      <div className="mt-10 space-y-4">
        {faqItems.map((item, index) => (
          <details key={item.question} className="surface-card rounded-xl p-5">
            <summary className="cursor-pointer list-none pr-8 text-sm font-bold text-slate-900">
              <span className="mr-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-100 px-1 text-[10px] font-bold text-sky-700">
                {index + 1}
              </span>
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}
