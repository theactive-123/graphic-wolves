#!/usr/bin/env node
/**
 * Blog featured-image renderer (1600x900 JPEG).
 *
 * Usage:
 *   node scripts/blog-image/render.mjs --topic 4 --out /tmp/shopify-vs-webflow.jpg
 *   node scripts/blog-image/render.mjs --spec spec.json --out image.jpg
 *
 * A spec is { theme, eyebrow, headline, accent, scene, data } (see topics.mjs).
 * Text sits inside the central 16:10 safe area, because blog cards crop to 16:10.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOPICS } from './topics.mjs';

// Plain require() finds the globally installed Playwright; ESM import does not.
const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fontUrl = (p) => 'file://' + path.join(ROOT, 'public/fonts', p);
const svgData = (p) =>
  'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, p)).toString('base64');

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- themes ---------- */
const THEMES = {
  ink: { bg: '#0c0b10', fg: '#f9f6f5', sub: 'rgba(249,246,245,.62)', glowA: '#9863ff', glowB: '#81f6ae', accent: '#b48ffe', pill: 'rgba(255,255,255,.08)', pillFg: '#f9f6f5', dark: true },
  lilac: { bg: '#b48ffe', fg: '#111', sub: 'rgba(17,17,17,.66)', glowA: '#f9f6f5', glowB: '#9863ff', accent: '#111', pill: 'rgba(17,17,17,.1)', pillFg: '#111' },
  cream: { bg: '#f4f2ee', fg: '#111', sub: 'rgba(17,17,17,.6)', glowA: '#b48ffe', glowB: '#81f6ae', accent: '#9863ff', pill: '#111', pillFg: '#f9f6f5' },
  mint: { bg: '#81f6ae', fg: '#0c0b10', sub: 'rgba(12,11,16,.64)', glowA: '#f9f6f5', glowB: '#4B69F0', accent: '#0c0b10', pill: 'rgba(12,11,16,.1)', pillFg: '#0c0b10' },
  cobalt: { bg: '#3264f4', fg: '#f9f6f5', sub: 'rgba(249,246,245,.72)', glowA: '#b48ffe', glowB: '#81f6ae', accent: '#81f6ae', pill: 'rgba(255,255,255,.14)', pillFg: '#f9f6f5', dark: true },
};

/* ---------- shared bits ---------- */
const card = (inner, style = '', cls = '') => `<div class="card ${cls}" style="${style}">${inner}</div>`;
const check = (on = true) =>
  `<span class="chk ${on ? 'on' : ''}">${on ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</span>`;
const browserBar = (url = 'yourbrand.com') =>
  `<div class="bbar"><i></i><i></i><i></i><span>${esc(url)}</span></div>`;

const PRODUCT = {
  tee: `<svg class="sf-tee" viewBox="0 0 200 200"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4defa"/></linearGradient></defs><path d="M70 22c8 10 52 10 60 0l44 22-16 36-20-8v108H62V72l-20 8-16-36z" fill="url(#tg)" stroke="rgba(0,0,0,.08)" stroke-width="2" stroke-linejoin="round"/><path d="M70 22c8 14 52 14 60 0" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="3"/></svg>`,
  bottle: `<div class="sf-bottle"><i></i><b>DAILY</b></div>`,
};

