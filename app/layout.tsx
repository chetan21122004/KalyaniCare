import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@/app/components/GoogleAnalytics";
import { getAbsoluteSiteUrl } from "@/lib/services";
import { Toaster } from "sonner";
import BottomNav from "@/app/components/site/BottomNav";
import EnquiryPopup from "@/app/components/site/EnquiryPopup";

const siteUrl = getAbsoluteSiteUrl("/");

function safeMetadataBaseUrl(url: string): URL {
  try {
    return new URL(url);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: safeMetadataBaseUrl(siteUrl),
  title: {
    default: "Nanny Service in Hinjewadi, Pune | KalyaniCare",
    template: `%s | KalyaniCare`,
  },
  description:
    "Looking for a nanny at home in Hinjewadi, Pune? KalyaniCare helps families arrange recurring infant and toddler care, with caregiver matching and ongoing placement support.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KalyaniCare Nanny Services",
    title: "Nanny Service in Hinjewadi, Pune | KalyaniCare",
    description:
      "Home-based nanny placements for infants and toddlers in Hinjewadi and nearby Pune areas within PIN 411057.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nanny Service in Hinjewadi, Pune | KalyaniCare",
    description:
      "Home-based nanny placements for infants and toddlers in Hinjewadi and nearby Pune areas within PIN 411057.",
  },
  icons: {
    icon: [
      { url: "/assets/logo_only.png", type: "image/png" },
    ],
    apple: [{ url: "/assets/logo_only.png" }],
    shortcut: "/assets/logo_only.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col pb-[calc(env(safe-area-inset-bottom)+4.5rem)] md:pb-0">
        <GoogleAnalytics />
        {children}
        <BottomNav />
        <EnquiryPopup />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
