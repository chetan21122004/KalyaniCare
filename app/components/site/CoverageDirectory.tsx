"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, MapPin } from "lucide-react";

type Entry = { name: string; href: string; summary: string; parentName: string };
export default function CoverageDirectory({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const normalise = (value: string) => value.toLowerCase().replace(/hinjawadi/g, "hinjewadi").trim();
  const visible = entries.filter((entry) => normalise(`${entry.name} ${entry.parentName}`).includes(normalise(query)));
  return <>
    <label className="relative block max-w-lg"><span className="mb-2 block text-sm font-semibold">Find your locality or township</span><Search className="absolute bottom-3 left-3 h-5 w-5 text-muted-foreground" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. Wakad, Maan, Blue Ridge" className="w-full rounded-md border border-border py-3 pr-3 pl-11 text-base" /></label>
    <p className="mt-4 text-sm text-muted-foreground" role="status">{visible.length} matching areas</p>
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((entry) => <li key={entry.href} className="rounded-lg border border-border p-5">
      <MapPin className="h-5 w-5 text-primary" /><h3 className="mt-3 text-xl font-bold"><Link href={entry.href} className="text-primary-deep underline-offset-4 hover:underline">{entry.name}</Link></h3>
      <p className="mt-1 text-sm text-muted-foreground">{entry.parentName || "Pune"} · 411057</p><p className="mt-3 text-sm leading-6">{entry.summary}</p>
      <Link href={entry.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Care in {entry.name}<ArrowRight className="h-4 w-4 shrink-0" /></Link>
    </li>)}</ul>
    {visible.length === 0 && <p className="my-6">Society not listed? <a href="#local-enquiry" className="text-primary underline">Check your 411057 home address with us.</a></p>}
  </>;
}
