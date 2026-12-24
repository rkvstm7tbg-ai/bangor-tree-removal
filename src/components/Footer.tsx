import Link from "next/link";
import { nav, site, telHref } from "@/lib/site";
import { townPages } from "@/lib/towns";

export function Footer() {
  return (
    <footer className="mt-auto bg-pine-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-white">{site.name}</p>
          <p className="mt-2 text-sm leading-6 text-cream/80">
            A local referral service connecting Bangor and Central Maine homeowners
            with independent local tree pros for removal, trimming, stump grinding,
            storm-damage requests, and lot clearing.
          </p>
          <p className="mt-3 text-sm">
            <a href={telHref()} className="font-semibold text-white hover:text-gold">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a href={`mailto:${site.email}`} className="font-semibold text-white hover:text-gold">
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Services</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {nav.slice(0, 4).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/lot-clearing-bangor" className="hover:text-white">
                Lot Clearing
              </Link>
            </li>
            <li>
              <Link href="/hazardous-ash-tree-removal-bangor" className="hover:text-white">
                Hazardous Ash Removal
              </Link>
            </li>
            <li>
              <Link href="/maine-tree-guides" className="hover:text-white">
                Maine Tree Guides
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Company</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li>
              <Link href="/service-areas" className="hover:text-white">
                Service Areas
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <a href="#quote" className="hover:text-white">
                Free Estimate Form
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <nav aria-label="Towns we serve" className="mx-auto max-w-6xl px-4 py-4 text-sm text-cream/80">
          <span className="font-semibold text-white">Towns we serve: </span>
          {townPages.map((town, index) => (
            <span key={town.href}>
              {index > 0 ? " · " : ""}
              <Link href={town.href} className="hover:text-white">
                {town.name}
              </Link>
            </span>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-cream/65">
        <p className="mx-auto max-w-3xl">
          {site.name} is a referral and matching service. We connect homeowners with
          independent local tree service professionals and do not perform tree work
          ourselves. Each provider is an independent business responsible for its own
          licensing, insurance, estimates, and work.
        </p>
        <p className="mt-2">
          © {new Date().getFullYear()} {site.name}. Serving Bangor, Brewer, Hampden,
          Orono, Old Town, Veazie, Hermon, Glenburn, and surrounding Penobscot County.
        </p>
      </div>
    </footer>
  );
}
