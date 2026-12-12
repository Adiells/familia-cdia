const DEFAULT_SITE_URL = "https://familiacdia.adiels.me";

function normalizeBasePath(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || trimmed === "/" || trimmed === ".") return "";
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

export function getBasePath(): string {
  return normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const basePath = getBasePath();
  return `${DEFAULT_SITE_URL}${basePath}`;
}

export const SITE_NAME = "Família CDIA";
export const SITE_SHORT_NAME = "Família CDIA";
export const SITE_TITLE = "Família CDIA — Árvore de Apadrinhamento (CI/UFPB)";
export const SITE_DESCRIPTION =
  "Genealogia acadêmica e árvore interativa de apadrinhamento do curso de Ciência de Dados e Inteligência Artificial (CDIA) do Centro de Informática da UFPB.";
export const SITE_URL = getSiteUrl();
export const SITE_CANONICAL_URL = `${SITE_URL}/`;
export const SITE_OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const SITE_REPOSITORY_URL = "https://github.com/adiells/familia-cdia";

export const SITE_KEYWORDS = [
  "Família CDIA",
  "Familia CDIA",
  "árvore de apadrinhamento",
  "apadrinhamento CDIA",
  "CDIA UFPB",
  "Ciência de Dados e Inteligência Artificial UFPB",
  "Centro de Informática UFPB",
  "CI UFPB",
  "genealogia acadêmica",
  "padrinhos e afilhados UFPB",
  "calouros CDIA",
  "linhagem acadêmica",
];
