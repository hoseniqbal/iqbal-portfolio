"""Draws the blog illustrations as SVG (assets/blog/*.svg).
Run: python3 tools/covers.py  then  node tools/covers-raster.mjs
Brand: paper #F5F3EE, ink #111417, accent #0F6B5C, soft #E3EFEB, gold #C9902B.
"""
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "blog")
os.makedirs(OUT, exist_ok=True)

PAPER, PAPER2, CARD = "#F5F3EE", "#EDEAE2", "#FFFFFF"
INK, INK2, MUTED, LINE = "#111417", "#2A2F34", "#8A9198", "#E1DDD3"
ACC, ACC2, SOFT, GOLD, RED = "#0F6B5C", "#0B5246", "#E3EFEB", "#C9902B", "#C4553D"
FONT = "DM Sans, Fira Sans, sans-serif"
W, H = 1200, 630


def svg(body, w=W, h=H, bg=PAPER):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%">'
            f'<feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#111417" flood-opacity=".13"/></filter></defs>'
            f'<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>')


def blob(cx, cy, r, color=SOFT, op=1):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color}" opacity="{op}"/>'


def rect(x, y, w, h, fill=CARD, r=10, stroke=None, op=1, extra=""):
    s = f' stroke="{stroke}" stroke-width="2"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{s} opacity="{op}" {extra}/>'


def text(x, y, t, size=18, fill=INK, weight=600, anchor="start"):
    return f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{t}</text>'


def lines(x, y, widths, gap=16, h=8, color=LINE):
    return "".join(rect(x, y + i * gap, w, h, color, h / 2) for i, w in enumerate(widths))


def stars(x, y, n=5, size=18, color=GOLD):
    out = ""
    for i in range(n):
        cx = x + i * (size + 6) + size / 2
        cy = y + size / 2
        pts = []
        import math
        for k in range(10):
            rr = size / 2 if k % 2 == 0 else size / 4.6
            a = math.pi / 2 + k * math.pi / 5
            pts.append(f"{cx + rr * math.cos(a):.1f},{cy - rr * math.sin(a):.1f}")
        out += f'<polygon points="{" ".join(pts)}" fill="{color}"/>'
    return out


def check(cx, cy, r=14, bg=ACC):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{bg}"/>'
            f'<path d="M{cx - r * .42} {cy} l{r * .3} {r * .32} l{r * .55} -{r * .62}" fill="none" stroke="#fff" stroke-width="{r * .2:.1f}" stroke-linecap="round" stroke-linejoin="round"/>')


def cross(cx, cy, r=14, bg=RED):
    d = r * .38
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{bg}"/>'
            f'<path d="M{cx - d} {cy - d} L{cx + d} {cy + d} M{cx + d} {cy - d} L{cx - d} {cy + d}" stroke="#fff" stroke-width="{r * .2:.1f}" stroke-linecap="round"/>')


def button(x, y, w, h, label, fill=ACC, color="#fff", size=17):
    return rect(x, y, w, h, fill, h / 2) + text(x + w / 2, y + h / 2 + size * .36, label, size, color, 700, "middle")


def phone(x, y, inner, w=230, h=460):
    return (f'<g filter="url(#sh)">{rect(x, y, w, h, INK, 34)}</g>'
            + rect(x + 10, y + 10, w - 20, h - 20, CARD, 26)
            + rect(x + w / 2 - 34, y + 20, 68, 8, PAPER2, 4)
            + f'<g transform="translate({x + 22},{y + 44})">{inner}</g>')


def browser(x, y, w, h, inner, label=None):
    out = f'<g filter="url(#sh)">{rect(x, y, w, h, CARD, 14)}</g>'
    out += f'<path d="M{x} {y + 14} a14 14 0 0 1 14 -14 h{w - 28} a14 14 0 0 1 14 14 v26 h-{w} z" fill="{PAPER2}"/>'
    for i, c in enumerate(["#E3A29A", "#E8CB8E", "#A9CFC0"]):
        out += f'<circle cx="{x + 22 + i * 18}" cy="{y + 20}" r="5.5" fill="{c}"/>'
    out += rect(x + 90, y + 11, min(w - 120, 280), 18, CARD, 9)
    if label:
        out += text(x + 102, y + 25, label, 12, MUTED, 600)
    out += f'<g transform="translate({x},{y + 40})">{inner}</g>'
    return out


