"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { markLeadSubmitted } from "@/components/ThankYouTracker";
import { formspreeAction, serviceCities, site, telHref } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

export function LeadForm({ source }: { source: string }) {
  const formId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const statusRef = useRef<HTMLParagraphElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (message) {
      statusRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [message]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company") || "").trim()) {
      setStatus("success");
      setMessage("Thanks. We received your request.");
      form.reset();
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch(formspreeAction(), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (!response.ok) {
        throw new Error("Formspree rejected the request");
      }

      setStatus("success");
      setMessage("Thanks. We received your request and will follow up shortly.");
      markLeadSubmitted(source);
      form.reset();
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setMessage("The form could not be sent. Please call");
    }
  }

  const fieldClass =
    "mt-1 w-full rounded-md border border-line bg-white px-3 py-2.5 text-ink shadow-sm";

  return (
    <form
      action={formspreeAction()}
      method="POST"
      onSubmit={onSubmit}
      className="grid gap-3"
      noValidate={false}
    >
      <input type="hidden" name="source_page" value={source} />
      <input type="hidden" name="_subject" value={`Tree estimate request from ${source}`} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input id={`${formId}-company`} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-pine">
          Full Name
          <input className={fieldClass} name="full_name" autoComplete="name" required />
        </label>
        <label className="text-sm font-semibold text-pine">
          Phone
          <input className={fieldClass} name="phone" type="tel" autoComplete="tel" required />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-pine">
          Email <span className="font-normal text-muted">(optional)</span>
          <input className={fieldClass} name="email" type="email" autoComplete="email" />
        </label>
        <label className="text-sm font-semibold text-pine">
          City
          <select className={fieldClass} name="city" required defaultValue="">
            <option value="" disabled>
              Select a city
            </option>
            {serviceCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="text-sm font-semibold text-pine">
        Tree Size/Type if known
        <input
          className={fieldClass}
          name="tree_size_type"
          placeholder="Example: 60 ft white pine leaning toward the garage"
        />
      </label>

      <label className="text-sm font-semibold text-pine">
        What do you need done? <span className="font-normal text-muted">(optional)</span>
        <textarea
          className={`${fieldClass} min-h-28`}
          name="job_details"
          placeholder="Removal, trimming, stump grinding, storm damage, lot clearing"
        />
      </label>

      <fieldset>
        <legend className="text-sm font-semibold text-pine">
          Preferred contact <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-4 text-sm">
          {["Phone call", "Text", "Email"].map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input type="radio" name="preferred_contact" value={option} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="rounded-md bg-cream px-3 py-2 text-sm leading-6 text-pine">
        Have photos of the tree? Text them to{" "}
        <a href={`sms:${site.phoneTel}`} className="font-semibold underline">
          {site.phoneDisplay}
        </a>{" "}
        for a faster estimate.
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-1 rounded-md bg-gold px-4 py-3 text-base font-bold text-pine-deep hover:bg-gold-deep hover:text-white disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Request Free Estimate"}
      </button>

      <p className="text-xs leading-5 text-muted">
        We use these details only to respond to your tree service request.
      </p>

      {message ? (
        <p
          ref={statusRef}
          role="status"
          className={`scroll-mb-24 text-sm font-semibold ${status === "success" ? "text-moss" : "text-bark"}`}
        >
          {message}
          {status === "error" ? (
            <>
              {" "}
              <a href={telHref()} className="underline">
                {site.phoneDisplay}
              </a>
            </>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}
