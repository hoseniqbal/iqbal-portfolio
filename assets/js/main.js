(function () {
  "use strict";
  var doc = document, win = window;
  var reduce = win.matchMedia && win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = win.matchMedia && win.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Headline: split into words for a staggered reveal */
  doc.querySelectorAll(".split").forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(part)); return; }
            var w = doc.createElement("span"); w.className = "w";
            var inner = doc.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(el);
    requestAnimationFrame(function () { setTimeout(function () { el.classList.add("in"); }, 60); });
  });

  /* Header, progress bar, floating WhatsApp, parallax */
  var header = doc.querySelector(".header");
  var bar = doc.querySelector(".progress");
  var waFloat = doc.querySelector(".wa-float");
  var par = doc.querySelectorAll("[data-speed]");
  var heroImg = doc.querySelector(".arch img");
  var ticking = false;
  function frame() {
    ticking = false;
    var y = win.scrollY, h = doc.documentElement.scrollHeight - win.innerHeight;
    header.classList.toggle("scrolled", y > 8);
    if (bar) bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (waFloat) waFloat.classList.toggle("show", y > 700);
    if (reduce) return;
    if (heroImg && y < 900) heroImg.style.transform = "translateX(-50%) translateY(" + y * 0.06 + "px)";
    par.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var c = r.top + r.height / 2 - win.innerHeight / 2;
      el.style.translate = "0 " + (c * parseFloat(el.getAttribute("data-speed"))).toFixed(1) + "px";
    });
  }
  win.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  /* Mobile menu */
  var menuBtn = doc.querySelector(".menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = doc.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    doc.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { doc.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); });
    });
  }

  /* Count up numbers */
  function countUp(el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    if (isNaN(end) || reduce) return;
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * k).toFixed(dec);
      if (p < 1) requestAnimationFrame(step); else el.textContent = end.toFixed(dec);
    }
    el.textContent = (0).toFixed(dec);
    requestAnimationFrame(step);
  }

  /* Reveal on scroll */
  var items = doc.querySelectorAll(".reveal, [data-count]");
  if ("IntersectionObserver" in win) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        if (t.classList.contains("reveal")) t.classList.add("in");
        if (t.hasAttribute("data-count")) countUp(t);
        io.unobserve(t);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    doc.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }


  /* Carousel arrows (mobile) */
  var CH_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var CH_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  doc.querySelectorAll(".m-carousel").forEach(function (track) {
    var nav = doc.createElement("div");
    nav.className = "c-nav";
    nav.innerHTML = '<button class="c-btn" type="button" aria-label="Previous">' + CH_L + '</button><span class="c-count" aria-live="polite"></span><button class="c-btn" type="button" aria-label="Next">' + CH_R + '</button>';
    track.parentNode.insertBefore(nav, track.nextSibling);
    var prev = nav.children[0], count = nav.children[1], next = nav.children[2];
    function items() { return Array.prototype.filter.call(track.children, function (c) { return c.offsetParent !== null; }); }
    function idx() {
      var list = items(), x = track.scrollLeft, best = 0, d = Infinity;
      list.forEach(function (c, i) { var dd = Math.abs(c.offsetLeft - track.offsetLeft - x - parseFloat(getComputedStyle(track).paddingLeft || 0)); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function update() {
      var list = items(), i = idx(), end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (end) i = list.length - 1;
      count.textContent = list.length ? (i + 1) + " / " + list.length : "";
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = end;
    }
    function go(dir) {
      var list = items(), i = Math.min(Math.max(idx() + dir, 0), list.length - 1);
      if (list[i]) track.scrollTo({ left: list[i].offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0), behavior: reduce ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    win.addEventListener("resize", update);
    track._update = update;
    update();
  });

  /* Project filters */
  var filters = doc.querySelectorAll(".filter");
  var cards = doc.querySelectorAll(".work");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var n = 0; var g = doc.querySelector(".work-grid"); if (g) { g.scrollLeft = 0; setTimeout(function () { g._update && g._update(); }, 80); }
      cards.forEach(function (c) {
        var show = f === "all" || c.getAttribute("data-cat") === f;
        c.classList.toggle("is-hidden", !show);
        if (show) { c.classList.remove("in"); c.style.setProperty("--d", (n++ % 3) * 70 + "ms"); void c.offsetWidth; c.classList.add("in"); }
      });
    });
  });

  /* Card tilt + light follow (desktop only) */
  if (fine && !reduce) {
    cards.forEach(function (c) {
      c.addEventListener("pointermove", function (ev) {
        var r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        c.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 5).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg) translateY(-4px)";
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; });
    });
    doc.querySelectorAll(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (ev) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((ev.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((ev.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* YouTube: load player only on click */
  doc.querySelectorAll(".video[data-yt]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = doc.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + btn.getAttribute("data-yt") + "?autoplay=1&rel=0&playsinline=1";
      f.title = btn.getAttribute("aria-label") || "Video review";
      f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      btn.innerHTML = ""; btn.appendChild(f); btn.style.cursor = "default";
    }, { once: true });
  });


  /* AI workflow demo: reveal lines one by one, then loop */
  var log = doc.getElementById("ai-log");
  if (log && !reduce && "IntersectionObserver" in win) {
    var lines = log.querySelectorAll(".ln"), timer = null;
    log.classList.add("play");
    function run() {
      var i = 0;
      lines.forEach(function (l) { l.classList.remove("on"); });
      (function next() {
        if (i < lines.length) { lines[i++].classList.add("on"); timer = setTimeout(next, 750); }
        else { timer = setTimeout(run, 3500); }
      })();
    }
    new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting && !timer) run(); });
    }, { threshold: 0.3 }).observe(log);
  }

  /* Brief form to WhatsApp */
  var form = doc.getElementById("brief");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = function (n) { return (form.elements[n].value || "").trim(); };
      var name = v("name");
      if (!name) { form.elements.name.focus(); form.elements.name.style.borderColor = "#C2410C"; return; }
      var agency = form.getAttribute("data-mode") === "agency";
      var lines = agency
        ? ["Hi Iqbal, I'm " + name + (v("site") ? " from " + v("site") : "") + ". I run an agency.", "Platform: " + v("type"), "Amount of work: " + v("budget")]
        : ["Hi Iqbal, I'm " + name + ".", "I need: " + v("type"), "Budget: " + v("budget")];
      if (!agency && v("site")) lines.push("Website: " + v("site"));
      if (v("msg")) lines.push("", v("msg"));
      if (win.va) { try { win.va("event", { name: "brief_submit" }); } catch (e) {} }
      win.open("https://wa.me/" + win.WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
