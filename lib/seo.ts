import type { Metadata } from "next";

export const SITE_URL = "https://graphicwolves.com";
export const UK_SITE_URL = "https://graphicwolves.co.uk";
export const SITE_NAME = "Graphic Wolves";
export const DEFAULT_OG_IMAGE = "/og/default.jpg";

export const CONTACT = {
  phone: "+1 (832) 452-3473",
  phoneHref: "tel:+18324523473",
  phoneE164: "+18324523473",
  email: "info@graphicwolves.com",
  country: "US",
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** hreflang alternates: graphicwolves.com (US) and graphicwolves.co.uk (UK) share paths. */
export function hreflangAlternates(path: string): Record<string, string> {
  return {
    "en-US": absoluteUrl(path),
    "en-GB": new URL(path, UK_SITE_URL).href,
    "x-default": absoluteUrl(path),
  };
}

type OgImage = { url: string; alt?: string; width?: number; height?: number };

type PageMetadataInput = {
  /** Full <title> text; used as-is (no template suffix). */
  title: string;
  description: string;
  path: string;
  image?: OgImage;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  keywords?: string[];
};

/**
 * One place for title, description, canonical, hreflang, Open Graph and
 * Twitter tags, so every page outputs the full set.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex,
  keywords,
}: PageMetadataInput): Metadata {
  const ogImage: OgImage = image ?? {
    url: DEFAULT_OG_IMAGE,
    width: 1200,
    height: 630,
    alt: "Graphic Wolves: branding, web design and Shopify agency",
  };

  return {
    title: { absolute: title },
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: path, languages: hreflangAlternates(path) },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
