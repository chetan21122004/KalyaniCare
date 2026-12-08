import Link from "next/link";
import Image from "next/image";
import Navbar from "@/app/components/site/Navbar";
import Footer from "@/app/components/site/Footer";
import { CARE_GUIDES, careHref } from "@/lib/seo/care";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata("Nanny Care Arrangements in Pune 411057", "Compare infant, toddler, after-school, part-day and daytime nanny arrangements. Prepare your care request and understand what to agree before a trial.", "/nanny-care");
export default function CareIndex() {
  return <><Navbar /><main className="mx-auto w-full max-w-6xl px-4 pt-28 pb-8">
    <nav aria-label="Breadcrumb" className="mb-7 text-sm"><Link href="/" className="underline">Home</Link> / <span aria-current="page">Nanny care</span></nav>
    <h1 className="text-3xl font-bold text-primary-deep md:text-4xl">Care for your child&apos;s routine</h1>
    <p className="mt-4 max-w-3xl leading-7">Prepare a child-care arrangement for your home in 411057. Explore responsibilities, timing and the questions to discuss with KalyaniCare before a caregiver introduction.</p>
    <Image src="/assets/baby_imgs/3.jpg" width={1200} height={300} alt="A baby at home" className="mt-7 h-56 w-full object-cover object-center" />
    <ul className="grid gap-x-8 sm:grid-cols-2">{CARE_GUIDES.map((guide) => <li key={guide.slug} className="border-b py-7"><h2 className="text-2xl font-bold text-primary-deep"><Link href={careHref(guide.slug)} className="underline-offset-4 hover:underline">{guide.title}</Link></h2><p className="mt-3 leading-7 text-muted-foreground">{guide.description}</p><Link href={careHref(guide.slug)} className="mt-3 inline-block text-primary underline">View care details</Link></li>)}</ul>
    <p className="py-8"><Link href="/areas/411057" className="text-primary underline">Check coverage for your home</Link> or <Link href="/services/babysitting" className="text-primary underline">explore our babysitter and nanny service</Link>.</p>
  </main><Footer /></>;
}
