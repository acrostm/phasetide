"use client";
import { ActionLink } from "./action-link";
import { useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { homePaths, type SiteLocale } from "@/lib/locales";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
export function SiteHeader({
  locale,
  items,
  contactLabel,
}: {
  locale: SiteLocale;
  items: readonly { label: string; href: string }[];
  contactLabel: string;
}) {
  const english = locale === "en";
  const alternateLocale = english ? "zh-CN" : "en";
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:p-4"
      >
        {english ? "Skip to content" : "跳到主要内容"}
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 md:px-10 lg:px-16">
        <Brand locale={locale} />
        <nav
          aria-label={english ? "Main navigation" : "主导航"}
          className="hidden items-center gap-5 md:flex lg:gap-9"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <a
            className="inline-flex min-h-11 items-center px-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            href={homePaths[alternateLocale]}
            hrefLang={alternateLocale}
            lang={alternateLocale}
          >
            {english ? "简体中文" : "English"}
          </a>
          <ActionLink className="hidden lg:inline-flex" href="#contact">
            {contactLabel}
            <ArrowUpRight data-icon="inline-end" />
          </ActionLink>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={english ? "Open navigation menu" : "打开导航菜单"}
                  className="md:hidden"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent closeLabel={english ? "Close menu" : "关闭菜单"}>
              <SheetHeader>
                <SheetTitle>
                  {english ? "PhaseTide menu" : "PhaseTide 导航"}
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label={english ? "Mobile navigation" : "移动导航"}
                className="flex flex-col gap-2 px-6"
              >
                {items.map((item) => (
                  <a
                    className="py-4"
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <ActionLink href="#contact" onClick={() => setOpen(false)}>
                  {contactLabel}
                  <ArrowUpRight data-icon="inline-end" />
                </ActionLink>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
