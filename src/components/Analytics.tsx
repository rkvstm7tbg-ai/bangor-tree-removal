"use client";

import Script from "next/script";
import { useEffect } from "react";
import { callrailSwapSrc, gaMeasurementId, trackEvent } from "@/lib/analytics";

export function Analytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="tel:"]');
      if (!link) return;
      trackEvent("phone_click", {
        link_url: link.getAttribute("href") || "",
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      {gaMeasurementId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
          </Script>
        </>
      ) : null}
      {callrailSwapSrc ? (
        <Script id="callrail-swap" src={callrailSwapSrc} strategy="afterInteractive" />
      ) : null}
    </>
  );
}
