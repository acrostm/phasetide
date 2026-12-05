import { homepageStructuredData } from "@/lib/home-seo";
import type { SiteLocale } from "@/lib/locales";
import { navigation } from "@/lib/site";
import { siteEn } from "@/lib/site-en";
import { About } from "./about";
import { Contact } from "./contact";
import { Delivery } from "./delivery";
import { Footer } from "./footer";
import { SiteHeader } from "./header";
import { Hero } from "./hero";
import { Solutions } from "./solutions";

export function HomePage({ locale }: { locale: SiteLocale }) {
  const english = locale === "en";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageStructuredData(locale)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <SiteHeader
        locale={locale}
        items={english ? siteEn.navigation : navigation}
        contactLabel={english ? siteEn.hero.contactAction : "聊聊你的项目"}
      />
      <main id="main">
        <Hero locale={locale} />
        <Solutions locale={locale} />
        <Delivery locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
