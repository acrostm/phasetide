import type { MetadataRoute } from "next";
import { homepageUrls } from "@/lib/home-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(homepageUrls).map((url) => ({ url }));
}
