export function Faq({
  items,
  heading = "Frequently asked questions",
}: {
  items: { question: string; answer: string }[];
  heading?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="font-display text-3xl text-pine">{heading}</h2>
      <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-white">
        {items.map((item) => (
          <details key={item.question} className="group px-4 py-3">
            <summary className="cursor-pointer font-semibold text-ink marker:text-gold">
              {item.question}
            </summary>
            <p className="mt-2 pb-2 leading-7 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
