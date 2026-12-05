import { siteConfig, siteLinks } from "@/lib/site-config";
import { Homepage } from "@/components/home/homepage";
import { FAQS } from "@/components/home/palines-data";
import type { Metadata } from "next";
import React from "react";

const socialDescription =
  "Palines is a personal agent that drafts replies in your voice, schedules your day, remembers what matters and handles follow-ups across WhatsApp, Telegram and your apps - and it asks before it acts.";
const socialTitle =
  "Palines — Your personal agent for WhatsApp, Telegram and email";

const metadata: Metadata = {
  alternates: {
    canonical: siteLinks.home,
  },
  description: socialDescription,
  openGraph: {
    description: socialDescription,
    title: socialTitle,
    url: siteLinks.home,
  },
  title: {
    absolute: socialTitle,
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.creator,
    description: socialDescription,
    images: [siteConfig.ogImage],
    title: socialTitle,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      description: socialDescription,
      name: siteConfig.name,
      url: siteLinks.home,
    },
    {
      "@type": "SoftwareApplication",
      applicationCategory: "BusinessApplication",
      codeRepository: siteLinks.github,
      description: socialDescription,
      image: `${siteConfig.url}${siteConfig.ogImage}`,
      name: siteConfig.name,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      operatingSystem: "Web",
      screenshot: `${siteConfig.url}${siteConfig.appScreenshot}`,
      softwareHelp: siteLinks.docs,
      url: siteLinks.home,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
        name: item.question,
      })),
    },
  ],
};

const HomePage = (): React.JSX.Element => (
  <>
    <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    <React.ViewTransition
      name="section-page"
      default="none"
      share="section-fade"
    >
      <Homepage />
    </React.ViewTransition>
  </>
);

export { metadata };
export default HomePage;
