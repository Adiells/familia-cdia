import type { MetadataRoute } from "next";
import { SITE_URL, getBasePath } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const basePath = getBasePath();

  return {
    rules: [
      {
        userAgent: "*",
        allow: basePath ? `${basePath}/` : "/",
        disallow: [`${basePath}/admin`, `${basePath}/api/`],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).host,
  };
}
