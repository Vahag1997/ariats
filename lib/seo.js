import { siteConfig } from "@/config/site";

export const getSiteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl;

export function createPageMetadata({ title, description, path = "/", noindex = false }) {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = `${siteUrl}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.companyName,
      type: "website",
      locale: "en_US",
    },
    robots: noindex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
  };
}
