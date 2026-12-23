"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const FLAG = "btr_lead_submitted";

export function markLeadSubmitted(source: string) {
  try {
    sessionStorage.setItem(FLAG, source || "unknown");
  } catch {
    // sessionStorage may be unavailable (private mode); tracking is best-effort.
  }
}

/** Fires GA4 generate_lead once when the visitor arrives from a successful form submission. */
export function ThankYouTracker() {
  useEffect(() => {
    let source: string | null = null;
    try {
      source = sessionStorage.getItem(FLAG);
      if (source !== null) sessionStorage.removeItem(FLAG);
    } catch {
      source = null;
    }
    if (source === null) return;
    trackEvent("generate_lead", { form_id: "mrpkyvow", source_page: source });
  }, []);

  return null;
}
