// GA4 Measurement ID (e.g. "G-XXXXXXXXXX"). Empty until Corey creates a GA4 property.
export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

// Full CallRail swap.js URL, e.g. https://cdn.callrail.com/companies/<id>/<hash>/12/swap.js
export const callrailSwapSrc = process.env.NEXT_PUBLIC_CALLRAIL_SWAP_SRC?.trim() || "";

// Google Search Console "HTML tag" verification content value (not the whole tag).
export const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Fire a GA4 event. Safely does nothing when GA4 is not configured or not loaded yet. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !gaMeasurementId) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["event", name, params]);
}
