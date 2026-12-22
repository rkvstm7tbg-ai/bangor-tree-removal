"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site, telHref } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const callHref = telHref();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-pine-deep/95 text-cream backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-pine-deep"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-moss sm:h-10 sm:w-10" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-cream sm:h-6 sm:w-6">
              <path d="M12 2 18 11h-3.2L19 17H5l4.2-6H6L12 2Zm-1.2 15h2.4v5h-2.4v-5Z" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block max-w-[9.5rem] font-display text-sm leading-tight text-white sm:max-w-none sm:text-lg">
              {site.name}
            </span>
            <span className="hidden text-xs text-cream/80 sm:block">Bangor, Maine</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={callHref}
            className="rounded-md px-2 py-1 text-sm font-semibold text-white hover:text-gold"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
          </a>
          <a
            href="#quote"
            className="whitespace-nowrap rounded-md bg-gold px-3 py-2 text-sm font-bold text-pine-deep hover:bg-[#f0c36a]"
          >
            <span className="sm:hidden">Get Quote</span>
            <span className="hidden sm:inline">Get Free Quote</span>
          </a>
          <button
            type="button"
            className="rounded-md border border-white/20 px-2.5 py-2 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-white/10 lg:block" aria-label="Primary">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-2 px-4 py-2 text-sm text-cream/90">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
          <a href={callHref} className="mb-3 block font-semibold text-white">
            Call {site.phoneDisplay}
          </a>
          <ul className="grid gap-2 text-cream">
            <li>
              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
