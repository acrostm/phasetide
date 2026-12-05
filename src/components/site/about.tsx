import Image from "next/image";
import type { SiteLocale } from "@/lib/locales";
import { site } from "@/lib/site";
import { siteEn } from "@/lib/site-en";

export function About({ locale }: { locale: SiteLocale }) {
  const english = locale === "en";
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-b border-border bg-secondary/40"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[1fr_1.3fr] md:px-10 lg:px-16">
        <div>
          <Image
            src="/phasetide-mark.png"
            alt=""
            width={108}
            height={36}
            className="mb-5"
          />
          <h2
            id="about-title"
            className="text-3xl font-semibold tracking-tight"
          >
            {english
              ? siteEn.about.title
              : `关于 ${site.name} ${site.chineseName}`}
          </h2>
        </div>
        <div className="flex flex-col gap-5 text-base leading-8 text-muted-foreground">
          {english ? (
            siteEn.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))
          ) : (
            <>
              <p>
                {site.name} {site.chineseName}是{site.company}
                的品牌。我们在深圳，为企业提供定制软件开发、FDE 嵌入式工程和 AI
                训练与部署服务。
              </p>
              <p>
                我们开发 Web 应用和企业内部系统，协助对接已有系统。FDE（Forward
                Deployed
                Engineering）服务由工程师与客户团队共同梳理业务、验证原型并交付。AI
                项目可从数据准备和模型微调开始，再推进到私有化部署与推理优化。
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
