import { HomePage } from "@/components/site/home-page";
import { homepageMetadata } from "@/lib/home-seo";

export const metadata = homepageMetadata("en");

export default function EnglishHome() {
  return <HomePage locale="en" />;
}