def arrow(x1, y1, x2, y2, color=ACC, wdt=4, curve=0):
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2 - curve
    import math
    a = math.atan2(y2 - my, x2 - mx)
    hx1, hy1 = x2 - 16 * math.cos(a - .45), y2 - 16 * math.sin(a - .45)
    hx2, hy2 = x2 - 16 * math.cos(a + .45), y2 - 16 * math.sin(a + .45)
    return (f'<path d="M{x1} {y1} Q{mx} {my} {x2} {y2}" fill="none" stroke="{color}" stroke-width="{wdt}" stroke-linecap="round" stroke-dasharray="2 12"/>'
            f'<path d="M{hx1:.1f} {hy1:.1f} L{x2} {y2} L{hx2:.1f} {hy2:.1f}" fill="none" stroke="{color}" stroke-width="{wdt}" stroke-linecap="round" stroke-linejoin="round"/>')


def wrench(x, y, s=1, color=GOLD):
    return (f'<g transform="translate({x},{y}) scale({s}) rotate(-45)">'
            f'<rect x="-9" y="0" width="18" height="110" rx="9" fill="{color}"/>'
            f'<path d="M-30 -10 a32 32 0 1 0 60 0 l-14 0 l0 18 l-32 0 l0 -18 z" fill="{color}"/></g>')


def photo(x, y, w, h, r=10):
    return (rect(x, y, w, h, "#CFE1D9", r)
            + f'<path d="M{x} {y + h - r} L{x + w * .35} {y + h * .45} L{x + w * .6} {y + h * .75} L{x + w * .78} {y + h * .55} L{x + w} {y + h * .8} L{x + w} {y + h - r} a{r} {r} 0 0 1 -{r} {r} H{x + r} a{r} {r} 0 0 1 -{r} -{r} z" fill="#9CC3B4"/>'
            + f'<circle cx="{x + w * .75}" cy="{y + h * .3}" r="{min(w, h) * .1}" fill="#F3D9A4"/>')


def save(name, content):
    with open(os.path.join(OUT, name + ".svg"), "w") as f:
        f.write(content)


# 1 landing page vs product page
pp = photo(0, 0, 186, 150) + lines(0, 166, [150, 90]) + rect(0, 210, 186, 34, PAPER2, 17)
lp = (text(0, 22, "Sleep through", 20, INK, 700) + text(0, 46, "the night.", 20, INK, 700)
      + stars(0, 60, size=15) 
      + photo(0, 90, 186, 96) + lines(0, 200, [176, 150, 120], 14, 7)
      + button(0, 250, 186, 40, "Add to cart", size=15) + rect(0, 302, 186, 52, SOFT, 10)
      + check(20, 328, 10) + lines(40, 318, [120, 90], 14, 7, "#BFD8CF"))
save("landing-page", svg(
    blob(980, 120, 220) + blob(160, 560, 160, "#EDE3CC", .7)
    + phone(150, 95, pp) + cross(358, 120, 22)
    + arrow(420, 330, 720, 330, curve=60)
    + phone(790, 70, lp) + check(1000, 95, 22)))

# 2 local business mobile checklist
ph = (photo(0, 0, 186, 110) + text(0, 136, "Ridgeline Roofing", 15, INK, 700) + stars(0, 146, size=13)
      + lines(0, 176, [180, 150, 160], 14, 7) + button(0, 230, 186, 46, "Call now", size=17)
      + button(0, 286, 186, 40, "Get a free quote", PAPER2, INK, 14) + rect(0, 340, 186, 30, SOFT, 8))
items = ["Tap-to-call number", "One clear next step", "Loads fast", "Google reviews shown", "Service area listed"]
card = f'<g filter="url(#sh)">{rect(620, 130, 420, 380, CARD, 20)}</g>'
for i, t in enumerate(items):
    card += check(668, 186 + i * 66, 16) + text(698, 193 + i * 66, t, 22, INK2, 600)
