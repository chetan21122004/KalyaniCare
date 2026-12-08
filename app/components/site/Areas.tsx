import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { PUBLISHED_LOCATIONS, locationHref } from "@/lib/seo/catalog";

export default function Areas() {
  return <section id="areas" className="border-y border-border bg-muted/30 py-10 md:py-14">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl font-bold text-primary-deep">Nanny care in PIN 411057</h2>
      <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
        Hinjewadi, Wakad, Marunji and Maan, including the townships below. Care is restricted to homes in 411057.
        Priority coverage includes{" "}
        <Link href="/nanny-service-in-hinjewadi-phase-3" className="font-semibold text-primary underline underline-offset-4">
          nanny service in Hinjewadi Phase 3
        </Link>
        . Confirm your society address and daily hours (minimum six hours for regular bookings) when enquiring.
      </p>
      <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PUBLISHED_LOCATIONS.map((location) => <li key={location.slug} className="rounded-lg border border-border bg-background p-5">
          <MapPin className="h-5 w-5 text-primary" />
          <h3 className="mt-3 text-xl font-semibold"><Link href={locationHref(location.slug)} className="text-primary-deep hover:underline">{location.name}</Link></h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{location.summary}</p>
        </li>)}
      </ul>
      <Link href="/areas/411057" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Find your area or society<ArrowRight className="h-4 w-4" /></Link>
    </div>
  </section>;
}