/* ---------- scenes ---------- */
const SCENES = {
  pricing: ({ tiers, note }) => `
    <div class="scene">
      ${tiers
        .map((t, i) =>
          card(
            `<div class="tier-name">${esc(t.name)}</div>
             <div class="tier-price">${esc(t.price)}</div>
             <div class="tier-sub">${esc(t.sub || '')}</div>
             <div class="tier-list">${(t.items || []).map((x) => `<div>${check()}<span>${esc(x)}</span></div>`).join('')}</div>`,
            `left:${[0, 300, 600][i]}px; top:${[150, 60, 190][i]}px; width:280px; transform:rotate(${[-6, 0, 6][i]}deg); z-index:${i === 1 ? 3 : 1}`,
            i === 1 ? 'tier hot' : 'tier'
          )
        )
        .join('')}
      ${note ? `<div class="sticker" style="left:600px; top:40px; transform:rotate(8deg)">${esc(note)}</div>` : ''}
    </div>`,

  brandboard: ({ mark = 'GW', colors, typeName = 'Borscha' }) => `
    <div class="scene">
      ${card(`<div class="bb-logo"><div class="bb-mark">${esc(mark)}</div></div>`, 'left:20px; top:60px; width:400px; height:400px; padding:0; transform:rotate(-4deg)', 'dark')}
      ${card(
        `<div class="bb-aa">Aa</div><div class="bb-type">${esc(typeName)} · Bold / Regular</div>
         <div class="bb-scale"><span style="font-size:40px">Heading</span><span style="font-size:26px">Subhead</span><span style="font-size:17px">Body copy at 16px</span></div>`,
        'left:450px; top:20px; width:360px; transform:rotate(3deg)'
      )}
      <div class="bb-swatches" style="left:300px; top:470px; transform:rotate(-2deg)">
        ${colors.map((c) => `<div class="sw" style="background:${c}"><span>${c.toUpperCase()}</span></div>`).join('')}
      </div>
    </div>`,

  comparison: ({ items, rows }) => {
    const two = items.length === 2;
    const X = two ? [70, 430] : [0, 290, 580], Y = two ? [110, 170] : [170, 70, 170], R = two ? [-5, 4] : [-5, 0, 5];
    return `
    <div class="scene">
      ${items
        .map((it, i) =>
          card(
            `<div class="cmp-head"><div class="cmp-mono" style="background:${it.color}">${esc(it.mono)}</div><div class="cmp-name">${esc(it.name)}</div></div>
             ${rows.map((r, j) => `<div class="cmp-row"><span>${esc(r)}</span>${'●'.repeat(it.scores[j])}<b>${'●'.repeat(5 - it.scores[j])}</b></div>`).join('')}`,
            `left:${X[i]}px; top:${Y[i]}px; width:${two ? 330 : 270}px; transform:rotate(${R[i]}deg); z-index:${i === 1 ? 3 : 1}`,
            'cmp'
          )
        )
        .join('')}
      ${two ? '<div class="vs big" style="left:368px; top:300px">vs</div>' : '<div class="vs" style="left:255px; top:300px">vs</div><div class="vs" style="left:545px; top:300px">vs</div>'}
    </div>`;
  },

  checklist: ({ count, label = 'checks', title, items }) => `
    <div class="scene">
      ${card(
        `<div class="cl-title">${esc(title)}</div>
         ${items.map((x, i) => `<div class="cl-item ${i < items.length - 2 ? 'done' : ''}">${check(i < items.length - 2)}<span>${esc(x)}</span></div>`).join('')}`,
        'left:110px; top:30px; width:520px; transform:rotate(-3deg)',
        'cl'
      )}
      <div class="ring" style="left:560px; top:430px">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="trk"/><circle cx="60" cy="60" r="50" class="prg" stroke-dasharray="314" stroke-dashoffset="70"/></svg>
        <div><b>${esc(count)}</b><span>${esc(label)}</span></div>
      </div>
    </div>`,

  storefront: ({ product = 'Product name', price = '$48', chips = ['S', 'M', 'L', 'XL'], tone = ['#b48ffe', '#9863ff'], obj = 'tee' }) => {
    const o = PRODUCT[obj] || PRODUCT.tee;
    return `
    <div class="scene">
      ${card(
        `${browserBar('yourstore.com/products')}
         <div class="sf">
           <div class="sf-img" style="background:linear-gradient(140deg, ${tone[0]}, ${tone[1]})">${o}</div>
           <div class="sf-info">
             <div class="ln w60"></div><div class="sf-name">${esc(product)}</div><div class="sf-price">${esc(price)}</div>
             <div class="sf-chips">${chips.map((c, i) => `<span class="${i === 1 ? 'on' : ''}">${esc(c)}</span>`).join('')}</div>
             <div class="sf-btn">Add to cart</div><div class="ln w80"></div><div class="ln w70"></div>
           </div>
         </div>`,
        'left:0; top:70px; width:690px; padding:0; transform:rotate(-3deg)',
        'browser'
      )}
      <div class="phone" style="left:600px; top:170px; transform:rotate(6deg)">
        <div class="notch"></div>
        <div class="sf-img sm" style="background:linear-gradient(140deg, ${tone[0]}, ${tone[1]})">${o}</div>
        <div class="ph-pad"><div class="sf-name sm">${esc(product)}</div><div class="sf-price sm">${esc(price)}</div><div class="sf-btn sm">Add to cart</div></div>
      </div>
      <div class="toast" style="left:430px; top:610px">${check()}<span>Added to cart</span></div>
    </div>`;
  },

  website: ({ url = 'yourbrand.com', headline = 'Make it memorable', tag }) => `
    <div class="scene">
      ${card(
        `${browserBar(url)}
         <div class="ws">
           <div class="ws-nav"><b>Brand</b><span></span><span></span><span></span><i>Contact</i></div>
           <div class="ws-hero"><div class="ws-h">${esc(headline)}</div><div class="ln w60 lt"></div><div class="ws-cta">Get started</div></div>
           <div class="ws-grid"><div style="background:#b48ffe"></div><div style="background:#81f6ae"></div><div style="background:#3264f4"></div></div>
         </div>`,
        'left:20px; top:40px; width:760px; padding:0; transform:rotate(-2deg)',
        'browser'
      )}
      ${tag ? `<div class="sticker" style="left:620px; top:500px; transform:rotate(-6deg)">${esc(tag)}</div>` : ''}
      <svg class="cursor" style="left:560px; top:330px" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
    </div>`,

  timeline: ({ phases, unit = 'Week' }) => `
    <div class="scene">
      ${card(
        `<div class="tl-head">${Array.from({ length: 12 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
         <div class="tl-unit">${esc(unit)}s</div>
         ${phases
           .map(
             (p, i) =>
               `<div class="tl-row"><div class="tl-label">${esc(p.name)}</div><div class="tl-track"><div class="tl-bar" style="left:${(p.start / 12) * 100}%; width:${(p.len / 12) * 100}%; background:${['#b48ffe', '#9863ff', '#81f6ae', '#3264f4', '#111'][i % 5]}"></div></div></div>`
           )
           .join('')}`,
        'left:20px; top:90px; width:760px; transform:rotate(-2deg)',
        'tl'
      )}
      <div class="sticker" style="left:560px; top:30px; transform:rotate(6deg)">Launch ✦</div>
    </div>`,

  motion: () => `
    <div class="scene">
      ${card(
        `${browserBar('scroll-animation.html')}
         <div class="mo">
           <svg class="mo-curve" viewBox="0 0 400 260"><path d="M10 250 C 150 250, 170 10, 390 10" fill="none" stroke="#b48ffe" stroke-width="6" stroke-linecap="round"/><circle cx="10" cy="250" r="10" fill="#81f6ae"/><circle cx="390" cy="10" r="10" fill="#81f6ae"/></svg>
           <div class="mo-code"><span class="k">gsap</span>.to(<span class="s">".card"</span>, {<br/>&nbsp; y: <span class="n">-120</span>,<br/>&nbsp; ease: <span class="s">"power3.out"</span>,<br/>&nbsp; scrollTrigger: <span class="s">".hero"</span><br/>});</div>
         </div>`,
        'left:0; top:60px; width:720px; padding:0; transform:rotate(-3deg)',
        'browser dark'
      )}
      ${[0, 1, 2].map((i) => `<div class="mo-box" style="left:${600 + i * 40}px; top:${470 - i * 110}px; opacity:${0.35 + i * 0.32}; transform:rotate(${i * 12}deg)"></div>`).join('')}
    </div>`,

  a11y: () => `
    <div class="scene">
      ${card(
        `<div class="ax-sample"><span>Aa</span><div><b>Contrast ratio</b><div class="ax-ratio">7.2 : 1</div></div></div>
         <div class="ax-badges"><span>${check()} AA</span><span>${check()} AAA</span></div>
         <div class="ax-row">${check()}<span>Alt text on every image</span></div>
         <div class="ax-row">${check()}<span>Visible keyboard focus</span></div>
         <div class="ax-row">${check(false)}<span>Form labels</span></div>`,
        'left:60px; top:50px; width:480px; transform:rotate(-3deg)'
      )}
      <div class="ax-focus" style="left:520px; top:400px"><div>Book a call</div></div>
      <div class="ax-icon" style="left:620px; top:90px"><svg viewBox="0 0 24 24"><circle cx="12" cy="4" r="2.2" fill="currentColor"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5l-3.5 6M12 15l3.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
    </div>`,

  palette: ({ swatches }) => `
    <div class="scene">
      ${swatches
        .map(
          (s, i) =>
            `<div class="chip-card" style="left:${80 + i * 120}px; top:${80 + (i % 2) * 70}px; transform:rotate(${-14 + i * 7}deg); z-index:${i}">
               <div style="background:${s.c}"></div><b>${esc(s.word)}</b><span>${s.c.toUpperCase()}</span></div>`
        )
        .join('')}
    </div>`,

  fonts: ({ pairs }) => `
    <div class="scene">
      ${pairs
        .map((p, i) =>
          card(
            `<div class="fp-head" style="font-family:${p.head}">${esc(p.sample)}</div>
             <div class="fp-body" style="font-family:${p.body}">Clear body text is what keeps people reading past the first line.</div>
             <div class="fp-meta">${esc(p.label)}</div>`,
            `left:${[20, 330][i]}px; top:${[60, 300][i]}px; width:440px; transform:rotate(${[-4, 3][i]}deg)`,
            i ? 'dark' : ''
          )
        )
        .join('')}
    </div>`,

  brief: ({ fields }) => `
    <div class="scene">
      ${card(
        `<div class="br-title">Website brief</div>
         ${fields.map((f) => `<div class="br-field"><label>${esc(f)}</label><div class="ln w${[90, 70, 80, 60][f.length % 4]}"></div></div>`).join('')}`,
        'left:120px; top:20px; width:500px; transform:rotate(-3deg)'
      )}
      <div class="pen" style="left:560px; top:420px"></div>
      <div class="sticker" style="left:540px; top:90px; transform:rotate(7deg)">Goals first</div>
    </div>`,

  photo: () => `
    <div class="scene">
      <div class="ph-frame" style="left:60px; top:40px; transform:rotate(-2deg)">
        <div class="ph-scene"><div class="ph-light"></div><div class="ph-bottle"></div><div class="ph-plinth"></div></div>
        <i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
        <div class="ph-hud"><span>ISO 100</span><span>f/8</span><span>1/125</span></div>
      </div>
      <div class="thumbs" style="left:330px; top:540px">${['#b48ffe', '#81f6ae', '#f9f6f5', '#3264f4'].map((c) => `<div style="background:${c}"><div class="ph-bottle mini"></div></div>`).join('')}</div>
    </div>`,

  funnel: () => `
    <div class="scene">
      ${card(
        `<div class="ad-top"><div class="ad-av"></div><div><b>Your Brand</b><span>Sponsored</span></div></div>
         <div class="ad-img"></div><div class="ad-cta">Shop now →</div>`,
        'left:20px; top:120px; width:280px; padding:16px; transform:rotate(-6deg)'
      )}
      <svg class="arrow" style="left:290px; top:250px" viewBox="0 0 120 60"><path d="M5 40 C 40 0, 80 0, 110 30" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/><path d="M98 16l14 16-20 4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${card(
        `${browserBar('yourbrand.com/offer')}
         <div class="lp"><div class="ws-h sm">One page. One offer.</div><div class="ln w70 lt"></div><div class="lp-form"><div></div><div class="ws-cta">Claim offer</div></div>
         <div class="lp-trust"><span></span><span></span><span></span><span></span></div></div>`,
        'left:400px; top:40px; width:420px; padding:0; transform:rotate(3deg)',
        'browser'
      )}
    </div>`,

  dashboard: () => `
    <div class="scene">
      ${card(
        `<div class="db-grid">
           <div class="db-tile"><span>Uptime</span><b>99.9%</b><svg viewBox="0 0 200 50"><path d="M0 40 L30 34 L60 38 L90 20 L120 26 L150 10 L200 14" fill="none" stroke="#81f6ae" stroke-width="4"/></svg></div>
           <div class="db-tile"><span>Updates</span><b>${check()} Done</b><div class="ln w70 lt"></div></div>
           <div class="db-tile"><span>Backups</span><b>Daily</b><div class="bars">${[30, 50, 40, 70, 55, 80, 65].map((h) => `<i style="height:${h}%"></i>`).join('')}</div></div>
           <div class="db-tile"><span>Security</span><b>${check()} Clean</b><div class="ln w60 lt"></div></div>
         </div>`,
        'left:40px; top:60px; width:720px; transform:rotate(-2deg)',
        'dark'
      )}
    </div>`,

  audit: ({ score = 'UX' }) => `
    <div class="scene">
      ${card(
        `${browserBar('yourbrand.com')}
         <div class="ws"><div class="ws-nav"><b>Brand</b><span></span><span></span><span></span><i>Contact</i></div>
         <div class="ws-hero"><div class="ws-h">Hero headline</div><div class="ln w60 lt"></div><div class="ws-cta">Get started</div></div>
         <div class="ws-grid"><div style="background:#e6e1da"></div><div style="background:#e6e1da"></div><div style="background:#e6e1da"></div></div></div>`,
        'left:20px; top:70px; width:700px; padding:0; transform:rotate(-2deg)',
        'browser'
      )}
      ${[[150, 140, '1'], [520, 260, '2'], [300, 470, '3']].map(([x, y, n]) => `<div class="pin" style="left:${x}px; top:${y}px"><span>${n}</span></div>`).join('')}
      <div class="sticker" style="left:600px; top:30px; transform:rotate(6deg)">${esc(score)}</div>
    </div>`,

  gallery: () => `
    <div class="scene">
      ${[
        ['#111', '#b48ffe', -8, 0, 140],
        ['#f9f6f5', '#3264f4', 4, 230, 40],
        ['#81f6ae', '#111', -3, 460, 170],
        ['#b48ffe', '#f9f6f5', 7, 150, 400],
        ['#3264f4', '#81f6ae', -5, 420, 420],
      ]
        .map(
          ([bg, fg, r, x, y]) =>
            `<div class="shot" style="left:${x}px; top:${y}px; transform:rotate(${r}deg); background:${bg}; color:${fg}">
               <div class="shot-bar"><i></i><i></i><i></i></div><div class="shot-h">Aa</div><div class="shot-ln" style="background:${fg}"></div><div class="shot-ln s" style="background:${fg}"></div></div>`
        )
        .join('')}
    </div>`,
};

/* ---------- page ---------- */
function html(spec) {
  const t = THEMES[spec.theme] || THEMES.cream;
  const scene = SCENES[spec.scene];
  if (!scene) throw new Error(`Unknown scene "${spec.scene}". Scenes: ${Object.keys(SCENES).join(', ')}`);
  const headline = esc(spec.headline).replace(
    esc(spec.accent || '\u0000'),
    `<em>${esc(spec.accent || '')}</em>`
  );
  const wolf = svgData('public/images/blog/cta-logo.svg');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Borscha;src:url(${fontUrl('borscha-typeface/Borscha-Bold-BF69c8e6435d685.ttf')});font-weight:700}
@font-face{font-family:Borscha;src:url(${fontUrl('borscha-typeface/Borscha-BoldItalic-BF69c8e641b8f3e.ttf')});font-weight:700;font-style:italic}
@font-face{font-family:Borscha;src:url(${fontUrl('borscha-typeface/Borscha-Regular-BF69c8e64155413.ttf')});font-weight:400}
@font-face{font-family:Borscha;src:url(${fontUrl('borscha-typeface/Borscha-Italic-BF69c8e6432f792.ttf')});font-weight:400;font-style:italic}
@font-face{font-family:DM;src:url(${fontUrl('dm-sans/DMSans-Regular.woff')});font-weight:400}
@font-face{font-family:DM;src:url(${fontUrl('dm-sans/DMSans-Medium.woff')});font-weight:500}
@font-face{font-family:DM;src:url(${fontUrl('dm-sans/DMSans-Bold.woff')});font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1600px;height:900px;overflow:hidden;background:${t.bg};color:${t.fg};font-family:DM,sans-serif;position:relative}
.glow{position:absolute;border-radius:50%;filter:blur(110px);opacity:${t.dark ? 0.55 : 0.7}}
.grain{position:absolute;inset:0;opacity:${t.dark ? 0.09 : 0.12};mix-blend-mode:${t.dark ? 'screen' : 'multiply'};pointer-events:none;z-index:50}
.grid{position:absolute;inset:0;background-image:linear-gradient(${t.dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.045)'} 1px,transparent 1px),linear-gradient(90deg,${t.dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.045)'} 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 70% 50%,#000 20%,transparent 75%)}
.left{position:absolute;left:120px;top:96px;bottom:96px;width:620px;display:flex;flex-direction:column;z-index:10}
.brand{display:flex;align-items:center;gap:14px;font-family:Borscha;font-weight:700;font-size:26px;letter-spacing:-.01em}
.brand .wolf{width:46px;height:46px;border-radius:50%;background:${t.dark ? 'rgba(255,255,255,.1)' : '#111'};display:grid;place-items:center}
.brand .wolf img{width:24px}
.pill{margin-top:auto;align-self:flex-start;background:${t.pill};color:${t.pillFg};font-weight:500;font-size:22px;padding:10px 22px;border-radius:100px;letter-spacing:.02em}
h1{font-family:Borscha;font-weight:700;font-size:${spec.size || 84}px;line-height:.98;letter-spacing:-.035em;margin-top:26px}
h1 em{font-style:italic;font-weight:400;color:${t.accent}}
.foot{margin-top:auto;display:flex;align-items:center;gap:14px;font-size:21px;color:${t.sub};font-weight:500}
.foot .dot{width:10px;height:10px;border-radius:50%;background:${t.dark ? '#81f6ae' : t.fg}}
.stage{position:absolute;left:770px;top:118px;width:820px;height:760px;z-index:5;transform:scale(.84);transform-origin:0 0}
.scene{position:relative;width:100%;height:100%}
.scene>*{position:absolute}
.card{background:#fff;color:#111;border-radius:26px;padding:28px;box-shadow:0 40px 80px -20px rgba(10,8,20,.35),0 0 0 1px rgba(0,0,0,.04)}
.card.dark{background:#111;color:#f9f6f5}
.ln{height:12px;border-radius:6px;background:#ebe7e1;margin:10px 0}.ln.lt{background:rgba(0,0,0,.08)}
.dark .ln{background:rgba(255,255,255,.12)}
.w60{width:60%}.w70{width:70%}.w80{width:80%}.w90{width:90%}
.chk{width:26px;height:26px;border-radius:8px;border:2px solid #d8d2ca;display:inline-grid;place-items:center;flex:none;color:#111}
.chk.on{background:#81f6ae;border-color:#81f6ae}.chk svg{width:16px;height:16px}
.sticker{background:#81f6ae;color:#111;font-family:Borscha;font-weight:700;font-size:28px;padding:14px 26px;border-radius:100px;box-shadow:0 20px 40px -12px rgba(0,0,0,.35);z-index:20}
.bbar{display:flex;align-items:center;gap:8px;padding:16px 20px;background:#f4f2ee;border-radius:26px 26px 0 0}
.bbar i{width:13px;height:13px;border-radius:50%;background:#d8d2ca}.bbar i:nth-child(1){background:#ff8f7a}.bbar i:nth-child(2){background:#ffd36a}.bbar i:nth-child(3){background:#81f6ae}
.bbar span{margin-left:16px;flex:1;background:#fff;border-radius:100px;padding:6px 16px;font-size:15px;color:#777}
.browser.dark .bbar{background:#1c1b22}.browser.dark .bbar span{background:#2a2932;color:#aaa}
/* pricing */
.tier{padding:30px}.tier.hot{background:#111;color:#f9f6f5}
.tier-name{font-weight:500;font-size:20px;opacity:.7}.tier-price{font-family:Borscha;font-weight:700;font-size:44px;letter-spacing:-.03em;margin:8px 0 2px}
.tier-sub{font-size:16px;opacity:.6;margin-bottom:18px}.tier-list div{display:flex;gap:12px;align-items:center;font-size:17px;margin:12px 0}
/* brandboard */
.bb-logo{height:100%;display:grid;place-items:center;background:radial-gradient(circle at 30% 20%,#9863ff,#111 70%);border-radius:26px}
.bb-mark{width:220px;height:220px;border-radius:50%;background:#f9f6f5;color:#111;display:grid;place-items:center;font-family:Borscha;font-weight:700;font-size:110px;letter-spacing:-.06em}
.bb-aa{font-family:Borscha;font-weight:700;font-size:150px;line-height:1;letter-spacing:-.05em}.bb-type{font-size:16px;color:#777;margin:6px 0 18px}
.bb-scale{display:flex;flex-direction:column;gap:8px;font-family:Borscha;border-top:1px solid #eee;padding-top:16px}
.bb-swatches{display:flex;gap:0;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(0,0,0,.4)}
.sw{width:110px;height:180px;display:flex;align-items:flex-end;padding:12px;font-size:13px;font-weight:700}
.sw span{background:rgba(255,255,255,.85);color:#111;padding:3px 7px;border-radius:6px}
/* comparison */
.cmp{padding:26px}.cmp-head{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.cmp-mono{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-family:Borscha;font-weight:700;font-size:28px;color:#fff}
.cmp-name{font-family:Borscha;font-weight:700;font-size:28px;letter-spacing:-.02em}
.cmp-row{display:flex;align-items:center;gap:2px;font-size:15px;color:#9863ff;letter-spacing:2px;padding:10px 0;border-top:1px solid #f0ece6}
.cmp-row span{flex:1;color:#555;letter-spacing:0;font-size:16px}.cmp-row b{color:#e4dfd8;font-weight:400}
.vs.big{width:90px;height:90px;font-size:36px}
.pin span{transform:rotate(45deg)}
.vs{width:64px;height:64px;border-radius:50%;background:#81f6ae;color:#111;display:grid;place-items:center;font-family:Borscha;font-weight:700;font-style:italic;font-size:26px;z-index:10;box-shadow:0 12px 30px -8px rgba(0,0,0,.4)}
/* checklist */
.cl{padding:36px}.cl-title{font-family:Borscha;font-weight:700;font-size:34px;letter-spacing:-.02em;margin-bottom:14px}
.cl-item{display:flex;gap:16px;align-items:center;font-size:21px;padding:14px 0;border-top:1px solid #f0ece6}.cl-item.done span{color:#999;text-decoration:line-through}
.ring{width:220px;height:220px;border-radius:50%;background:#111;color:#f9f6f5;display:grid;place-items:center;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}
.ring svg{position:absolute;inset:18px;transform:rotate(-90deg)}.ring .trk{fill:none;stroke:rgba(255,255,255,.12);stroke-width:10}.ring .prg{fill:none;stroke:#81f6ae;stroke-width:10;stroke-linecap:round}
.ring div{text-align:center}.ring b{font-family:Borscha;font-size:64px;display:block;line-height:1}.ring span{font-size:16px;opacity:.7}
/* storefront */
.sf{display:flex;gap:26px;padding:26px}.sf-img{width:300px;height:340px;border-radius:18px;position:relative;overflow:hidden;flex:none}
.sf-img.sm{width:100%;height:240px;border-radius:0}
.sf-obj{position:absolute;left:50%;bottom:-10%;width:46%;height:78%;transform:translateX(-50%);background:linear-gradient(160deg,#f9f6f5,#d9d2ff);border-radius:40% 40% 18px 18px;box-shadow:inset -14px 0 30px rgba(0,0,0,.12)}
.phone .sf-bottle{bottom:4%;height:54%}
.sf-tee{position:absolute;left:8%;top:12%;width:84%;filter:drop-shadow(0 24px 24px rgba(40,10,100,.35))}
.sf-bottle{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);width:38%;height:62%;background:linear-gradient(100deg,#f9f6f5,#fff 45%,#dfe8e2);border-radius:28px 28px 18px 18px;box-shadow:14px 20px 30px rgba(0,60,30,.3);display:grid;place-items:center}
.sf-bottle i{position:absolute;left:50%;top:-16%;transform:translateX(-50%);width:56%;height:18%;background:#111;border-radius:10px}
.sf-bottle b{font-family:Borscha;font-size:22px;letter-spacing:.1em;color:#2f9e5a;background:#111;color:#81f6ae;padding:6px 10px;border-radius:8px}
.sf-info{flex:1;padding-top:6px}.sf-name{font-family:Borscha;font-weight:700;font-size:32px;letter-spacing:-.02em}.sf-name.sm{font-size:22px}
.sf-price{font-size:24px;margin:6px 0 18px;color:#555}.sf-price.sm{font-size:17px;margin:2px 0 12px}
.sf-chips{display:flex;gap:8px;margin-bottom:18px}.sf-chips span{border:1.5px solid #ddd;border-radius:10px;padding:8px 13px;font-size:15px}.sf-chips .on{background:#111;color:#fff;border-color:#111}
.sf-btn{background:#111;color:#fff;border-radius:100px;padding:14px;text-align:center;font-weight:500;font-size:18px;margin-bottom:16px}.sf-btn.sm{font-size:14px;padding:11px}
.phone{width:240px;height:500px;background:#fff;border-radius:40px;border:10px solid #111;overflow:hidden;box-shadow:0 40px 80px -20px rgba(0,0,0,.5);z-index:4}
.notch{position:absolute;top:8px;left:50%;transform:translateX(-50%);width:80px;height:22px;background:#111;border-radius:20px;z-index:2}
.ph-pad{padding:16px}
.toast{display:flex;gap:12px;align-items:center;background:#111;color:#fff;padding:16px 24px;border-radius:18px;font-size:18px;z-index:8;box-shadow:0 20px 40px -10px rgba(0,0,0,.5)}
/* website */
.ws{padding:28px}.ws-nav{display:flex;align-items:center;gap:18px;font-family:Borscha;font-size:22px}
.ws-nav span{width:60px;height:10px;border-radius:5px;background:#ebe7e1}.ws-nav b{margin-right:auto}.ws-nav i{font-style:normal;font-family:DM;font-size:15px;background:#111;color:#fff;padding:8px 16px;border-radius:100px}
.ws-hero{padding:46px 0 30px}.ws-h{font-family:Borscha;font-weight:700;font-size:58px;letter-spacing:-.04em;line-height:1}.ws-h.sm{font-size:40px}
.ws-cta{display:inline-block;margin-top:14px;background:#9863ff;color:#fff;border-radius:100px;padding:12px 24px;font-size:16px;font-weight:500}
.ws-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.ws-grid div{height:150px;border-radius:16px}
.cursor{width:46px;height:46px;z-index:12;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
/* timeline */
.tl{padding:34px}.tl-head{display:grid;grid-template-columns:repeat(12,1fr);margin-left:150px;font-size:14px;color:#999;text-align:center}
.tl-unit{margin-left:150px;font-size:13px;color:#bbb;margin-bottom:12px;text-transform:uppercase;letter-spacing:.1em}
.tl-row{display:flex;align-items:center;padding:12px 0;border-top:1px solid #f0ece6}.tl-label{width:150px;font-weight:500;font-size:18px}
.tl-track{flex:1;height:36px;position:relative;background:repeating-linear-gradient(90deg,transparent 0 calc(100%/12 - 1px),#f0ece6 calc(100%/12 - 1px) calc(100%/12))}
.tl-bar{position:absolute;top:0;bottom:0;border-radius:10px}
/* motion */
.mo{position:relative;height:420px;padding:30px}.mo-curve{position:absolute;right:30px;top:40px;width:400px}
.mo-code{position:absolute;left:30px;bottom:30px;font-family:ui-monospace,Menlo,monospace;font-size:21px;line-height:1.55;color:#ddd;background:#1c1b22;padding:20px 26px;border-radius:16px}
.mo-code .k{color:#81f6ae}.mo-code .s{color:#b48ffe}.mo-code .n{color:#ffd36a}
.mo-box{width:140px;height:140px;border-radius:30px;background:linear-gradient(140deg,#b48ffe,#81f6ae);box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}
/* a11y */
.ax-sample{display:flex;gap:22px;align-items:center;margin-bottom:18px}.ax-sample>span{width:120px;height:120px;border-radius:20px;background:#111;color:#fff;font-family:Borscha;font-weight:700;font-size:64px;display:grid;place-items:center}
.ax-sample b{font-weight:500;color:#777}.ax-ratio{font-family:Borscha;font-weight:700;font-size:54px;letter-spacing:-.03em}
.ax-badges{display:flex;gap:10px;margin-bottom:12px}.ax-badges span{display:flex;gap:8px;align-items:center;background:#f4f2ee;padding:8px 14px;border-radius:100px;font-weight:700}
.ax-row{display:flex;gap:14px;align-items:center;font-size:19px;padding:12px 0;border-top:1px solid #f0ece6}
.ax-focus{padding:12px;border-radius:100px;border:4px solid #81f6ae;z-index:6}.ax-focus div{background:#111;color:#fff;font-size:26px;font-weight:500;padding:22px 44px;border-radius:100px}
.ax-icon{width:150px;height:150px;border-radius:50%;background:#3264f4;color:#fff;display:grid;place-items:center;box-shadow:0 30px 60px -20px rgba(0,0,0,.4)}.ax-icon svg{width:90px}
/* palette */
.chip-card{width:200px;height:300px;background:#fff;border-radius:20px;padding:12px;box-shadow:0 30px 60px -20px rgba(0,0,0,.4);color:#111}
.chip-card div{height:200px;border-radius:12px;margin-bottom:12px}.chip-card b{display:block;font-family:Borscha;font-size:24px}.chip-card span{font-size:14px;color:#888}
/* fonts */
.fp-head{font-size:62px;line-height:1;letter-spacing:-.03em;margin-bottom:16px}.fp-body{font-size:19px;line-height:1.5;opacity:.75}
.fp-meta{margin-top:18px;font-size:14px;letter-spacing:.08em;text-transform:uppercase;opacity:.5}
/* brief */
.br-title{font-family:Borscha;font-weight:700;font-size:38px;letter-spacing:-.02em;margin-bottom:10px}
.br-field{padding:14px 0;border-top:1px solid #f0ece6}.br-field label{font-size:15px;text-transform:uppercase;letter-spacing:.08em;color:#9863ff;font-weight:700}
.pen{width:300px;height:26px;border-radius:13px;background:linear-gradient(90deg,#111 0 80%,#81f6ae 80%);transform:rotate(-35deg);box-shadow:0 20px 30px -10px rgba(0,0,0,.4)}
/* photo */
.ph-frame{width:620px;height:460px;border-radius:24px;background:#111;padding:20px;box-shadow:0 40px 80px -20px rgba(0,0,0,.5)}
.ph-scene{position:relative;height:100%;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#efe9ff,#d9ccff)}
.ph-light{position:absolute;left:10%;top:-30%;width:60%;height:120%;background:radial-gradient(ellipse,rgba(255,255,255,.9),transparent 65%)}
.ph-plinth{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:300px;height:90px;background:#f9f6f5;border-radius:150px 150px 0 0/40px 40px 0 0;box-shadow:inset 0 10px 20px rgba(0,0,0,.08)}
.ph-bottle{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);width:110px;height:220px;background:linear-gradient(100deg,#9863ff,#b48ffe 45%,#6b3fe0);border-radius:30px 30px 22px 22px;z-index:2;box-shadow:12px 18px 30px rgba(60,20,140,.3)}
.ph-bottle:before{content:"";position:absolute;left:50%;top:-40px;transform:translateX(-50%);width:50px;height:46px;background:#111;border-radius:10px}
.ph-bottle.mini{width:36px;height:70px;bottom:12px;border-radius:12px 12px 8px 8px}.ph-bottle.mini:before{top:-14px;width:18px;height:16px;border-radius:4px}
.ph-frame .c{position:absolute;width:44px;height:44px;border:4px solid #81f6ae}.c.tl{left:44px;top:44px;border-right:0;border-bottom:0}.c.tr{right:44px;top:44px;border-left:0;border-bottom:0}.c.bl{left:44px;bottom:44px;border-right:0;border-top:0}.c.br{right:44px;bottom:44px;border-left:0;border-top:0}
.ph-hud{position:absolute;left:0;right:0;bottom:-58px;display:flex;justify-content:center;gap:28px;color:#f9f6f5;font-size:16px;opacity:.0}
.thumbs{display:flex;gap:12px;z-index:6}.thumbs div{position:relative;width:96px;height:120px;border-radius:14px;box-shadow:0 20px 40px -12px rgba(0,0,0,.4);border:4px solid #fff}
/* funnel */
.ad-top{display:flex;gap:10px;align-items:center;margin-bottom:12px}.ad-av{width:40px;height:40px;border-radius:50%;background:#9863ff}.ad-top b{display:block;font-size:16px}.ad-top span{font-size:13px;color:#888}
.ad-img{height:240px;border-radius:14px;background:linear-gradient(140deg,#81f6ae,#3264f4)}.ad-cta{margin-top:12px;background:#f4f2ee;border-radius:10px;padding:12px;font-weight:700;font-size:16px}
.arrow{width:120px;color:${t.fg};z-index:8}
.lp{padding:28px}.lp-form{display:flex;gap:10px;margin:18px 0}.lp-form div:first-child{flex:1;border:1.5px solid #ddd;border-radius:100px}.lp-form .ws-cta{margin:0}
.lp-trust{display:flex;gap:10px}.lp-trust span{flex:1;height:44px;border-radius:10px;background:#f4f2ee}
/* dashboard */
.db-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.db-tile{background:#1c1b22;border-radius:18px;padding:22px;height:220px}
.db-tile span{font-size:16px;opacity:.6}.db-tile b{display:flex;gap:10px;align-items:center;font-family:Borscha;font-size:42px;letter-spacing:-.02em;margin:6px 0 16px}
.db-tile svg{width:100%}.bars{display:flex;align-items:flex-end;gap:8px;height:70px}.bars i{flex:1;background:#b48ffe;border-radius:6px}
/* audit */
.pin{width:64px;height:64px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#9863ff;color:#fff;display:grid;place-items:center;font-family:Borscha;font-weight:700;font-size:28px;z-index:10;box-shadow:0 12px 24px -6px rgba(0,0,0,.4)}
/* gallery */
.shot{width:300px;height:220px;border-radius:20px;padding:16px 20px;box-shadow:0 30px 60px -20px rgba(0,0,0,.45)}
.shot-bar{display:flex;gap:6px;margin-bottom:18px}.shot-bar i{width:10px;height:10px;border-radius:50%;background:currentColor;opacity:.4}
.shot-h{font-family:Borscha;font-weight:700;font-size:68px;line-height:1;letter-spacing:-.04em}.shot-ln{height:10px;border-radius:5px;width:70%;margin-top:14px;opacity:.5}.shot-ln.s{width:45%}
</style></head><body>
<div class="glow" style="width:700px;height:700px;left:900px;top:-220px;background:${t.glowA}"></div>
<div class="glow" style="width:600px;height:600px;left:1150px;top:520px;background:${t.glowB}"></div>
<div class="glow" style="width:420px;height:420px;left:-160px;top:620px;background:${t.glowB};opacity:.35"></div>
<div class="grid"></div>
<div class="left">
  <div class="brand"><div class="wolf"><img src="${wolf}"/></div>Graphic Wolves</div>
  <div class="pill">${esc(spec.eyebrow)}</div>
  <h1>${headline}</h1>
  <div class="foot"><span class="dot"></span>graphicwolves.com/blog</div>
</div>
<div class="stage">${scene(spec.data || {})}</div>
<svg class="grain" width="1600" height="900"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
</body></html>`;
}

export async function render(spec, out) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    const tmp = path.join(path.dirname(path.resolve(out)), `.blog-image-${process.pid}.html`);
    fs.writeFileSync(tmp, html(spec));
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
    fs.unlinkSync(tmp);
  } finally {
    await browser.close();
  }
}

/* ---------- CLI ---------- */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = Object.fromEntries(
    process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]]] : acc), [])
  );
  let spec;
  if (args.topic) spec = TOPICS[Number(args.topic)];
  else if (args.spec) spec = JSON.parse(fs.readFileSync(args.spec, 'utf8'));
  if (!spec || !args.out) {
    console.error('Usage: node scripts/blog-image/render.mjs (--topic N | --spec file.json) --out image.jpg');
    process.exit(1);
  }
  await render(spec, args.out);
  console.log(`Wrote ${args.out}`);
}
