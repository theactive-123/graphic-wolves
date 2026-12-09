import type { CaseStudySection } from "./data";

/**
 * SEO fields and long-form copy layered onto each case study in data.ts.
 * - sectionsBeforeResult are inserted just before "The Result".
 * - resultParagraphs are appended to "The Result".
 * Results deliberately avoid invented metrics: add real numbers here once
 * the client confirms them.
 */
export type CaseStudyExtension = {
  seoTitle: string;
  seoDescription: string;
  sectionsBeforeResult: CaseStudySection[];
  resultParagraphs?: string[];
};

export const caseStudyExtensions: Record<string, CaseStudyExtension> = {
  "appcues-product-adoption": {
    seoTitle: "Appcues Case Study: SaaS Brand & Website | Graphic Wolves",
    seoDescription:
      "How Graphic Wolves rebuilt the Appcues brand and website so a complex product adoption platform reads clearly and turns visitors into demo requests.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy and messaging framework built around activation and time-to-value\n• Refreshed logo, wordmark and symbol for digital use\n• Visual identity system: color, type, shapes and graphic rules\n• Website UI design with modular page templates\n• Product screenshot and illustration style\n• Front-end development and handover to the marketing team",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "We ran the project in four stages. Discovery covered the product, its audiences, a full audit of the existing site and messaging, and a look at how competing adoption tools explain themselves. Strategy turned those findings into a positioning statement, message hierarchy and page-by-page content plan. Design moved from identity exploration to a full UI kit, reviewed with the Appcues team at each step. Development built the templates as reusable blocks, so new landing pages can be assembled without new design work.",
          "Throughout the project, product, growth and customer success teams all had a say. That mattered because each group sells Appcues differently, and the new story needed to work for all of them.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "SaaS buyers skim. The new site leads every page with the outcome, then shows the product doing it, then gives proof. Real product UI replaces abstract illustrations, so visitors understand what they are buying before they book a demo. The identity is bold enough to stand out in a crowded category and structured enough to feel credible to enterprise teams.",
        ],
      },
    ],
    resultParagraphs: [
      "Because the templates are modular, the Appcues team can now ship campaign and feature pages in-house while keeping every page on brand.",
    ],
  },

  "alphachain-metals": {
    seoTitle: "AlphaChain Metals Case Study | Graphic Wolves",
    seoDescription:
      "Industrial brand identity for AlphaChain Metals, an aluminum alloy supplier: strategy, logo, color system and guidelines built for B2B buyers.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy built on three pillars: Trust, Focus and Transparency\n• Logo mark and engineered wordmark\n• Charcoal, graphite and steel color palette with angled accents\n• Typography and layout system for print and digital\n• Brand guidelines for internal teams and suppliers\n• Templates for spec sheets, social posts and recruitment ads",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "AlphaChain supplies 5xxx, 6xxx and 7xxx series aluminum alloys to procurement teams who buy on precision and reliability. We started by mapping how those buyers find and vet a supplier: what they read first, what makes them hesitate, and which competitors they compare against. Most of the category looked interchangeable, with stock photography and dense spec tables.",
          "From there we built the strategy and developed the identity with the AlphaChain team. The system was checked on real materials, from invoices and trucks to digital ads, before we wrote the guidelines.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "Industrial buyers need to trust a supplier before they request a quote. The identity borrows its shapes from extruded aluminum profiles, so the brand looks like it belongs to the product it sells. The restrained palette and strict grid signal precision, and showing real people and process answers the question most metal suppliers ignore: who will I actually be working with?",
        ],
      },
    ],
    resultParagraphs: [
      "The guidelines also give AlphaChain one consistent look for hiring, which matters as much as sales for a business that is scaling its team.",
    ],
  },

  "twirl-ugc": {
    seoTitle: "Twirl UGC Case Study: Brand & Website | Graphic Wolves",
    seoDescription:
      "Brand identity and website for Twirl, a UGC platform linking 8,000+ creators with 1,000+ brands, designed to explain the process in seconds.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy around authenticity, performance and ease\n• Logo design and visual identity\n• Color palette led by fresh greens, with rounded typography\n• Brand guidelines\n• Website design for brands, agencies and creators\n• Website development with a CMS for creators, case studies and blog posts",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Twirl serves two audiences at once: marketers who need content and creators who make it. Our research looked at both sides, from how marketers brief and approve user-generated content to what makes creators trust a platform with their work. We found that the old site explained the marketplace but not the outcome.",
          "We wrote a single story for the homepage, then built separate paths for brands, agencies and creators so each visitor sees the next step that fits them. The site was then developed on a scalable CMS for creators, case studies and blog posts, so the Twirl team can publish without developer help.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "UGC sells on proof, so the website puts real creator content in front of visitors early instead of describing it. The identity's soft cards and orbit lines represent the connection between brands and creators, and the same system works across the website, pitch decks and social. With 8,000+ vetted creators and 1,000+ brands on the platform, the brand now looks as established as the business really is.",
        ],
      },
    ],
  },

  tutortoday: {
    seoTitle: "TutorToday Case Study: EdTech Webflow Site | Graphic Wolves",
    seoDescription:
      "An EdTech Webflow website for TutorToday that explains its full GCSE support system and turns parent visits into 7-day free trial sign-ups.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand and messaging strategy for parents of GCSE students\n• Website UX and UI design\n• Webflow development with CMS collections for subjects, tutors and FAQs\n• Pricing, tutor profile and Toby AI feature pages\n• Free trial sign-up flow\n• On-page SEO structure for tutoring searches",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Parents are the buyers, but students are the users, so we designed for both. We reviewed how parents compare tutoring options, which questions come up before they commit, and what makes them drop off. Those questions became the structure of the site: what TutorToday is, how it works, who teaches, what it costs and what happens in the free trial.",
          "We then built the site in Webflow so the TutorToday team can add subjects, tutors and FAQs from the CMS without touching the design.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "The site leads with one clear idea, “Not just a tutor. A full GCSE support system.”, and every section backs it up. Live micro-classes, 24/7 AI help, coaching and progress tracking are explained in plain language, and the 7-day free trial removes the biggest risk for parents. Clean semantic structure and fast mobile pages give it a solid base for tutoring searches.",
        ],
      },
    ],
  },

  "bw-speaks": {
    seoTitle: "BW Speaks Case Study: Speaker Website | Graphic Wolves",
    seoDescription:
      "A Webflow keynote speaker website for Brian Williams that shows his stage presence and gives event planners a fast path to book him.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Website strategy and messaging around Confidence, Kindness and Action\n• UX and UI design for a personal brand site\n• Webflow development\n• CMS for keynotes, videos and testimonials\n• Booking inquiry flow with calls to action at key points\n• On-page SEO for speaker searches",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Event planners book speakers on energy and fit, not on a list of credentials. We studied how planners shortlist speakers and what they need to see before they send an inquiry: video of the speaker on stage, clear keynote topics, social proof from past events and an easy way to check availability.",
          "We then designed the site around those needs, with video and testimonials doing most of the selling. Each keynote has its own page in the CMS, so Brian can add new talks as his speaking grows.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "The site sells transformation rather than biography. Every keynote page explains what changes for the audience, shows Brian delivering it and ends with a booking call to action. Planners can go from first visit to inquiry without hunting for contact details.",
        ],
      },
    ],
  },

  heybuddy: {
    seoTitle: "HeyBuddy Case Study: Shopify Pet Tag Store | Graphic Wolves",
    seoDescription:
      "Shopify design and development for HeyBuddy QR pet tags: a store that explains subscription-free pet safety fast and makes choosing a tag simple.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy and visual identity refresh\n• E-commerce design for home, collection and product pages\n• Shopify development with custom sections\n• Product comparison blocks for tag styles, sizes and features\n• Bundle offers and review integrations\n• Mobile-first, SEO-ready theme setup",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Our research focused on worried pet owners, the people HeyBuddy sells to. We looked at what they search for, what puts them off smart tags, and which proof makes them buy. Four priorities came out of it: lead with peace of mind, remove doubts about apps and subscriptions, use real reunion stories, and make the range easy to compare.",
          "Each priority became a design decision. Home and product pages open with safety. A comparison block shows every tag side by side. Reviews and reunion stories sit next to the add-to-cart button instead of at the bottom of the page.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "A QR pet tag is a new idea for many buyers, so the store explains it in one sentence and one image before asking for a sale. No app, no subscription and privacy-first details are stated plainly, which answers the most common objections. Custom sections mean the HeyBuddy team can launch new tag styles without a developer.",
        ],
      },
    ],
  },

  "peak-motion": {
    seoTitle: "Peak Motion Case Study | Graphic Wolves",
    seoDescription:
      "Brand positioning and a Shopify store for Peak Motion, a new premium activewear label, designed to look established from its first drop.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy and positioning\n• Launch strategy with a pre-launch waitlist\n• E-commerce UX and UI design\n• Shopify development with custom collection pages\n• Fit, fabric and size guidance on product pages\n• Mobile-first, SEO-ready store setup",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Peak Motion came to us before launch, which meant the brand and the store had to be built together. We started with positioning: how serious athletes choose a new performance brand, and what makes them trust one they have never worn. The answer shaped everything else. Real training is private and disciplined, so the brand is quiet and premium rather than loud.",
          "Design followed the same idea, with dark layouts, condensed type and training photography. We built the Shopify store with a waitlist so Peak Motion could collect demand before the first collection went live.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "New activewear brands lose buyers on fit and quality doubts. Product pages answer both with fabric details, fit notes and size guidance right next to the price. The restrained visual system makes a new label look established, and the waitlist let Peak Motion build demand before the first collection went live.",
        ],
      },
    ],
  },

  dermalyft: {
    seoTitle: "Dermalyft Case Study: Shopify Skincare Store | Graphic Wolves",
    seoDescription:
      "A luxury Shopify skincare store for Dermalyft with routine-based shopping, ingredient-led product pages and bundles that raise order value.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy built on science, nature and confidence\n• E-commerce UX, UI and conversion design\n• Shopify development with routine-based collections\n• Ingredient-led product page templates\n• Bundles and review integration\n• Email flows and social setup for launch",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Dermalyft had a wide product range that felt disconnected. We studied how skincare shoppers research a product and decide who to trust, and found that people buy routines more than single products. So we reorganized the catalog around routines and skin goals, then designed product pages that explain ingredients and expected results responsibly.",
          "Development covered the Shopify theme, bundles, reviews and automated email flows, so the store and the follow-up communication launched as one system.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "Beauty is a trust category. Ingredient callouts and reviews sit high on every product page, and routine bundles guide shoppers to buy complete regimens instead of one item. Calm, neutral design makes a diverse range feel like one premium brand on every device.",
        ],
      },
    ],
  },

  thermolab: {
    seoTitle: "ThermoLab Case Study | Graphic Wolves",
    seoDescription:
      "Brand and Shopify store for ThermoLab wellness tech: a product quiz, bundles and rich product pages that make high-ticket buying feel confident.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand strategy, logo design and brand guidelines\n• E-commerce UX and UI, including product page design\n• Shopify development with custom sections\n• Interactive product-finder quiz\n• Bundle builder and rich product page templates\n• Core Web Vitals and mobile speed optimization",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "ThermoLab sells saunas, sauna blankets and light panels: high-ticket products that buyers cannot try first. We studied how people compare them, what they need to see before paying, and where the old store created doubt. The research gave us three rules: help people choose, make trust visible early, and lead with outcomes like recovery, sleep, skin and relaxation.",
          "We designed goal-based navigation and a product-finder quiz around those rules, then built them on Shopify with custom sections and product page templates the team can reuse for new products.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "Spec sheets do not sell wellness products; outcomes do. The store asks shoppers what they want to improve and recommends the right product, with reviews placed right next to it. A sticky add-to-cart button and fast media keep the mobile experience smooth from first visit to checkout.",
        ],
      },
    ],
  },

  beyrmedia: {
    seoTitle: "Beyrmedia Case Study: Agency Website | Graphic Wolves",
    seoDescription:
      "A Next.js agency website for Beyrmedia that turns 14 services into four clear pillars and guides enterprise and SMB visitors to a project brief.",
    sectionsBeforeResult: [
      {
        title: "What we delivered",
        paragraphs: [
          "• Brand and messaging strategy\n• Information architecture: 14 services grouped into four pillars\n• Website UX and UI design\n• Next.js development\n• Particle hero, stat cards and a full-page mega menu\n• Service landing pages, FAQs and a guided “Start your brief” form",
        ],
      },
      {
        title: "How we worked",
        paragraphs: [
          "Beyrmedia runs 14 services across four companies under Beyrmedia & Co., with teams in the US and Australia. The old site listed everything at the same level, so buyers could not see the size of the business or find the right service. We mapped every service, grouped them into Media, Data, Creative and Strategy, and wrote one line to hold them together: “Defining how brands are built, measured and grown.”",
          "Design and development then turned that structure into navigation, landing pages and a brief form that asks the right questions up front.",
        ],
      },
      {
        title: "Why it works",
        paragraphs: [
          "Large agencies lose buyers when the offer feels scattered. Four pillars make 14 services easy to scan, the mega menu gets visitors to the right page in one click, and the guided brief form turns interest into a qualified inquiry instead of a vague contact message.",
        ],
      },
    ],
  },
};
