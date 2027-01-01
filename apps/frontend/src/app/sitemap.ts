import type { MetadataRoute } from "next";
import { navigation, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...navigation.flatMap((item) => [item.href, ...(item.children ?? []).map((child) => child.href)])];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
