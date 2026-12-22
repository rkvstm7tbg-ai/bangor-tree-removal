import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl text-pine">Page not found</h1>
      <p className="mt-3 leading-7 text-muted">
        That address is not on this site. Use the links below, or request a free estimate.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="rounded-md bg-pine px-4 py-3 font-semibold text-white">
          Home
        </Link>
        <Link href="/contact" className="rounded-md bg-gold px-4 py-3 font-semibold text-pine-deep">
          Contact
        </Link>
      </div>
    </section>
  );
}
