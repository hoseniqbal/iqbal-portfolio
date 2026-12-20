// Builds /blog and /blog/<slug> from posts/*.md.
// A post file starts with a front matter block:
// ---
// title: Post title
// description: One sentence for Google (under 160 characters)
// date: 2026-12-20
// updated: 2026-12-20   (optional)
// tags: Shopify, Landing pages
// ---
// Body is simple Markdown: ## and ### headings, paragraphs, - lists, 1. lists,
// **bold**, *italic*, `code`, [links](url) and > quotes.

import fs from "node:fs";
import path from "node:path";

const inline = (s, e) =>
  e(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
      const ext = /^https?:\/\//.test(u) && !u.includes("iqbalbuilds.com");
      return `<a href="${u}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
    });

function md(src, e) {
  const out = [];
  const lines = src.replace(/\r/g, "").split("\n");
  let list = null, para = [];
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(" "), e)}</p>`); para = []; } };
  const flushList = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, e)}</li>`).join("")}</${list.tag}>`); list = null; } };
  for (const raw of lines) {
    const l = raw.trimEnd();
    let m;
    if (!l.trim()) { flushPara(); flushList(); continue; }
    if ((m = l.match(/^(#{2,3})\s+(.*)$/))) {
      flushPara(); flushList();
      const lvl = m[1].length, txt = m[2];
      const id = txt.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      out.push(`<h${lvl} id="${id}">${inline(txt, e)}</h${lvl}>`);
      continue;
    }
    if ((m = l.match(/^\s*[-*]\s+(.*)$/)) || (m = l.match(/^\s*\d+\.\s+(.*)$/))) {
      flushPara();
      const tag = /^\s*\d+\./.test(l) ? "ol" : "ul";
      if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
      list.items.push(m[1]);
      continue;
    }
    if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flushPara(); flushList();
      out.push(`<figure><img src="${e(m[2])}" alt="${e(m[1])}" loading="lazy" width="1200" height="600">${m[1] ? `<figcaption>${e(m[1])}</figcaption>` : ""}</figure>`);
      continue;
    }
    if ((m = l.match(/^>\s?(.*)$/))) { flushPara(); flushList(); out.push(`<blockquote><p>${inline(m[1], e)}</p></blockquote>`); continue; }
    flushList();
    para.push(l.trim());
  }
  flushPara(); flushList();
  return out.join("\n");
}

function parse(file) {
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Missing front matter in ${file}`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) {
      let v = line.slice(i + 1).trim();
      if (/^(["']).*\1$/.test(v)) v = v.slice(1, -1).replace(/\\"/g, '"').replace(/''/g, "'");
      meta[line.slice(0, i).trim()] = v;
    }
  }
  for (const k of ["title", "description", "date"]) if (!meta[k]) throw new Error(`${file}: missing ${k}`);
  if (meta.draft === "true") return null;
  const slug = path.basename(file, ".md");
  const words = m[2].split(/\s+/).filter(Boolean).length;
  return { ...meta, slug, body: m[2], tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean), minutes: Math.max(2, Math.round(words / 220)) };
}

const ogOf = (SITE, img) => img ? SITE + img.replace(/\.(webp|png|svg)$/, ".jpg") : `${SITE}/assets/img/og.jpg`;
const fmtDate = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function buildBlog({ ROOT, OUT, SITE, WA, V, e, wa, WA_ICON, ARROW }) {
  const dir = path.join(ROOT, "posts");
  if (!fs.existsSync(dir)) return [];
  const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => parse(path.join(dir, f))).filter(Boolean)
    .filter((p) => p.date <= (process.env.BLOG_TODAY || new Date().toISOString().slice(0, 10)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  // A post must never link to a post that goes live later (the link would 404 until then).
  const all = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => parse(path.join(dir, f))).filter(Boolean);
  const dateOf = Object.fromEntries(all.map((p) => [p.slug, p.date]));
  for (const p of all) for (const [, slug] of p.body.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)) {
    if (!dateOf[slug]) throw new Error(`${p.slug} links to missing post ${slug}`);
    if (dateOf[slug] > p.date) throw new Error(`${p.slug} (${p.date}) links to ${slug}, which is only published on ${dateOf[slug]}`);
  }
  const dates = all.map((p) => p.date); const dup = dates.find((d, i) => dates.indexOf(d) !== i);
  if (dup) console.warn(`Note: two posts share the date ${dup}`);

  const HELLO = "Hi Iqbal, I read your blog and I'd like to talk about my website.";

  const shell = ({ title, desc, url, type = "website", ld, body, image = `${SITE}/assets/img/og.jpg` }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="Iqbal Hossen">
<meta name="theme-color" content="#F5F3EE">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Iqbal Hossen">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(title)}">
<meta name="twitter:description" content="${e(desc)}">
<meta name="twitter:image" content="${image}">
<link rel="alternate" type="application/rss+xml" title="Iqbal Hossen blog" href="${SITE}/blog/rss.xml">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="blog">
<a class="skip" href="#main">Skip to content</a>
<header class="header">
  <nav class="wrap nav" aria-label="Main">
    <a class="brand" href="/" aria-label="Iqbal Hossen, home"><span class="brand-mark" aria-hidden="true">i</span><span>Iqbal Hossen<small>Blog</small></span></a>
    <ul class="nav-links" id="nav-links">
      <li><a href="/#work">Work</a></li><li><a href="/#services">Services</a></li><li><a href="/#pricing">Pricing</a></li><li><a href="/blog">Blog</a></li><li><a href="/agencies">For agencies</a></li>
    </ul>
    <div class="nav-cta">
      <a class="btn btn-wa btn-sm" href="${wa(HELLO)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}<span>WhatsApp me</span></a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span></button>
    </div>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <a class="brand" href="/"><span class="brand-mark" aria-hidden="true">i</span><span>Iqbal Hossen<small>Shopify and WordPress developer</small></span></a>
      <nav aria-label="Footer"><a href="/">Home</a><a href="/#work">Work</a><a href="/#pricing">Pricing</a><a href="/blog">Blog</a><a href="/agencies">For agencies</a><a href="/#contact">Contact</a></nav>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Iqbal Hossen. All rights reserved.</span><span><a href="/blog/rss.xml">RSS</a></span></div>
  </div>
</footer>
<a class="wa-float" href="${wa(HELLO)}" target="_blank" rel="noopener" aria-label="Chat with Iqbal on WhatsApp">${WA_ICON}</a>
<script>window.WA_NUMBER="${WA}";</script>
<script src="/assets/js/main.js?v=${V}" defer></script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>
</body>
</html>
`;

  const person = { "@type": "Person", "@id": SITE + "/#person", name: "Iqbal Hossen", url: SITE + "/", jobTitle: "Shopify and WordPress Developer" };
  fs.mkdirSync(path.join(OUT, "blog"), { recursive: true });

  for (const p of posts) {
    const url = `${SITE}/blog/${p.slug}`;
    const related = posts.filter((q) => q.slug !== p.slug).slice(0, 2);
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date, author: person, publisher: person, mainEntityOfPage: url, url, image: ogOf(SITE, p.image), keywords: p.tags.join(", ") },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog" },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ] },
      ],
    };
    const body = `
<article class="post wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a></nav>
  <header class="post-head">
    <h1>${e(p.title)}</h1>
    <p class="post-lead">${e(p.description)}</p>
    <p class="post-meta">By <a href="/#about">Iqbal Hossen</a>, <time datetime="${p.date}">${fmtDate(p.date)}</time>, ${p.minutes} min read</p>
  </header>
  ${p.image ? `<figure class="post-cover"><img src="${e(p.image)}" alt="${e(p.image_alt || p.title)}" width="1200" height="630" fetchpriority="high"></figure>` : ""}
  <div class="post-body">
${md(p.body, e)}
  </div>
  <aside class="post-cta">
    <h2>Want a second pair of eyes on your site?</h2>
    <p>I'm Iqbal, a Shopify and WordPress developer. Send me your link and I'll tell you honestly what I would fix first. No obligation.</p>
    <a class="btn btn-wa" href="${wa(`Hi Iqbal, I read "${p.title}". Here is my website: `)}" target="_blank" rel="noopener">${WA_ICON} Send me your site</a>
  </aside>
  ${related.length ? `<section class="post-more"><h2>More from the blog</h2><ul>${related.map((q) => `<li><a href="/blog/${q.slug}">${e(q.title)}</a></li>`).join("")}</ul></section>` : ""}
</article>`;
    const html = shell({ title: `${p.title} | Iqbal Hossen`, desc: p.description, url, type: "article", ld, body, image: ogOf(SITE, p.image) });
    if (/[\u2013\u2014]/.test(html)) throw new Error(`Long dash found in post ${p.slug}`);
    fs.writeFileSync(path.join(OUT, "blog", `${p.slug}.html`), html);
  }

  const idxUrl = `${SITE}/blog`;
  const idxTitle = "Blog: Shopify, WordPress and small business websites | Iqbal Hossen";
  const idxDesc = "Practical notes for store owners, local businesses and agencies on Shopify, WordPress, landing pages, speed and getting more sales from a website.";
  const idxLd = { "@context": "https://schema.org", "@type": "Blog", name: "Iqbal Hossen blog", url: idxUrl, author: person, blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) };
  const idxBody = `
<section class="blog-index wrap">
  <header class="blog-head">
    <h1>Notes on websites that bring in work</h1>
    <p>Plain advice for Shopify store owners, local service businesses and agencies, from real projects. New posts every week.</p>
  </header>
  <ul class="post-list">
${posts.map((p) => `    <li><a href="/blog/${p.slug}">${p.image ? `<img class="pl-img" src="${e(p.image)}" alt="" width="1200" height="630" loading="lazy">` : ""}<span class="pl-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time>${p.tags[0] ? `, ${e(p.tags[0])}` : ""}</span><h2>${e(p.title)}</h2><p>${e(p.description)}</p><span class="visit">Read ${ARROW}</span></a></li>`).join("\n")}
  </ul>
</section>`;
  const idx = shell({ title: idxTitle, desc: idxDesc, url: idxUrl, ld: idxLd, body: idxBody });
  if (/[\u2013\u2014]/.test(idx)) throw new Error("Long dash found in blog index");
  fs.writeFileSync(path.join(OUT, "blog.html"), idx);

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Iqbal Hossen blog</title><link>${idxUrl}</link><description>${e(idxDesc)}</description><language>en</language>
${posts.map((p) => `<item><title>${e(p.title)}</title><link>${SITE}/blog/${p.slug}</link><guid>${SITE}/blog/${p.slug}</guid><pubDate>${new Date(p.date + "T06:00:00Z").toUTCString()}</pubDate><description>${e(p.description)}</description></item>`).join("\n")}
</channel></rss>
`;
  fs.writeFileSync(path.join(OUT, "blog", "rss.xml"), rss);
  return posts;
}