save("local-mobile", svg(blob(1040, 110, 190) + blob(220, 560, 180, "#EDE3CC", .7)
                         + phone(260, 85, ph) + card))

# 3 white-label agencies
code = "".join(rect(30 + (i % 3) * 18, 26 + i * 26, w, 10, c, 5) for i, (w, c) in enumerate(
    [(160, ACC), (240, LINE), (200, LINE), (120, GOLD), (260, LINE), (180, LINE), (140, ACC), (220, LINE)]))
moon = f'<circle cx="0" cy="0" r="46" fill="{GOLD}"/><circle cx="20" cy="-14" r="40" fill="{PAPER}"/>'
save("white-label", svg(
    blob(960, 470, 230) + blob(200, 120, 150, "#EDE3CC", .7)
    + browser(140, 140, 460, 330, code, "staging.client-store.com")
    + f'<g transform="translate(640,118)">{moon}</g>'
    + f'<g filter="url(#sh)">{rect(680, 170, 380, 300, CARD, 20)}</g>'
    + text(712, 222, "Morning handover", 22, INK, 700)
    + check(726, 270, 15) + text(754, 277, "Task built on staging", 18, INK2, 500)
    + check(726, 320, 15) + text(754, 327, "Tested on real phones", 18, INK2, 500)
    + check(726, 370, 15) + text(754, 377, "Walkthrough video sent", 18, INK2, 500)
    + button(712, 410, 200, 40, "Ship to client", size=16)))

# 4 Shopify speed
import math
g = ""
cx, cy, r = 0, 0, 150
for i, c in enumerate([RED, GOLD, ACC]):
    a0, a1 = math.pi * (1 - i / 3), math.pi * (1 - (i + 1) / 3)
    g += (f'<path d="M{cx + r * math.cos(a0):.1f} {cy - r * math.sin(a0):.1f} A{r} {r} 0 0 1 {cx + r * math.cos(a1):.1f} {cy - r * math.sin(a1):.1f}" '
          f'fill="none" stroke="{c}" stroke-width="30"/>')
na = math.pi * .2
g += f'<line x1="0" y1="0" x2="{118 * math.cos(na):.1f}" y2="{-118 * math.sin(na):.1f}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><circle r="16" fill="{INK}"/>'
g += text(0, 70, "92", 56, INK, 700, "middle") + text(0, 100, "mobile score", 18, MUTED, 600, "middle")
imgs = "".join(photo(0, i * 120, 150 - i * 40, 96 - i * 22) for i in range(3))
save("shopify-speed", svg(blob(260, 480, 230) + blob(1000, 130, 170, "#EDE3CC", .7)
                          + f'<g filter="url(#sh)">{rect(150, 130, 440, 380, CARD, 24)}</g>'
                          + f'<g transform="translate(370,330)">{g}</g>'
                          + f'<g transform="translate(720,150)">{imgs}</g>'
                          + arrow(900, 200, 900, 430, GOLD, 4, 0) + text(930, 330, "Lighter images", 22, INK2, 600)))

# 5 Wix vs WordPress
def site_card(x, label, good):
    c = f'<g filter="url(#sh)">{rect(x, 140, 330, 370, CARD, 22)}</g>' + text(x + 165, 190, label, 26, INK, 700, "middle")
    c += photo(x + 30, 214, 270, 110)
    rows = ["Own your site", "Add features later", "Move hosts freely"] if good else ["Quick to start", "Simple editor", "Monthly plan"]
    for i, t in enumerate(rows):
        c += check(x + 48, 362 + i * 44, 13, ACC if good else GOLD) + text(x + 72, 369 + i * 44, t, 18, INK2, 500)
    return c
save("wix-vs-wordpress", svg(blob(600, 330, 240, "#EDE3CC", .6)
                             + site_card(170, "Site builder", False) + site_card(700, "WordPress", True)
                             + f'<circle cx="600" cy="325" r="38" fill="{INK}"/>' + text(600, 335, "vs", 26, "#fff", 700, "middle")))

