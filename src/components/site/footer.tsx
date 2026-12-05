import Link from "next/link";
import { Brand } from "./brand";
import type { SiteLocale } from "@/lib/locales";
import { site } from "@/lib/site";
export function Footer({ locale }: { locale: SiteLocale }) {
  const english = locale === "en";
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-9 md:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Brand locale={locale} />
          <p className="text-sm text-muted-foreground" lang="zh-CN">
            {site.company}
          </p>
        </div>
        <div className="flex flex-wrap justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} PhaseTide.{" "}
            {english ? "All rights reserved." : "保留所有权利。"}
          </p>
          <div className="flex gap-6">
            <span>{english ? "Shenzhen, China" : "深圳，中国"}</span>
            <Link
              href={english ? "/en/privacy" : "/privacy"}
              className="hover:text-primary"
            >
              {english ? "Privacy notice" : "隐私说明"}
            </Link>
            <a href="#top" className="hover:text-primary">
              {english ? "Back to top ↑" : "回到顶部 ↑"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
