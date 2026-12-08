import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LocalEnquiry from "./LocalEnquiry";

type ContentProps = {
  title: string;
  intro: string;
  location?: string;
  care?: string;
  breadcrumb: { label: string; href: string }[];
  sections: { heading: string; body: string }[];
  checklist: string[];
  faq: { question: string; answer: string }[];
  links: { label: string; href: string }[];
  source?: { url: string; label: string };
};

export default function SeoContentPage(props: ContentProps) {
  return <>
    <Navbar />
    <main className="pt-24">
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-4 text-sm">
        {props.breadcrumb.map((item) => <span key={item.href}><Link href={item.href} className="underline underline-offset-4">{item.label}</Link><span className="ml-2" aria-hidden>/</span></span>)}
        <span aria-current="page">{props.location || props.title}</span>
      </nav>
      <header className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-black py-12 text-white md:min-h-[390px]">
        <Image src="/assets/baby_imgs/3.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="mx-auto w-full max-w-6xl px-4">
          <p className="mb-3 text-sm font-semibold">KalyaniCare Nanny Services · Pune 411057</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl">{props.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/95">{props.intro}</p>
          <a href="#local-enquiry" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-primary-deep">Enquire about care<ArrowRight className="h-4 w-4" /></a>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <article className="min-w-0 space-y-9">
          {props.sections.map((section, index) => <section key={section.heading} aria-labelledby={`care-section-${index}`}>
            <h2 id={`care-section-${index}`} className="text-2xl font-bold text-primary-deep">{section.heading}</h2>
            <p className="mt-3 leading-7 text-foreground/80">{section.body}</p>
            {index === 0 && props.source && <p className="mt-3 text-sm text-muted-foreground">Address reference: <a href={props.source.url} rel="noopener noreferrer" target="_blank" className="underline underline-offset-4">{props.source.label}</a>. Location references do not imply an affiliation or caregiver availability.</p>}
          </section>)}
          <section aria-labelledby="enquiry-checklist">
            <h2 id="enquiry-checklist" className="text-2xl font-bold text-primary-deep">Before you enquire</h2>
            <ul className="mt-4 space-y-3">{props.checklist.map((item) => <li key={item} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
          </section>
          <section aria-labelledby="care-questions">
            <h2 id="care-questions" className="text-2xl font-bold text-primary-deep">Your questions</h2>
            <div className="mt-4 divide-y border-y border-border">{props.faq.map((item) => <details key={item.question} className="py-4" open><summary className="cursor-pointer font-semibold">{item.question}</summary><p className="mt-3 leading-7 text-muted-foreground">{item.answer}</p></details>)}</div>
          </section>
        </article>
        <aside className="min-w-0 lg:sticky lg:top-24"><LocalEnquiry location={props.location} care={props.care} /></aside>
      </div>
      <section className="border-t bg-muted/30" aria-labelledby="related-care">
        <div className="mx-auto max-w-6xl px-4 py-9">
          <h2 id="related-care" className="text-2xl font-bold text-primary-deep">Explore care and coverage</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{props.links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex items-center gap-2 text-primary underline underline-offset-4">{link.label}<ArrowRight className="h-4 w-4 shrink-0" /></Link></li>)}</ul>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