# 6 developer brief
doc = (text(30, 40, "Task brief", 24, INK, 700) + lines(30, 62, [220, 180])
       + "".join(rect(30, 110 + i * 44, 22, 22, SOFT, 6) + check(41, 121 + i * 44, 9) + rect(66, 117 + i * 44, w, 9, LINE, 4)
                 for i, w in enumerate([210, 170, 230, 150]))
       + rect(30, 300, 270, 64, PAPER2, 12) + photo(42, 310, 70, 44, 6) + lines(126, 318, [140, 100], 14, 7))
save("dev-brief", svg(blob(1000, 470, 220) + blob(170, 120, 150, "#EDE3CC", .7)
                      + f'<g filter="url(#sh)">{rect(160, 110, 340, 410, CARD, 20)}</g>'
                      + f'<g transform="translate(160,110)">{doc}</g>'
                      + arrow(530, 315, 700, 315, curve=40)
                      + browser(730, 170, 340, 290, code)))

# 7 product page trust
truck = (f'<g transform="translate(0,0)">{rect(0, 8, 34, 22, ACC, 4)}{rect(34, 14, 16, 16, ACC, 3)}'
         f'<circle cx="10" cy="32" r="5" fill="{INK}"/><circle cx="40" cy="32" r="5" fill="{INK}"/></g>')
shield = f'<path d="M20 0 l20 7 v12 c0 12 -9 20 -20 25 c-11 -5 -20 -13 -20 -25 v-12 z" fill="{ACC}"/>'
pg = (photo(0, 0, 186, 130) + text(0, 156, "Linen Shirt", 16, INK, 700) + text(0, 180, "$64", 18, INK, 700)
      + stars(52, 166, size=13) + button(0, 196, 186, 42, "Add to cart", size=15)
      + f'<g transform="translate(0,252)">{truck}</g>' + rect(62, 262, 110, 8, LINE, 4) + rect(62, 276, 80, 8, LINE, 4)
      + f'<g transform="translate(2,306)">{shield}</g>' + rect(62, 318, 100, 8, LINE, 4) + rect(62, 332, 70, 8, LINE, 4))
bubbles = ""
for i, (bx, by) in enumerate([(700, 140), (780, 300), (690, 440)]):
    bubbles += f'<g filter="url(#sh)">{rect(bx, by, 300, 104, CARD, 18)}</g>' + stars(bx + 24, by + 22, size=16) + lines(bx + 24, by + 54, [240, 180], 16, 8)
save("product-page-trust", svg(blob(300, 470, 230) + blob(1020, 110, 150, "#EDE3CC", .7) + phone(290, 80, pg) + bubbles))

# 8 Google reviews
big = f'<g filter="url(#sh)">{rect(150, 150, 400, 330, CARD, 24)}</g>' + text(350, 250, "4.9", 96, INK, 700, "middle") + stars(222, 280, size=34) + text(350, 370, "on Google", 22, MUTED, 600, "middle") + button(240, 400, 220, 46, "Leave a review", size=17)
site = (text(0, 22, "What customers say", 15, INK, 700) + "".join(
    rect(0, 40 + i * 92, 186, 80, SOFT, 12) + stars(14, 52 + i * 92, size=12) + lines(14, 76 + i * 92, [150, 110], 14, 7, "#BFD8CF") for i in range(3))
    + button(0, 330, 186, 40, "Call now", size=15))
save("google-reviews", svg(blob(980, 470, 210) + blob(200, 110, 150, "#EDE3CC", .7) + big + arrow(580, 315, 760, 315, curve=50) + phone(800, 85, site)))

# 9 duplicate theme workflow
live = text(40, 46, "Live theme", 22, INK, 700) + photo(40, 70, 300, 120) + lines(40, 206, [260, 200], 16, 9) + check(320, 40, 15)
copy = text(40, 46, "Copy (work here)", 22, INK, 700) + photo(40, 70, 300, 120) + lines(40, 206, [260, 200], 16, 9)
save("duplicate-theme", svg(blob(600, 330, 260, "#EDE3CC", .5)
                            + browser(110, 160, 380, 300, live, "store.com")
                            + browser(710, 160, 380, 300, copy, "preview link") + wrench(1090, 150, .6)
                            + arrow(700, 520, 500, 520, ACC, 4, -40) + text(600, 590, "Publish after approval", 20, ACC, 700, "middle")))

