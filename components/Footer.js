import Link from "next/link";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { navLinks, siteConfig } from "@/config/site";

const socialIcons = {
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M7 10v7M7 7h.01M11 10v7m0-4a3 3 0 0 1 6 0v4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="3" y="3" width="18" height="18" rx="3" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="m4 4 16 16M20 4 4 20" strokeLinecap="round" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path
        d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3.2 3.2 0 0 0-.9-2.5c3 0 6-1.8 6-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.1 11.1 0 0 0-6 0C7 2.3 6 2.6 6 2.6a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.6 9c0 4.2 3 6 6 6a3.2 3.2 0 0 0-.9 2.5V21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/80 bg-white/60">
      <Container className="py-12 sm:py-14">
        <div className="surface-card-strong rounded-3xl p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <p className="text-2xl font-extrabold tracking-tight text-slate-900">{siteConfig.companyName}</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">{siteConfig.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact">{siteConfig.ctaLabel}</Button>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Navigation</h3>
              <ul className="mt-4 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-600">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Legal & Social</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/privacy" className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-600">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-600">
                    Terms of Use
                  </Link>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                {Object.entries(siteConfig.socialLinks).map(([key, href]) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-sky-200 hover:text-sky-600"
                    aria-label={key}
                  >
                    {socialIcons[key]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <p>Product design + engineering for modern mobile teams.</p>
        </div>
      </Container>
    </footer>
  );
}
