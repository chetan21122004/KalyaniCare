type LeadEvent = "contact_click" | "generate_lead" | "enquiry_handoff";

export function trackLeadEvent(event: LeadEvent, method: string, context = "site") {
  if (typeof window === "undefined") return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  // Never send names, phone numbers, society details or child data to analytics.
  analytics.gtag?.("event", event, {
    contact_method: method,
    content_group: context,
    page_path: window.location.pathname,
    service_postal_code: "411057",
  });
}