# 10 bundles
def box(x, y, s, label, fill):
    return (f'<g filter="url(#sh)">{rect(x, y, s, s, fill, 16)}</g>'
            + rect(x + s / 2 - 9, y, 18, s, "#ffffff", 0, op=.35) + text(x + s / 2, y + s + 34, label, 20, INK2, 700, "middle"))
tag = (f'<g transform="translate(830,140) rotate(8)"><g filter="url(#sh)"><path d="M0 0 h220 l40 50 l-40 50 h-220 z" fill="{GOLD}"/></g>'
       f'<circle cx="222" cy="50" r="9" fill="{PAPER}"/>' + text(100, 44, "Buy 2", 26, "#fff", 700, "middle") + text(100, 76, "save 15%", 22, "#fff", 600, "middle") + "</g>")
save("bundles", svg(blob(560, 360, 250) + box(180, 260, 150, "1 pack", "#CFE1D9")
                    + box(400, 230, 180, "2 pack", "#9CC3B4") + box(650, 190, 220, "3 pack", ACC) + tag))

# 11 website cost
wire = text(30, 44, "5 page website", 22, INK, 700) + "".join(
    rect(30, 70 + i * 54, 300, 40, PAPER2 if i else SOFT, 10) + text(48, 96 + i * 54, t, 16, INK2, 600)
    for i, t in enumerate(["Home", "Services", "About", "Reviews", "Contact"]))
ptag = (f'<g transform="translate(720,190) rotate(-10)"><g filter="url(#sh)"><path d="M60 0 h240 a16 16 0 0 1 16 16 v168 a16 16 0 0 1 -16 16 h-240 l-60 -100 z" fill="{CARD}"/></g>'
        f'<circle cx="62" cy="100" r="12" fill="{PAPER2}"/>' + text(190, 92, "What you", 28, INK, 700, "middle") + text(190, 128, "pay for", 28, ACC, 700, "middle") + "</g>")
save("website-cost", svg(blob(1000, 470, 210) + blob(160, 130, 150, "#EDE3CC", .7)
                         + f'<g filter="url(#sh)">{rect(150, 120, 360, 390, CARD, 22)}</g>' + f'<g transform="translate(150,120)">{wire}</g>' + ptag))

# 12 AI builder migration
spark = f'<path d="M0 -40 C6 -8 8 -6 40 0 C8 6 6 8 0 40 C-6 8 -8 6 -40 0 C-8 -6 -6 -8 0 -40 z" fill="{GOLD}"/>'
ai = photo(30, 20, 280, 110) + lines(30, 146, [240, 180, 200], 16, 9, "#E8DCC4")
stack = "".join(rect(30, 20 + i * 52, 280, 40, c, 10) for i, c in enumerate([SOFT, "#CFE1D9", "#9CC3B4", ACC])) + check(290, 230, 16)
save("ai-migration", svg(blob(600, 320, 250, "#EDE3CC", .5)
                         + browser(110, 160, 340, 300, ai, "ai-built-site") + f'<g transform="translate(440,160)">{spark}</g>'
                         + arrow(480, 310, 700, 310, curve=50)
                         + browser(740, 160, 340, 300, stack, "your new site")))

# inline: before and after on a phone
before = photo(0, 0, 186, 230) + lines(0, 248, [170, 140, 160, 120], 14, 7) + text(0, 346, "Call: 555 0142", 11, MUTED, 500)
after = photo(0, 0, 186, 100) + text(0, 126, "Roof leak? We fix it fast.", 13, INK, 700) + stars(0, 138, size=12) + button(0, 166, 186, 46, "Call now", size=17) + button(0, 222, 186, 38, "Free quote", PAPER2, INK, 14) + lines(0, 274, [170, 140], 14, 7)
save("local-before-after", svg(text(305, 70, "Before", 30, RED, 700, "middle") + text(895, 70, "After", 30, ACC, 700, "middle")
                               + phone(190, 100, before) + phone(780, 100, after) + arrow(470, 330, 730, 330, curve=40), 1200, 600))
