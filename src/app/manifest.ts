import type { MetadataRoute } from "next";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  getBasePath,
} from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = getBasePath();

  return {
    name: `${SITE_NAME} — Árvore de Apadrinhamento`,
    short_name: SITE_SHORT_NAME,
    description: SITE_DESCRIPTION,
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0284c7",
    lang: "pt-BR",
    categories: ["education", "social"],
    icons: [
      {
        src: `${basePath}/icon.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `${basePath}/apple-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: `${basePath}/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
