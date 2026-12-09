/** Category slugs that should never be indexed or listed in the sitemap. */
export const NOINDEX_CATEGORY_SLUGS = new Set(["uncategorized"]);

export type CategoryIntro = {
  heading: string;
  paragraphs: string[];
  service: { href: string; label: string };
  metaDescription: string;
};

export const CATEGORY_INTROS: Record<string, CategoryIntro> = {
  "branding-and-identity": {
    heading: "Branding and identity articles",
    paragraphs: [
      "A strong brand makes every other piece of marketing easier. These articles cover what goes into a brand identity: strategy, naming, logo design, color, typography and the guidelines that keep it all consistent.",
      "We write them for founders, marketing leads and small teams who are planning a new brand or a rebrand and want to know what to expect, what it costs and how to brief an agency. Each post draws on projects the Graphic Wolves team has delivered for SaaS, e-commerce and B2B brands. Start with the newest post below, or browse the full list to find the stage your brand is at right now.",
    ],
    service: { href: "/services/branding", label: "See our brand identity services" },
    metaDescription:
      "Branding and identity articles from Graphic Wolves: brand strategy, logo design, color, type and guidelines for founders planning a brand or rebrand.",
  },
  "e-commerce": {
    heading: "E-commerce and Shopify articles",
    paragraphs: [
      "Running an online store means constant decisions about themes, apps, product pages, checkout and speed. These articles explain how to make those decisions on Shopify and Shopify Plus, with practical examples from real stores.",
      "They are written for store owners and e-commerce managers who want more sales from the traffic they already have. You will find guides on store design, product photography, bundles, subscriptions and conversion, based on the Shopify builds our team has shipped for apparel, beauty, wellness and pet brands. New guides are added every week, so check back before your next store update or theme change.",
    ],
    service: { href: "/services/e-commerce", label: "See our Shopify design and development services" },
    metaDescription:
      "Shopify and e-commerce articles from Graphic Wolves: store design, product pages, apps, speed and conversion tips for store owners.",
  },
  "web-development": {
    heading: "Web design and development articles",
    paragraphs: [
      "Your website is often the first real conversation a buyer has with your business. These articles cover how modern marketing websites are planned, designed and built in Webflow, Framer, WordPress and Next.js.",
      "They are written for marketing teams and founders who need a site that is fast, easy to update and built to rank. Expect tutorials, tool comparisons, animation tips and honest advice on timelines and budgets, drawn from the websites the Graphic Wolves team designs and develops every month. If you are planning a redesign, start with the posts on platforms and timelines, then move on to the build guides.",
    ],
    service: { href: "/services/web-development", label: "See our web development services" },
    metaDescription:
      "Web design and development articles from Graphic Wolves: Webflow, Framer, WordPress and Next.js guides, animation tips and planning advice.",
  },
};