print("svgs written to", OUT)


# ---- reusable layouts for the daily posts ----
def checklist_scene(name, heading, items, phone_inner, flip=False, blob_color=SOFT):
    px, cx = (790, 150) if flip else (230, 590)
    card = f'<g filter="url(#sh)">{rect(cx, 130, 450, 70 + 62 * len(items), CARD, 20)}</g>' + text(cx + 34, 180, heading, 24, INK, 700)
    for i, t in enumerate(items):
        card += check(cx + 50, 226 + i * 62, 15) + text(cx + 78, 233 + i * 62, t, 20, INK2, 600)
    save(name, svg(blob(1000 if not flip else 200, 120, 200, blob_color) + blob(200 if not flip else 1000, 540, 170, "#EDE3CC", .7) + phone(px, 85, phone_inner) + card))


def window_scene(name, left_label, left_inner, right_label, right_inner, badge=None):
    out = blob(600, 330, 250, "#EDE3CC", .5) + browser(110, 160, 380, 300, left_inner, left_label) + arrow(500, 310, 700, 310, curve=50) + browser(710, 160, 380, 300, right_inner, right_label)
    if badge:
        out += badge
    save(name, svg(out))


# abandoned cart
cart_inner = (text(0, 22, "You left this behind", 15, INK, 700) + photo(0, 36, 186, 110) + text(0, 172, "Linen Shirt, $64", 14, INK2, 600)
              + button(0, 190, 186, 42, "Return to cart", size=15) + lines(0, 248, [170, 130], 14, 7))
checklist_scene("abandoned-cart", "Recovery emails", ["1 hour: friendly reminder", "1 day: answer doubts", "3 days: last nudge", "Stop when they buy"], cart_inner)

# quote form
form_inner = (text(0, 22, "Get a free quote", 16, INK, 700) + "".join(rect(0, 40 + i * 50, 186, 38, PAPER2, 8) for i in range(4))
              + button(0, 250, 186, 44, "Send request", size=15) + text(0, 320, "We reply within 2 hours", 11, MUTED, 600))
checklist_scene("quote-form", "Forms people finish", ["4 fields or fewer", "Photo upload optional", "Clear reply time", "Works on phones"], form_inner, flip=True)

# outsource vs hire
def scale_scene():
    beam = f'<g transform="translate(600,250) rotate(-6)">{rect(-300, -6, 600, 12, INK, 6)}</g>'
    left = f'<g filter="url(#sh)">{rect(190, 300, 260, 180, CARD, 18)}</g>' + text(320, 360, "Hire in-house", 22, INK, 700, "middle") + lines(230, 388, [180, 140], 18, 9)
    right = f'<g filter="url(#sh)">{rect(750, 260, 260, 180, CARD, 18)}</g>' + text(880, 320, "Outsource", 22, ACC, 700, "middle") + lines(790, 348, [180, 140], 18, 9, "#BFD8CF")
    post = rect(592, 250, 16, 280, INK2, 6) + rect(520, 520, 160, 16, INK2, 8)
    save("outsource-vs-hire", svg(blob(600, 330, 260, SOFT, .8) + post + beam + left + right))
scale_scene()

# google business profile
gbp_inner = (rect(0, 0, 186, 90, "#CFE1D9", 10) + f'<circle cx="93" cy="45" r="18" fill="{RED}"/><circle cx="93" cy="42" r="7" fill="#fff"/>'
             + text(0, 118, "Ridgeline Roofing", 15, INK, 700) + stars(0, 128, size=13) + text(0, 166, "Roofer, Omaha", 12, MUTED, 600)
             + button(0, 180, 88, 38, "Call", size=14) + button(98, 180, 88, 38, "Route", PAPER2, INK, 14) + lines(0, 236, [170, 140, 150], 14, 7))
checklist_scene("google-business-profile", "Profile essentials", ["Right category", "Service area set", "Hours and phone", "Real job photos", "Weekly updates"], gbp_inner)

