import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Solutions } from "@/components/site/solutions";
import { Delivery } from "@/components/site/delivery";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { homeUrl, site } from "@/lib/site";

const brandName = `${site.name} ${site.chineseName}`;
const title = `${brandName}｜企业软件开发、FDE 与 AI 训练部署`;
const organizationId = `${homeUrl}#organization`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: site.description,
  alternates: { canonical: homeUrl },
  openGraph: {
    title,
    description: site.description,
    url: homeUrl,
    siteName: brandName,
    locale: "zh_CN",
    type: "website",
  },
  twitter: { card: "summary" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: brandName,
      alternateName: [site.name, site.chineseName],
      url: homeUrl,
      inLanguage: "zh-CN",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: site.chineseName,
      legalName: site.company,
      url: homeUrl,
      logo: new URL("/phasetide-mark.png", homeUrl).href,
      email: site.email,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "深圳市",
        addressRegion: "广东省",
        addressCountry: "CN",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Solutions />
        <Delivery />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
