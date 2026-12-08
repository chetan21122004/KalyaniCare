"use client";

import { useState, type FormEvent } from "react";
import { Phone, Send } from "lucide-react";
import { CONTACT_PHONE_DISPLAY_IN, CONTACT_PHONE_E164, getWhatsAppHrefWithService } from "@/lib/contact";
import { trackLeadEvent } from "@/lib/lead-events";

export default function LocalEnquiry({ location = "", care = "nanny or babysitter care" }: { location?: string; care?: string }) {
  const [error, setError] = useState("");
  const fieldClass = "mt-1 block w-full min-w-0 rounded-md border border-border bg-background px-3 py-2.5 text-base";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("postalCode")).trim() !== "411057") {
      setError("Our service area is PIN 411057. Please check your home's postal address.");
      return;
    }
    const society = String(data.get("society") ?? "").trim();
    if (!society) { setError("Please enter your society or building name."); return; }
    setError("");
    const topic = `${care}${location ? ` in ${location}` : " in PIN 411057"}\nSociety/building: ${society}\nPIN: 411057\nChild's age: ${data.get("childAge")}\nCare hours: ${data.get("hours")}\nPreferred start: ${data.get("startDate") || "To discuss"}\nEnquiry page: ${window.location.pathname}`;
    trackLeadEvent("enquiry_handoff", "whatsapp", location || care);
    window.location.assign(getWhatsAppHrefWithService(topic));
  }

  return (
    <section id="local-enquiry" className="scroll-mt-24 rounded-lg border border-border bg-background p-5 sm:p-6" aria-labelledby="local-enquiry-title">
      <h2 id="local-enquiry-title" className="text-2xl font-bold text-primary-deep">Discuss your care needs</h2>
      <p className="mt-2 text-sm text-muted-foreground">{location || "Pune"} · Homes in PIN 411057. Availability and fees confirmed after enquiry.</p>
      <form onSubmit={submit} className="mt-5 grid gap-4">
        <label className="text-sm font-medium">Society or building
          <input name="society" required maxLength={160} autoComplete="address-line1" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">Home PIN code
          <input name="postalCode" required inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" maxLength={6} placeholder="411057" className={fieldClass} aria-describedby={error ? "local-enquiry-error" : undefined} />
        </label>
        <div className="text-sm font-medium">
          <label htmlFor="local-child-age">Child&apos;s age</label>
          <select id="local-child-age" name="childAge" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select age group</option>
            <option>Under 1 year</option><option>1-3 years</option><option>4-6 years</option><option>7 years or older</option><option>Multiple children</option>
          </select>
        </div>
        <label className="text-sm font-medium">Hours and weekdays
          <input name="hours" required maxLength={160} placeholder="e.g. Mon-Fri, 9 am to 5 pm" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">Preferred start date <span className="font-normal">(optional)</span>
          <input name="startDate" type="date" className={fieldClass} />
        </label>
        {error && <p id="local-enquiry-error" role="alert" className="text-sm text-red-700">{error}</p>}
        <button type="submit" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 font-semibold text-primary-foreground hover:bg-primary/90"><Send className="h-4 w-4 shrink-0" />Continue on WhatsApp</button>
        <a href={`tel:${CONTACT_PHONE_E164}`} onClick={() => trackLeadEvent("contact_click", "phone", location || care)} className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-primary"><Phone className="h-4 w-4 shrink-0" />{CONTACT_PHONE_DISPLAY_IN}</a>
      </form>
    </section>
  );
}
