/**
 * Featured-image presets for the scheduled blog topics (numbers match the
 * topic list in the scheduled task). Prices are typical US market ranges,
 * labeled as such on the image, never Graphic Wolves quotes.
 */
const SHOP = 'E-commerce';
const BRAND = 'Branding & Identity';
const WEB = 'Web Development';

export const TOPICS = {
  1: {
    theme: 'ink', eyebrow: SHOP, headline: 'What a custom Shopify site really costs', accent: 'really costs',
    scene: 'pricing',
    data: {
      note: 'Typical US ranges',
      tiers: [
        { name: 'Theme setup', price: '$3k–10k', sub: 'Customized theme', items: ['Brand styling', 'Core pages', 'Apps setup'] },
        { name: 'Custom design', price: '$10k–40k', sub: 'Designed from scratch', items: ['Custom UX', 'Unique sections', 'Speed work'] },
        { name: 'Shopify Plus', price: '$40k+', sub: 'Complex builds', items: ['Integrations', 'Custom checkout', 'Migrations'] },
      ],
    },
  },
  2: {
    theme: 'lilac', eyebrow: BRAND, headline: 'Brand identity cost at every price', accent: 'every price',
    scene: 'pricing',
    data: {
      note: 'Typical US ranges',
      tiers: [
        { name: 'Logo only', price: '$500–5k', sub: 'Mark + files', items: ['Logo concepts', 'Color files', 'Basic usage'] },
        { name: 'Brand identity', price: '$5k–25k', sub: 'Full visual system', items: ['Logo suite', 'Type + color', 'Guidelines'] },
        { name: 'Brand system', price: '$25k+', sub: 'Strategy-led', items: ['Positioning', 'Naming help', 'Full rollout'] },
      ],
    },
  },
  3: {
    theme: 'cream', eyebrow: SHOP, headline: 'Shopify for apparel brands', accent: 'apparel brands', size: 96,
    scene: 'storefront', data: { product: 'Heavyweight Tee', price: '$48', chips: ['S', 'M', 'L', 'XL'], tone: ['#b48ffe', '#9863ff'] },
  },
  4: {
    theme: 'ink', eyebrow: WEB, headline: 'Shopify vs Webflow vs WordPress', accent: 'vs Webflow vs',
    scene: 'comparison',
    data: {
      rows: ['Selling online', 'Design freedom', 'Content & blog', 'Easy editing'],
      items: [
        { name: 'Shopify', mono: 'S', color: '#2f9e5a', scores: [5, 3, 3, 4] },
        { name: 'Webflow', mono: 'W', color: '#3264f4', scores: [2, 5, 4, 4] },
        { name: 'WordPress', mono: 'W', color: '#111', scores: [3, 4, 5, 3] },
      ],
    },
  },
  5: {
    theme: 'mint', eyebrow: BRAND, headline: 'The rebrand checklist: 25 things to update', accent: '25 things',
    scene: 'checklist',
    data: { count: '25', title: 'Rebrand rollout', items: ['New logo files', 'Website + favicon', 'Social profiles', 'Email signatures', 'Packaging', 'Google Business Profile'] },
  },
  6: {
    theme: 'lilac', eyebrow: SHOP, headline: 'Shopify for supplement brands', accent: 'supplement brands', size: 92,
    scene: 'storefront', data: { product: 'Daily Greens', price: '$39 / mo', chips: ['30 day', '60 day', 'Bundle'], tone: ['#81f6ae', '#2f9e5a'], obj: 'bottle' },
  },
  7: {
    theme: 'cobalt', eyebrow: WEB, headline: 'Webflow vs Framer for marketing sites', accent: 'vs Framer',
    scene: 'comparison',
    data: {
      rows: ['CMS depth', 'Animation', 'Speed to launch', 'Team editing'],
      items: [
        { name: 'Webflow', mono: 'W', color: '#3264f4', scores: [5, 4, 3, 4] },
        { name: 'Framer', mono: 'F', color: '#111', scores: [3, 5, 5, 4] },
      ],
    },
  },
  8: { theme: 'ink', eyebrow: 'Design Inspiration', headline: '30 websites designers bookmark', accent: 'bookmark', scene: 'gallery', data: {} },
  9: { theme: 'ink', eyebrow: WEB, headline: 'GSAP scroll animations that earn their place', accent: 'earn their place', size: 80, scene: 'motion', data: {} },
  10: {
    theme: 'cream', eyebrow: WEB, headline: 'How long does a website redesign take?', accent: 'redesign take?',
    scene: 'timeline',
    data: { phases: [{ name: 'Discovery', start: 0, len: 2 }, { name: 'UX + design', start: 1.5, len: 4 }, { name: 'Build', start: 5, len: 4.5 }, { name: 'Content', start: 4, len: 5 }, { name: 'QA + launch', start: 9, len: 2.5 }] },
  },
  11: {
    theme: 'cream', eyebrow: BRAND, headline: 'Brand guidelines: what to include', accent: 'what to include',
    scene: 'brandboard', data: { mark: 'Bg', colors: ['#111111', '#9863ff', '#b48ffe', '#81f6ae', '#f4f2ee'] },
  },
  12: {
    theme: 'mint', eyebrow: SHOP, headline: 'Shopify theme or custom design?', accent: 'custom design?',
    scene: 'comparison',
    data: {
      rows: ['Upfront cost', 'Brand fit', 'Time to launch', 'Flexibility'],
      items: [
        { name: 'Theme', mono: 'T', color: '#2f9e5a', scores: [5, 2, 5, 3] },
        { name: 'Hybrid', mono: 'H', color: '#9863ff', scores: [4, 4, 4, 4] },
        { name: 'Custom', mono: 'C', color: '#111', scores: [2, 5, 3, 5] },
      ],
    },
  },
  13: { theme: 'lilac', eyebrow: WEB, headline: 'Landing pages that make paid ads pay off', accent: 'pay off', size: 80, scene: 'funnel', data: {} },
  14: {
    theme: 'ink', eyebrow: BRAND, headline: 'The logo design process, brief to final files', accent: 'brief to final files', size: 78,
    scene: 'brandboard', data: { mark: 'Lo', colors: ['#f9f6f5', '#b48ffe', '#9863ff', '#81f6ae', '#3264f4'] },
  },
  15: {
    theme: 'mint', eyebrow: WEB, headline: 'How to write a website design brief', accent: 'design brief',
    scene: 'brief', data: { fields: ['Business goals', 'Audience', 'Must-have pages', 'Budget + timeline', 'Sites you like'] },
  },
  16: { theme: 'cream', eyebrow: SHOP, headline: 'Product photos that sell on Shopify', accent: 'sell', size: 92, scene: 'photo', data: {} },
  17: { theme: 'cobalt', eyebrow: WEB, headline: 'Website accessibility checklist', accent: 'checklist', size: 92, scene: 'a11y', data: {} },
  18: {
    theme: 'cream', eyebrow: BRAND, headline: 'Color psychology in branding', accent: 'psychology', size: 94,
    scene: 'palette',
    data: { swatches: [{ c: '#3264f4', word: 'Trust' }, { c: '#81f6ae', word: 'Fresh' }, { c: '#9863ff', word: 'Creative' }, { c: '#ff8f7a', word: 'Warm' }, { c: '#111111', word: 'Premium' }] },
  },
  19: {
    theme: 'lilac', eyebrow: BRAND, headline: 'Font pairing for brand websites', accent: 'Font pairing',
    scene: 'fonts',
    data: {
      pairs: [
        { head: 'Borscha', body: 'DM', sample: 'Bold & warm', label: 'Display serif + geometric sans' },
        { head: 'DM', body: 'Borscha', sample: 'Clean & calm', label: 'Sans headline + serif body' },
      ],
    },
  },
  20: {
    theme: 'cobalt', eyebrow: WEB, headline: 'What a Webflow website costs', accent: 'costs', size: 94,
    scene: 'pricing',
    data: {
      note: 'Typical US ranges',
      tiers: [
        { name: 'Template', price: '$2k–6k', sub: 'Customized template', items: ['Your branding', '5–8 pages', 'Basic CMS'] },
        { name: 'Custom site', price: '$8k–30k', sub: 'Designed for you', items: ['Custom design', 'CMS setup', 'Animations'] },
        { name: 'Large site', price: '$30k+', sub: 'Complex builds', items: ['Many templates', 'Integrations', 'Localization'] },
      ],
    },
  },
  21: { theme: 'ink', eyebrow: SHOP, headline: 'Shopify design mistakes that cost sales', accent: 'cost sales', scene: 'audit', data: { score: 'Fix these' } },
  22: {
    theme: 'mint', eyebrow: BRAND, headline: 'Startup branding on a budget', accent: 'on a budget', size: 94,
    scene: 'checklist', data: { count: '5', label: 'first steps', title: 'Do these first', items: ['Name + domain', 'Simple logo', 'Two colors, one font', 'One-page website', 'Social handles'] },
  },
  23: { theme: 'ink', eyebrow: WEB, headline: 'Website maintenance plans, explained', accent: 'explained', size: 86, scene: 'dashboard', data: {} },
  24: { theme: 'cream', eyebrow: WEB, headline: 'UX audit: 30 checks before a redesign', accent: '30 checks', scene: 'audit', data: { score: '30 checks' } },
};
