# SEO audit (7 Dec 2026): status

Branch `claude/quirky-dirac-f8xr9j`. Nothing here is live until it is merged to `main`.

## Done in code

| Item | What changed |
| --- | --- |
| Blog posts noindexed (found during this work) | WordPress backend is noindex site-wide, and the site was copying Yoast's `noindex` onto graphicwolves.com/blog posts and dropping them from sitemap.xml. `isIndexablePost` now ignores Yoast robots (published + not password-protected = indexable). |
| GWC-3 | Stats ship real numbers in HTML (50+, 27+, 4+, 10M+); the count-up still animates from 0. |
| GWC-4 | "team of 42" changed to "team of 20"; brands counter 42+ changed to 50+. |
| GWC-6 / GWC-2 (part) | Footer shows phone and email; Organization schema has email, telephone, country, logo, contactPoint, employee count. |
| GWC-7 | `lib/seo.ts` `pageMetadata()` outputs og:title/description/image/url/type and twitter:card on every page. Default image `public/og/default.jpg` (1200x630); case studies use their cover image; posts use the featured image. |
| GWC-8, GWC-9 | New titles and 110-155 character descriptions on all static pages, case studies and the two long blog titles. |
| GWC-10 | Every case study has 530-750 words: "What we delivered", "How we worked", "Why it works" (`components/case-studies/extended-content.ts`). No invented metrics or quotes; add real numbers there. |
| GWC-12 | BlogPosting + BreadcrumbList JSON-LD on every post; byline and bio for "Graphic Wolves team" with logo avatar. |
| GWC-13 | 100-word intros on category pages; `/blog/category/uncategorized` is noindex and out of the sitemap. |
| GWC-14 | Post headings normalized to start at h2 without skips (same visual size); category pages get an h2 before the cards. |
| GWC-15 | Listing pages send card data only: /blog went from ~905 KB to ~290 KB HTML (the rest is inlined site CSS). |
| GWC-16 (part) | Images inside blog post content lazy-load. Component images were left alone (see below). |
| GWC-17 | X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and a report-only Content-Security-Policy (HSTS was already sent by Vercel). |
| GWC-18 (.com side) | hreflang en-US / en-GB / x-default on every page. The .co.uk site needs the mirror tags. |
| GWC-21 | Service pages: 500+ words of new copy and an FAQ block with FAQPage schema; case studies link to their service page near the top. |
| Other | Fixed broken characters on TutorToday / BW Speaks case studies; decoded `&#8217;` etc. in blog excerpts. |

## Not done / needs the owner

- WordPress backend (GWC-1, GWC-19): deferred by owner. Turn off the Yoast sitemap (`/sitemap_index.xml` still 200), attachment pages, wp_head feed/REST links; Search Console prefix removal for blogs.graphicwolves.com.
- GWC-2 legal line: needs Companies House number and registered office address.
- GWC-11: removing "2025" from post slugs needs a WordPress slug change plus a 301 here.
- GWC-16: width/height and lazy loading for component images need a visual pass (GSAP scroll animations measure image sizes).
- GWC-20 catch-all `.php`: unknown `.php` URLs are blocked by a Vercel firewall rule (403) before the app sees them.
- /blog under 150 KB: remaining weight is the site-wide inlined CSS (`experimental.inlineCss`).
- CSP: switch from report-only to enforced once the browser console shows no violations.