# shipping and returns
pol_inner = (text(0, 22, "Shipping and returns", 15, INK, 700) + f'<g transform="translate(0,40)">{rect(0, 8, 34, 22, ACC, 4)}{rect(34, 14, 16, 16, ACC, 3)}<circle cx="10" cy="32" r="5" fill="{INK}"/><circle cx="40" cy="32" r="5" fill="{INK}"/></g>'
             + lines(62, 48, [110, 80], 14, 7) + rect(0, 100, 186, 70, SOFT, 10) + lines(14, 116, [150, 120, 130], 14, 7, "#BFD8CF") + rect(0, 184, 186, 70, PAPER2, 10) + lines(14, 200, [150, 110], 14, 7))
checklist_scene("shipping-returns", "Answer before they ask", ["Delivery times by region", "Costs in a simple table", "How to return, in steps", "Who pays return postage"], pol_inner, flip=True)

# wordpress maintenance
maint = "".join(rect(40, 30 + i * 52, 300, 40, PAPER2, 10) + check(318, 50 + i * 52, 12) + rect(56, 46 + i * 52, w, 9, LINE, 4) for i, w in enumerate([150, 190, 130, 170]))
backup = f'<g transform="translate(150,40)"><path d="M0 60 a40 40 0 1 1 10 26" fill="none" stroke="{ACC}" stroke-width="12" stroke-linecap="round"/><path d="M-14 50 L2 70 L18 52" fill="none" stroke="{ACC}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>'
window_scene("wordpress-maintenance", "yoursite.com/wp-admin", maint, "backup saved", backup + text(190, 200, "Daily backup", 22, INK, 700, "middle") + lines(90, 222, [200, 150], 16, 9),
             badge=wrench(1090, 150, .6))

# product photos
cam = (f'<g transform="translate(520,230)"><g filter="url(#sh)">{rect(0, 30, 200, 130, INK, 22)}</g>{rect(60, 12, 80, 30, INK, 8)}'
       f'<circle cx="100" cy="95" r="44" fill="{INK2}"/><circle cx="100" cy="95" r="30" fill="#9CC3B4"/><circle cx="160" cy="58" r="7" fill="{GOLD}"/></g>')
shots = "".join(f'<g filter="url(#sh)">{rect(x, y, 190, 150, CARD, 14)}</g>' + photo(x + 12, y + 12, 166, 126, 8) for x, y in [(150, 120), (150, 330), (860, 140), (860, 350)])
save("product-photos", svg(blob(600, 330, 230, SOFT) + shots + cam))

# contact form local quote reuse handled above; white-label pricing
def price_cards():
    out = blob(600, 330, 260, "#EDE3CC", .5)
    for i, (t, sub, c) in enumerate([("Hourly", "small fixes", PAPER2), ("Fixed quote", "defined tasks", SOFT), ("Monthly hours", "steady work", "#CFE1D9")]):
        x = 140 + i * 320
        out += f'<g filter="url(#sh)">{rect(x, 150 + (0 if i != 1 else -30), 280, 340, CARD, 22)}</g>'
        y = 150 + (0 if i != 1 else -30)
        out += rect(x + 30, y + 30, 220, 90, c, 14) + text(x + 140, y + 84, "$", 40, ACC if i == 1 else INK2, 700, "middle")
        out += text(x + 140, y + 165, t, 24, INK, 700, "middle") + text(x + 140, y + 195, sub, 17, MUTED, 600, "middle")
        out += lines(x + 50, y + 230, [180, 150, 160], 18, 9)
    save("white-label-pricing", svg(out))
price_cards()

