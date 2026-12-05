import type { Metadata } from "next";
import { homePaths, type SiteLocale } from "./locales";
import { homeUrl, site } from "./site";
import { siteEn } from "./site-en";

const brandName = `${site.name} ${site.chineseName}`;
const organizationId = `${homeUrl}#organization`;
const websiteId = `${homeUrl}#website`;
const englishHome = new URL(homePaths.en, homeUrl).href;
export const homepageUrls = { "zh-CN": homeUrl, en: englishHome } as const;

const homeTitles = {
  "zh-CN": `${brandName}｜企业软件开发、FDE 与 AI 训练部署`,
  en: siteEn.title,
};
const descriptions = { "zh-CN": site.description, en: siteEn.description };

export function homepageMetadata(locale: SiteLocale): Metadata {
  const title = homeTitles[locale];
  const description = descriptions[locale];
  const url = homepageUrls[locale];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { ...homepageUrls, "x-default": homeUrl },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: brandName,
      locale: locale === "en" ? "en_US" : "zh_CN",
      type: "website",
    },
    twitter: { card: "summary" },
  };
}

export function homepageStructuredData(locale: SiteLocale) {
  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.chineseName,
    legalName: site.company,
    url: homeUrl,
    logo: new URL("/phasetide-mark.png", homeUrl).href,
    email: site.email,
    description: descriptions[locale],
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "en" ? "Shenzhen" : "深圳市",
      addressRegion: locale === "en" ? "Guangdong" : "广东省",
      addressCountry: "CN",
    },
  };
  const localizedPage = {
    "@type": "WebPage",
    "@id": `${homepageUrls[locale]}#webpage`,
    name: homeTitles[locale],
    url: homepageUrls[locale],
    inLanguage: locale,
    description: descriptions[locale],
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
  };
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    name: brandName,
    alternateName: [site.name, site.chineseName],
    url: homeUrl,
    inLanguage: ["zh-CN", "en"],
    publisher: { "@id": organizationId },
  };
  return {
    "@context": "https://schema.org",
    "@graph":
      locale === "zh-CN"
        ? [website, organization, localizedPage]
        : [organization, localizedPage],
  };
}
