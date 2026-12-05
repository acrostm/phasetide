import type { Metadata } from "next";
import { site } from "@/lib/site";
import "../globals.css";

const brandName = `${site.name} ${site.chineseName}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: brandName,
    template: `%s | ${brandName}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="antialiased">
      <body id="top">{children}</body>
    </html>
  );
}
