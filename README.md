# Global Stack Digital

**Your 24/7 Digital Growth Buddy**

Global Stack Digital is your all-in-one agency for Marketing, Quality Assurance, and Product Growth — helping ambitious brands scale smarter from Ahmedabad to everywhere.

🌐 [globalstackdigital.github.io/globalstackdigital](https://globalstackdigital.github.io/globalstackdigital/)
📧 globalstackdigital@gmail.com
📍 Ahmedabad, Gujarat, India — Serving clients globally

---

## Services

**Marketing** — SEO, Social Media, Paid Ads, Email Campaigns, Content Marketing

**Quality Assurance** — Manual Testing, Automation, App Testing, Performance QA, Bug Reporting

**Product Growth** — Growth Strategy, Analytics, User Research, A/B Testing, Funnel Optimization

**Full Stack Bundle** — All three services combined

---

## Why Global Stack Digital

- ⚡ Speed & Agility — startup speed, no bureaucracy
- 🎯 Result-Oriented — every strategy tied to measurable business goals
- 🤝 True Partnership — we embed in your team, not just a vendor
- 🌍 Global Perspective, Local Roots — world-class thinking on every project

---

## Connect

- ✉️ Email: globalstackdigital@gmail.com
- 🔗 LinkedIn: https://www.linkedin.com/in/global-stack-digital-107208406/
- 𝕏 Twitter/X: https://x.com/globalstackhq
- 📸 Instagram: https://www.instagram.com/globalstackdigital/

## Project structure

```
index.html                    Home
digital-marketing/ qa-intelligence/ growth-strategy/   Service pages (each index.html)
privacy-policy/ terms-of-service/ cookie-policy/        Legal pages (each index.html)
404.html                      Custom 404 (uses absolute /globalstackdigital/ paths on purpose)
assets/
  css/styles.css              Tokens, base, components, v2-v4 sections, legal, utilities (all pages)
  css/pages.css               Service-page sections (prefix sv-), service pages only
  css/motion.css              Micro-animations (hidden states only under html.mo)
  js/main.js                  Header, reveal, mobile menu, SVG sprite, Web3Forms contact form
  js/motion.js                Hero word split, counters, spotlight (adds html.mo)
  illustrations/*.svg         Standalone illustrations (keep their own colours)
  image.png, logo-64.png, og-card.png   Favicon, logo, social card
robots.txt, sitemap.xml, googlecb*.html   SEO / search-console files
design-refs/, launch-video/   Reference material, not part of the deployed site
```

The site is served from the `/globalstackdigital/` subpath on GitHub Pages, so links in page files are
relative (`../assets/css/styles.css` from a sub-folder). Only `404.html` uses absolute paths.

## Design tokens

All colours live in the `:root` block at the top of `assets/css/styles.css`; nothing else may contain a hex/rgb literal.

- Palette: `--white --ink --accent --accent-ink --accent-deep --accent-light --accent-tint(-2) --lavender --violet(-soft/-ink) --navy --mint --success --live --danger`
- RGB triplets for tints and shadows: `rgba(var(--accent-rgb), .15)`, also `--ink-rgb --white-rgb --shadow-rgb` etc.
- Semantic roles (use in components): `--bg --surface --surface-2 --text --muted --border --btn-*`
- Shape / layout / motion: `--radius-sm|radius|radius-lg|radius-pill --gutter --container --header-h --section-y --ease --font`
- Exception: the percent-encoded stroke colour in inline data-URI SVG backgrounds cannot use `var()`.

To change a colour, edit its token once; do not add new literals in components.

## Adding a page

1. Copy an existing sub-folder (e.g. `qa-intelligence/`) to `new-page/index.html`.
2. Keep the head order: meta/title/SEO, fonts, then `../assets/css/styles.css`, `../assets/css/pages.css` (service pages only), `../assets/css/motion.css`.
3. Load `../assets/js/main.js` and `../assets/js/motion.js` with `defer` at the end of `<body>`.
4. Build with the existing classes (see the header comment of `styles.css` and the `sv-` classes in `pages.css`). Use `u-*` utilities instead of inline `style=`.
5. Add the URL to `sitemap.xml`, set canonical / OG / JSON-LD, and link it from the nav and footer.
