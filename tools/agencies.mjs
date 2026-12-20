// Builds /agencies: the page for agency owners looking for a white-label developer.
// Called from build.mjs. Text lives here; shared numbers come from data/content.json.

export function buildAgencies({ C, SITE, WA, V, S, e, wa, host, ARROW, WA_ICON, STAR }) {
  const URL = SITE + "/agencies";
  const TITLE = "White-label Shopify and WordPress Developer for Agencies | Iqbal Hossen";
  const DESC = `Overnight white-label Shopify and WordPress development for agencies in the US, UK, EU and Australia. You send the task in your evening, it's ready by your morning. ${S.websites} sites delivered, rated ${S.rating} from ${S.reviews} reviews.`;
  const HELLO = "Hi Iqbal, I run an agency and I'd like to talk about white-label work.";
  const TRIAL = "Hi Iqbal, I'd like to send you a trial task from our agency.";

  const ico = (d) => `<div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></div>`;

  const promises = [
    ["M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M9 12l2 2 4-4", "Your brand, not mine", "I work under your agency's name. No contact with your clients unless you ask for it, no credit in the footer, and I'm happy to sign your NDA."],
    ["M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", "Work done while you sleep", "I'm in GMT+6. Send a task at the end of your day and it's built, tested and waiting for your review the next morning."],
    ["M4 5h16v10H4zM8 19h8M12 15v4", "Live sites stay safe", "Every change happens on a duplicate theme or staging site first. Nothing touches production until you approve it."],
    ["M21 12c0 4.4-4 8-9 8-1.5 0-2.9-.3-4.1-.9L3 20l1.3-3.9C3.5 14.9 3 13.5 3 12c0-4.4 4-8 9-8s9 3.6 9 8z", "No chasing for updates", "A message when I start, a message when I finish, and a short screen recording that walks you through what changed."],
  ];

  const handoff = [
    ["Shopify themes and sections", "Custom Online Store 2.0 sections, Liquid fixes, theme customisation and bug fixes.", ["Liquid", "OS 2.0", "Theme fixes"]],
    ["Ad landing pages", "Product, advertorial and campaign pages built to convert paid traffic.", ["Replo", "PageFly", "GemPages"]],
    ["Full Shopify builds", "New stores and redesigns from your designer's Figma file or a brief.", ["Figma to Shopify", "Store setup", "Apps"]],
    ["WordPress and Elementor", "Business sites, page builds, custom themes and edits your clients can manage.", ["Elementor", "Gutenberg", "PHP"]],
    ["WooCommerce", "Store fixes, checkout issues, plugin conflicts and custom features.", ["WooCommerce", "Plugins", "Payments"]],
    ["Speed, hosting and rescue", "Core Web Vitals, migrations, malware clean ups and AI-built sites moved to WordPress or Shopify.", ["Core Web Vitals", "cPanel / WHM", "Migrations"]],
  ];

  const steps = [
    ["Send one trial task", "Pick something real from your backlog: a bug, a section or a landing page. Share access or a duplicate theme."],
    ["Get a clear quote", "Within a few hours you get the price, the time it will take and any questions, before I start."],
    ["I build while you sleep", "Work happens on staging or a duplicate theme, tested on real phones and desktop."],
    ["Review and ship", "You get a short walkthrough video. Approve it, ship it to your client under your name. Not happy? You don't pay."],
  ];

  const plans = [
    { name: "Trial task", sub: "See how I work before you commit to anything.", price: "0", unit: "if you're not happy", items: ["One real task from your backlog", "Same process as paid work", "Pay only if you're happy with it", "No contract"], cta: TRIAL, btn: "Send a trial task" },
    { name: "Hourly white-label", sub: "For overflow work and one-off tasks.", price: String(C.hourly_rate), unit: "per hour", featured: true, items: ["Billed weekly with a simple time log", "Fixed quote available for defined tasks", "Small fixes usually within 24 hours", "Payoneer, Upwork or Fiverr"], cta: "Hi Iqbal, I'd like to hire you hourly for white-label work.", btn: "Start hourly" },
    { name: "Monthly hours", sub: "Reserved hours every month for agencies with steady work.", price: null, unit: "", items: ["A set number of hours reserved for you", "Priority on your tasks", "Lower hourly rate than ad hoc work", "Pause or change the plan any month"], cta: "Hi Iqbal, I'd like a quote for reserved monthly hours.", btn: "Ask for a quote" },
  ];

  const workPick = ["PHOEBÉ Kollagen", "TitanBoard®", "Nepimi Organics", "St. Clair London", "Homardo YouGlow", "The Mint Museum"];
  const works = workPick.map((n) => C.featured.find((p) => p.name === n)).filter(Boolean);
  const revPick = ["evotec", "msit_solutions", "paugra", "mcjack", "vanessa_360", "shawntyrell"];
  const revs = revPick.map((n) => C.reviews.find((r) => r.name === n)).filter(Boolean);

  const FAQ = [
    ["Will you ever contact our clients?", "No. I only talk to your team unless you ask me to join a call or a thread with your client. My name doesn't appear anywhere on the work."],
    ["Do you sign an NDA?", "Yes. Send me your NDA or contractor agreement and I'll sign it before we start."],
    ["How does the time zone work in practice?", `I'm in Bangladesh (GMT+6). For US agencies my working day is your night, so tasks sent in the evening are ready in the morning. For UK and EU agencies there is a few hours' overlap in your morning for calls.`],
    ["How do you get access to client sites?", "Staff or collaborator access on Shopify, a user account on WordPress, or a duplicate theme or staging site. I never need your client's main login."],
    ["What if something breaks?", "I work on a copy first, so the live site isn't touched until you approve. If something I built causes a problem after launch, I fix it at no cost."],
    ["How do we pay you?", "Weekly or per task through a Payoneer payment request. If you prefer platform protection, you can also hire me through Upwork or Fiverr."],
    ["Which tools does your team need to use?", "Yours. I'm used to Slack, Asana, Basecamp, GitHub and Figma, and I'll join whatever project tool your team already works in."],
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": URL + "#service", name: "White-label Shopify and WordPress development for agencies", serviceType: "White-label web development", url: URL, provider: { "@id": SITE + "/#person" }, areaServed: ["United States", "United Kingdom", "European Union", "Australia", "Canada"],
        offers: { "@type": "Offer", priceSpecification: { "@type": "UnitPriceSpecification", price: Number(C.hourly_rate), priceCurrency: "USD", unitText: "HOUR" } } },
      { "@type": "WebPage", "@id": URL + "#webpage", url: URL, name: TITLE, description: DESC, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": URL + "#service" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };

  const head = (eyebrow, title, sub) => `
    <header class="sec-head reveal">
      <span class="eyebrow">${eyebrow}</span>
      <h2>${title}</h2>
      ${sub ? `<p>${sub}</p>` : ""}
    </header>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(TITLE)}</title>
<meta name="description" content="${e(DESC)}">
<link rel="canonical" href="${URL}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="Iqbal Hossen">
<meta name="theme-color" content="#F5F3EE">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Iqbal Hossen">
<meta property="og:title" content="${e(TITLE)}">
<meta property="og:description" content="${e(DESC)}">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${SITE}/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(TITLE)}">
<meta name="twitter:description" content="${e(DESC)}">
<meta name="twitter:image" content="${SITE}/assets/img/og.jpg">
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
<body class="agencies">
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>

<header class="header">
  <nav class="wrap nav" aria-label="Main">
    <a class="brand" href="/" aria-label="Iqbal Hossen, home"><span class="brand-mark" aria-hidden="true">i</span><span>Iqbal Hossen<small>For agencies</small></span></a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#how">How it works</a></li><li><a href="#handoff">What I take on</a></li><li><a href="#work">Work</a></li><li><a href="#rates">Rates</a></li><li><a href="#faq">FAQ</a></li><li><a href="/blog">Blog</a></li><li><a href="/">Main site</a></li>
    </ul>
    <div class="nav-cta">
      <a class="btn btn-ghost btn-sm hide-m" href="#contact">Send a trial task</a>
      <a class="btn btn-wa btn-sm" href="${wa(HELLO)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}<span>WhatsApp me</span></a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span></button>
    </div>
  </nav>
</header>

<main id="main">

<section class="hero ag-hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <span class="status reveal"><span class="dot" aria-hidden="true"></span>White-label partner for agencies</span>
      <h1 class="split">Your overnight <span class="serif">Shopify and WordPress</span> developer.</h1>
      <p class="lead reveal" style="--d:300ms">I'm Iqbal Hossen. Agencies send me the tasks their team doesn't have time for, at the end of their day. By the next morning it's built, tested on staging and ready to ship to the client, under the agency's name.</p>
      <div class="hero-actions reveal" style="--d:420ms">
        <a class="btn btn-primary magnetic" href="#contact">Send a trial task ${ARROW}</a>
        <a class="btn btn-ghost" href="#how">How it works</a>
      </div>
      <div class="proof reveal" style="--d:540ms">
        <div><strong><span data-count="${parseInt(S.websites)}">${parseInt(S.websites)}</span>+</strong><span>sites delivered</span></div>
        <div><strong><span data-count="${e(S.rating)}" data-dec="1">${e(S.rating)}</span> ${STAR}</strong><span>${e(S.reviews)} client reviews</span></div>
        <div><strong>${e(S.years)}</strong><span>years building</span></div>
      </div>
    </div>
    <div class="handoff reveal" style="--d:200ms" aria-label="Example of an overnight task">
      <div class="ho-top"><span>A typical task</span><span class="ho-tz">New York · Dhaka</span></div>
      <ol>
        <li class="you"><time>6:00 pm</time><div><b>You send the task</b><span>End of your day in New York</span></div></li>
        <li class="me"><time>9:00 am</time><div><b>I start work</b><span>Morning in Dhaka, GMT+6</span></div></li>
        <li class="me"><time>3:00 pm</time><div><b>Built and tested on staging</b><span>Plus a short walkthrough video</span></div></li>
        <li class="you done"><time>7:00 am</time><div><b>Ready when you open your laptop</b><span>Next morning in New York</span></div></li>
      </ol>
      <p class="ho-foot">From London: send at 6 pm, review by 9 am.</p>
    </div>
  </div>
</section>

<section class="section tight" id="why">
  <div class="wrap">${head("Why agencies work with me", 'Extra hands that <span class="serif">don\'t create extra work.</span>', "Hiring a freelancer usually means more checking, more chasing and more risk. This is built to be the opposite.")}
    <div class="svc-grid ag-four m-carousel">${promises.map(([d, t, x], i) => `
      <article class="svc reveal" style="--d:${i * 80}ms">${ico(d)}<h3>${t}</h3><p>${x}</p></article>`).join("")}
    </div>
  </div>
</section>

<section class="section dark" id="how">
  <div class="wrap">${head("How it works", 'Start with one task. <span class="serif">Keep going if it works.</span>', "No contract, no minimum. The first task shows you exactly how I work.")}
    <ol class="process ag-process m-carousel">${steps.map(([t, x], i) => `
      <li class="step reveal" style="--d:${i * 100}ms"><h3>${t}</h3><p>${x}</p></li>`).join("")}
    </ol>
  </div>
</section>

<section class="section" id="handoff">
  <div class="wrap">${head("What you can hand off", 'The work your team <span class="serif">never has time for.</span>', "Shopify and WordPress tasks, from a one-line CSS fix to a full store build.")}
    <div class="svc-grid m-carousel">${handoff.map(([t, x, tags], i) => `
      <article class="svc reveal" style="--d:${(i % 3) * 80}ms"><h3>${t}</h3><p>${x}</p><ul>${tags.map((g) => `<li>${g}</li>`).join("")}</ul></article>`).join("")}
    </div>
  </div>
</section>

<section class="section band" id="work">
  <div class="wrap">${head("Recent work", 'Live sites <span class="serif">you can click through.</span>', `A few of the ${parseInt(S.websites)}+ sites I've delivered. The full list is on the <a href="/#work">main site</a>.`)}
    <div class="work-grid m-carousel">${works.map((p, i) => `
      <a class="work reveal" style="--d:${(i % 3) * 80}ms" href="${e(p.url)}" target="_blank" rel="noopener">
        <div class="work-shot"><div class="browser" aria-hidden="true"><i></i><i></i><i></i><em>${e(host(p.url))}</em></div>
          <img src="${e(p.image)}" alt="${e(p.name)} website by Iqbal Hossen" width="800" height="500" loading="lazy" decoding="async"></div>
        <div class="work-body">
          <div class="work-meta">${p.tags.map((t, j) => `<span class="tag${j ? " alt" : ""}">${e(t)}</span>`).join("")}</div>
          <h3>${e(p.name)}</h3>
          <p>${e(p.desc)}</p>
          <span class="visit">View live site <span class="mk">${e(p.market)}</span>${ARROW}</span>
        </div>
      </a>`).join("")}
    </div>
  </div>
</section>

<section class="section" id="reviews">
  <div class="wrap">${head("What clients say", 'Reliable, clear and <span class="serif">on time.</span>', `Real reviews from paid projects on Fiverr, where I'm rated ${e(S.rating)} from ${e(S.reviews)} reviews.`)}
    <div class="ag-reviews m-carousel">${revs.map((r, i) => `
      <figure class="rcard reveal" style="--d:${(i % 3) * 80}ms"><div class="rtop">${STAR}<span>${e(r.project)}</span></div><blockquote>“${e(r.text)}”</blockquote><figcaption><span class="avatar" aria-hidden="true">${e(r.name[0])}</span><span><b>${e(r.name)}</b><small>${e(r.country)} · Fiverr</small></span></figcaption></figure>`).join("")}
    </div>
    <div class="rev-more"><a class="btn btn-ghost" href="${e(C.fiverr)}" target="_blank" rel="noopener">Read all ${e(S.reviews)} reviews ${ARROW}</a></div>
  </div>
</section>

<section class="section band" id="rates">
  <div class="wrap">${head("Rates", 'Simple pricing, <span class="serif">no lock-in.</span>', "You know the price before any work starts. Change or stop at any time.")}
    <div class="price-grid ag-prices">${plans.map((p, i) => `
      <div class="price${p.featured ? " featured" : ""} reveal" style="--d:${i * 80}ms">${p.featured ? '<span class="badge">Most agencies start here</span>' : ""}
        <h3>${e(p.name)}</h3><p class="muted">${e(p.sub)}</p>
        ${p.price === null ? '<div class="amt amt-text">Custom</div><div class="eta">Based on your monthly hours</div>' : `<div class="amt">$<span data-count="${e(p.price)}">${e(p.price)}</span></div><div class="eta">${e(p.unit)}</div>`}
        <ul>${p.items.map((x) => `<li>${e(x)}</li>`).join("")}</ul>
        <a class="btn ${p.featured ? "btn-light" : "btn-ghost"}" href="${wa(p.cta)}" target="_blank" rel="noopener">${e(p.btn)} ${ARROW}</a>
      </div>`).join("")}
    </div>
    <p class="price-note">Your tools, not mine: Slack, Asana, Basecamp, GitHub, Figma or whatever your team already uses.</p>
  </div>
</section>

<section class="section" id="faq">
  <div class="wrap faq-wrap">${head("FAQ", 'Questions agencies <span class="serif">usually ask.</span>', `Anything else? Ask me on <a href="${wa("Hi Iqbal, I have a question about white-label work.")}" target="_blank" rel="noopener">WhatsApp</a>.`)}
    <div class="faq-list reveal">${FAQ.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join("")}</div>
  </div>
</section>

<section class="section tight" id="contact">
  <div class="wrap">
    <div class="contact reveal">
      <div class="contact-copy">
        <span class="eyebrow">Let's try one task</span>
        <h2>Send me something <span class="serif">from your backlog.</span></h2>
        <p class="lead">Tell me about your agency and the task. I'll reply with a quote and a delivery time, usually within a few hours.</p>
        <div class="contact-links">
          <a href="${wa(HELLO)}" target="_blank" rel="noopener"><b>WhatsApp</b><span>${e(C.whatsapp_display)} ↗</span></a>
          ${C.email ? `<a href="mailto:${e(C.email)}"><b>Email</b><span>${e(C.email)} ↗</span></a>` : ""}
          <a href="https://www.linkedin.com/in/iqbal138" target="_blank" rel="noopener"><b>LinkedIn</b><span>linkedin.com/in/iqbal138 ↗</span></a>
          <a href="${e(C.upwork)}" target="_blank" rel="noopener"><b>Upwork</b><span>Hire with Upwork protection ↗</span></a>
          <a href="${e(C.fiverr)}" target="_blank" rel="noopener"><b>Fiverr</b><span>Level 2 · ${e(S.rating)}★ (${e(S.reviews)}) ↗</span></a>
        </div>
      </div>
      <form class="form" id="brief" data-mode="agency" novalidate>
        <h3>Agency brief</h3>
        <p>Fill this in and WhatsApp opens with your message ready to send.</p>
        <div class="field-row">
          <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="f-site">Agency website</label><input id="f-site" name="site" placeholder="youragency.com" inputmode="url"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="f-type">Platform</label><select id="f-type" name="type"><option>Shopify</option><option>WordPress</option><option>WooCommerce</option><option>Both / mixed</option></select></div>
          <div class="field"><label for="f-budget">How much work?</label><select id="f-budget" name="budget"><option>One trial task</option><option>A few tasks a month</option><option>Ongoing, every week</option><option>Not sure yet</option></select></div>
        </div>
        <div class="field"><label for="f-msg">The task</label><textarea id="f-msg" name="msg" placeholder="What needs doing, on which site, and by when?"></textarea></div>
        <button class="btn btn-wa" type="submit">${WA_ICON} Send on WhatsApp</button>
        <small>Your details go straight to my WhatsApp. NDA available on request.</small>
      </form>
    </div>
  </div>
</section>

</main>

<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <a class="brand" href="/"><span class="brand-mark" aria-hidden="true">i</span><span>Iqbal Hossen<small>White-label Shopify · WordPress</small></span></a>
      <nav aria-label="Footer"><a href="/">Main site</a><a href="#how">How it works</a><a href="#work">Work</a><a href="#rates">Rates</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Iqbal Hossen. All rights reserved.</span><span>Screenshots show live client websites.</span></div>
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
}
