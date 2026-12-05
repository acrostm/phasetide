import { HomePage } from "@/components/site/home-page";
import { homepageMetadata } from "@/lib/home-seo";

export const metadata = homepageMetadata("zh-CN");

export default function ChineseHome() {
  return <HomePage locale="zh-CN" />;
}
