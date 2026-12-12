import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  SITE_CANONICAL_URL,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_REPOSITORY_URL,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Comunidade CDIA — CI/UFPB", url: SITE_REPOSITORY_URL }],
  creator: "Família CDIA (CI/UFPB)",
  publisher: "Família CDIA (CI/UFPB)",
  category: "education",
  alternates: {
    canonical: SITE_CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CANONICAL_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SITE_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Família CDIA — Árvore de Apadrinhamento do curso de Ciência de Dados e Inteligência Artificial (CI/UFPB)",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE_URL],
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CANONICAL_URL}#website`,
      url: SITE_CANONICAL_URL,
      name: SITE_NAME,
      alternateName: ["Familia CDIA", "Árvore de Apadrinhamento CDIA UFPB"],
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_CANONICAL_URL}#webapp`,
      name: SITE_TITLE,
      url: SITE_CANONICAL_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      image: SITE_OG_IMAGE_URL,
      isPartOf: { "@id": `${SITE_CANONICAL_URL}#website` },
      about: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Federal da Paraíba (UFPB) — Centro de Informática (CI) — Ciência de Dados e Inteligência Artificial (CDIA)",
        url: "https://www.ci.ufpb.br/",
      },
    },
  ],
};

const structuredDataJson = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c"
);

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

/**
 * Runs before hydration to avoid a theme flash.
 * Light is the default; users can opt into dark via the ThemeToggle.
 */
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('cdia-theme-v2');
    var theme = stored === 'dark' ? 'dark' : 'light';
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  } catch (e) {
    document.documentElement.classList.add('light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`light ${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
