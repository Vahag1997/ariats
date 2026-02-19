"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { navLinks, siteConfig } from "@/config/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-50">
      <Container>
        <nav className="flex h-[72px] items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500" aria-hidden="true" />
            <span className="text-lg font-extrabold tracking-tight text-slate-900">{siteConfig.companyName}</span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    active ? "bg-sky-100 text-sky-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Button href="/contact" className="px-4 py-2.5">
              {siteConfig.ctaLabel}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Open navigation menu</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white/95 md:hidden">
          <Container className="py-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                    pathname === item.href ? "bg-sky-100 text-sky-700" : "text-slate-700 hover:bg-slate-100"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button href="/contact" onClick={() => setOpen(false)} className="mt-2 w-full">
                {siteConfig.ctaLabel}
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
