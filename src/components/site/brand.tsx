import Link from "next/link";
import Image from "next/image";
import { homePaths, type SiteLocale } from "@/lib/locales";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
export function Brand({
  className,
  locale,
}: {
  className?: string;
  locale: SiteLocale;
}) {
  return (
    <Link
      href={homePaths[locale]}
      aria-label={locale === "en" ? "PhaseTide home" : "PhaseTide 相位潮汐首页"}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <Image
        src="/phasetide-mark.png"
        width={76}
        height={26}
        alt=""
        className="h-auto w-[44px] min-[380px]:w-[68px] sm:w-[76px]"
      />
      <span className="flex flex-col">
        <span className="text-[22px] leading-6 font-semibold tracking-[-0.8px] text-brand-ink">
          {site.name}
        </span>
        <span
          lang="zh-CN"
          className="mt-0.5 text-[10px] tracking-[0.28em] text-muted-foreground"
        >
          {site.chineseName}
        </span>
      </span>
    </Link>
  );
}