# shopify seo
serp = "".join(rect(30, 24 + i * 82, 120, 10, "#9CC3B4", 5) + rect(30, 42 + i * 82, 260, 14, ACC if i == 0 else INK2, 7, op=1 if i == 0 else .35) + lines(30, 64 + i * 82, [280, 220], 13, 7) for i in range(3))
mag = f'<g transform="translate(1000,150)"><circle r="46" fill="none" stroke="{GOLD}" stroke-width="14"/><line x1="34" y1="34" x2="80" y2="80" stroke="{GOLD}" stroke-width="16" stroke-linecap="round"/></g>'
coll = text(30, 40, "Collection: Linen Shirts", 18, INK, 700) + "".join(photo(30 + (i % 3) * 104, 60 + (i // 3) * 104, 92, 92, 8) for i in range(6))
window_scene("shopify-seo", "google.com/search", serp, "store.com/collections/linen", coll, badge=mag)

# hacked wordpress
warn = f'<g transform="translate(190,60)"><path d="M0 -50 L56 50 H-56 Z" fill="{RED}"/><rect x="-6" y="-18" width="12" height="40" rx="6" fill="#fff"/><circle cx="0" cy="36" r="7" fill="#fff"/></g>' + lines(80, 140, [220, 180, 200], 18, 9)
clean = f'<g transform="translate(190,70)"><path d="M0 -50 l46 16 v28 c0 28 -20 46 -46 58 c-26 -12 -46 -30 -46 -58 v-28 z" fill="{ACC}"/><path d="M-18 4 l12 13 l26 -28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>' + lines(80, 150, [220, 180, 200], 18, 9, "#BFD8CF")
window_scene("hacked-wordpress", "yoursite.com", warn, "yoursite.com (cleaned)", clean)

# service pages
svc = (text(0, 22, "Our services", 15, INK, 700) + "".join(rect(0, 38 + i * 56, 186, 46, SOFT if i % 2 == 0 else PAPER2, 10) + rect(14, 56 + i * 56, 110, 9, INK2, 4, op=.6) + text(170, 66 + i * 56, "›", 20, ACC, 700, "end") for i in range(5)))
checklist_scene("service-pages", "One page per service", ["Matches what people search", "Own photos and prices", "Clear call to action", "Linked from the menu"], svc)
# emergency call-out page
em = (rect(-12, -14, 210, 190, INK2, 14) + f'<circle cx="160" cy="24" r="15" fill="{GOLD}"/><circle cx="153" cy="19" r="13" fill="{INK2}"/>'
      + text(4, 46, "Burst pipe?", 21, "#fff", 700) + text(4, 72, "We answer until 11pm", 13, "#CFE1D9", 600)
      + button(4, 96, 178, 50, "Call now", GOLD, INK, 18)
      + "".join(check(14, 206 + i * 38, 11) + rect(36, 201 + i * 38, w, 10, LINE, 5) for i, w in enumerate([130, 100, 140]))
      + rect(0, 312, 186, 56, SOFT, 10) + lines(14, 328, [150, 110], 14, 7, "#BFD8CF"))
checklist_scene("emergency-page", "Answered before they dial", ["Problems you handle", "Area you cover", "Hours you really answer", "Call-out fee explained", "What to do while waiting"], em)

# traffic but no sales
def funnel_scene():
    rows = [("Visits", 560, "#CFE1D9", INK), ("Added to cart", 420, "#9CC3B4", INK), ("Reached checkout", 300, ACC, "#fff"), ("Orders", 130, GOLD, "#fff")]
    inner = "".join(rect(350 - w / 2, 34 + i * 86, w, 62, c, 14) + text(350, 72 + i * 86, t, 21, tc, 700, "middle") for i, (t, w, c, tc) in enumerate(rows))
    drops = "".join(f'<path d="M{x} {y} c-9 13 -13 19 -13 26 a13 13 0 0 0 26 0 c0 -7 -4 -13 -13 -26 z" fill="{RED}" opacity="{o}"/>' for x, y, o in [(640, 372, 1), (672, 404, .7), (636, 428, .45)])
    note = f'<g filter="url(#sh)">{rect(850, 330, 250, 120, CARD, 18)}</g>' + cross(884, 368, 15) + text(912, 375, "The leak", 22, INK, 700) + lines(884, 402, [180, 130], 16, 8)
    save("traffic-no-sales", svg(blob(1000, 160, 200) + blob(150, 540, 170, "#EDE3CC", .7)
                                 + browser(90, 90, 700, 440, inner, "store analytics") + drops + arrow(845, 390, 695, 390, RED, 4, 0) + note))
funnel_scene()
print("daily scenes done")
