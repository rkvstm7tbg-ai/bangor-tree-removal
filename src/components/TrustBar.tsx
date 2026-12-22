import { trustSignals } from "@/lib/site";

export function TrustBar() {
  return (
    <section className="border-y border-line bg-white" aria-label="Why homeowners call">
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-5">
        {trustSignals.map((item) => (
          <li key={item.title}>
            <p className="font-semibold text-pine">{item.title}</p>
            <p className="mt-1 text-sm leading-5 text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
