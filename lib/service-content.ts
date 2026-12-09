export type ServiceFaq = { question: string; answer: string };

export type ServiceContent = {
  heading: string;
  intro: string;
  blocks: { title: string; paragraphs: string[] }[];
  faqs: ServiceFaq[];
};

export const SERVICE_CONTENT: Record<"branding" | "web-development" | "e-commerce", ServiceContent> = {
  branding: {
    heading: "Brand identity design for businesses ready to grow",
    intro:
      "A brand is more than a logo. It is the promise your business makes and the way that promise looks, sounds and feels everywhere a customer meets you. Graphic Wolves designs brand identities for startups, scale-ups and established companies that have outgrown the look they started with.",
    blocks: [
      {
        title: "What our branding service includes",
        paragraphs: [
          "Every project starts with brand strategy: who you serve, what makes you different and how you want to be remembered. From there we design the visual identity, including logo and wordmark, color palette, typography, graphic elements, photography direction and the rules that hold them together. We finish with brand guidelines your team, printers and future agencies can follow without guessing.",
          "If you need more than the core identity, we also design the pieces that put it to work: pitch decks, packaging, social templates, sales sheets and the website itself.",
        ],
      },
      {
        title: "Who we work with",
        paragraphs: [
          "Our branding clients include SaaS platforms like Appcues, industrial suppliers like AlphaChain Metals, creator marketplaces like Twirl and consumer brands selling on Shopify. Most come to us at a turning point: launching a new product, raising money, entering a new market or realizing their brand no longer matches the quality of what they sell.",
        ],
      },
      {
        title: "How a branding project runs",
        paragraphs: [
          "1. Discovery: we learn the business, audience and competitors, and audit your current brand.\n2. Strategy: positioning, messaging and the personality the identity has to express.\n3. Identity design: logo, color, type and graphic system, refined with your feedback.\n4. Application: we test the identity on real materials, from website to packaging.\n5. Guidelines and handover: final files in every format plus a guide to using them.",
          "You see work at every stage and approve each step before we move on, so there are no surprises at the end.",
        ],
      },
      {
        title: "Why brands choose Graphic Wolves",
        paragraphs: [
          "We are one team for brand, web and e-commerce. That means the identity we design is built to work on screens from day one, and the same people who designed it can carry it into your website or Shopify store. Over 50 brands have trusted our team of 20 with that work.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does brand identity design cost?",
        answer:
          "It depends on scope. A logo refresh costs far less than a full strategy, identity and guidelines project. We send a fixed proposal with deliverables and price after a short discovery call, so you know the cost before work starts.",
      },
      {
        question: "How long does a branding project take?",
        answer:
          "Timelines depend on how many deliverables you need and how quickly feedback comes back. Your proposal includes a schedule with milestones for strategy, design and guidelines.",
      },
      {
        question: "What files do I get at the end?",
        answer:
          "You receive your logo and brand assets in vector and web formats (AI, SVG, PDF, PNG), color codes for print and screen, font details and a brand guidelines document.",
      },
      {
        question: "Can you rebrand without losing our existing recognition?",
        answer:
          "Yes. Many projects are evolutions rather than restarts. We identify which parts of your current brand people recognize and keep or refine them while fixing what holds the brand back.",
      },
    ],
  },

  "web-development": {
    heading: "Custom website design and development that keeps up with you",
    intro:
      "Your website should explain what you do in seconds, load fast on any device and be easy for your team to update. Graphic Wolves designs and builds custom marketing websites in Webflow, Framer, WordPress and Next.js for companies that need more than a template.",
    blocks: [
      {
        title: "What our web development service includes",
        paragraphs: [
          "We cover the whole build: site strategy and structure, copy guidance, UX and UI design, development, CMS setup, integrations and launch. Every site ships with clean semantic code, on-page SEO basics, analytics and responsive layouts tested on real devices.",
          "We connect the tools your team already uses, such as CRMs, booking tools, email platforms and forms, so leads land where they should without manual work.",
        ],
      },
      {
        title: "Choosing the right platform",
        paragraphs: [
          "Webflow suits marketing teams that want visual editing and fast publishing. Framer is great for smaller, animation-rich sites. WordPress fits content-heavy sites and teams that already know it. Next.js is the choice when you need custom functionality, high performance at scale or a headless setup. We recommend a platform based on your team and goals, not on what is easiest for us.",
        ],
      },
      {
        title: "How a website project runs",
        paragraphs: [
          "1. Discovery: goals, audiences, competitors and a review of your current site and analytics.\n2. Structure: sitemap, page outlines and content plan.\n3. Design: wireframes, then full UI design for desktop and mobile.\n4. Development: build, CMS setup and integrations.\n5. QA and launch: cross-browser testing, speed checks, redirects and go-live support.",
          "After launch we hand over a short training session so your team can edit pages, add CMS content and publish without calling a developer.",
        ],
      },
      {
        title: "Speed and SEO built in",
        paragraphs: [
          "Speed and search are part of the build, not an add-on. We compress and size images, keep scripts lean, set up titles, meta descriptions, structured data and sitemaps, and check Core Web Vitals before launch. If you are replacing an old site, we map every important old URL to its new page so you keep the rankings you have earned.",
        ],
      },
      {
        title: "Recent web projects",
        paragraphs: [
          "We have built an EdTech site in Webflow for TutorToday, a keynote speaker site for BW Speaks, an agency website in Next.js for Beyrmedia and the Twirl UGC platform website. Each one is designed around a single job: turning the right visitors into inquiries, trials or bookings.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a custom website cost?",
        answer:
          "Price depends on the number of page templates, CMS needs, integrations and animation. After a discovery call we send a fixed proposal so you know the full cost before we start.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "It depends on scope and how ready your content is. Your proposal includes a timeline with milestones for design, development and launch.",
      },
      {
        question: "Will I be able to update the website myself?",
        answer:
          "Yes. We set up a CMS for blogs, case studies, team members and other content that changes often, and we train your team before handing over.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We audit your current site first, keep what works, set up redirects to protect your search rankings and rebuild the rest.",
      },
    ],
  },

  "e-commerce": {
    heading: "Shopify design and development for stores that need to sell more",
    intro:
      "A great product deserves a store that explains it fast, builds trust and makes buying easy on mobile. Graphic Wolves designs and develops Shopify and Shopify Plus stores for brands launching their first collection and for established stores ready for a redesign.",
    blocks: [
      {
        title: "What our Shopify service includes",
        paragraphs: [
          "We handle store strategy, UX and UI design, custom theme development, app setup and integrations, product page templates, collections, navigation and launch. We build with custom sections, so your team can create new landing pages and promotions without a developer.",
          "We also set up the parts that drive repeat revenue: bundles, subscriptions, reviews, product quizzes and email flows.",
        ],
      },
      {
        title: "Built for conversion",
        paragraphs: [
          "Most stores lose sales on the product page. We design product pages that answer buyer questions before they are asked, with clear benefits, size and fit guidance, comparison tables, reviews close to the add-to-cart button and fast-loading media. Goal-based navigation and product finders help shoppers choose from large or technical catalogs.",
        ],
      },
      {
        title: "How a Shopify project runs",
        paragraphs: [
          "1. Discovery: your products, customers, competitors and current store data.\n2. Store structure: collections, navigation and the customer journey.\n3. Design: home, collection, product, cart and key landing pages for mobile and desktop.\n4. Development: custom theme, sections, apps and integrations.\n5. QA and launch: device testing, speed checks, redirects and launch support.",
          "We test the full purchase flow before launch, from first visit to checkout confirmation, on real devices.",
        ],
      },
      {
        title: "After launch",
        paragraphs: [
          "Launch is the start, not the finish. We can stay on to test new product page layouts, build landing pages for campaigns and seasonal drops, add apps as you grow and keep the store fast as your catalog expands. Your team also gets a walkthrough of the theme editor and custom sections, so everyday changes never wait on a developer.",
        ],
      },
      {
        title: "Shopify stores we have built",
        paragraphs: [
          "Our e-commerce work includes HeyBuddy QR pet tags, the Peak Motion activewear launch, the Dermalyft skincare store and ThermoLab wellness tech. Each store was designed around what its buyers need to see before they pay, from peace of mind to proof of results.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a custom Shopify store cost?",
        answer:
          "It depends on the number of templates, custom features, apps and integrations. We send a fixed proposal after a discovery call, so you know the full cost up front.",
      },
      {
        question: "Do you work with Shopify Plus?",
        answer:
          "Yes. We build on both Shopify and Shopify Plus, including checkout customizations and the integrations larger stores need.",
      },
      {
        question: "Can you migrate my store to Shopify?",
        answer:
          "Yes. We move products, customers and order history where possible, and set up redirects so you keep your search rankings.",
      },
      {
        question: "Should I use a theme or a custom design?",
        answer:
          "A premium theme can work for a new store on a tight budget. A custom design makes sense when your brand needs to stand out, your products need explaining or your catalog has outgrown a theme. We will recommend what fits your stage.",
      },
    ],
  },
};
