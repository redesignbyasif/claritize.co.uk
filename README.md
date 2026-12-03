# claritize.co.uk — Premium Homepage Redesign (Demo)

A premium, conversion-focused, fully responsive (mobile-first) homepage for **Claritize Ltd — Cleaning & Property Maintenance Services**, Solihull. Static HTML5 / CSS3 / vanilla JS, ready for GitHub Pages.

> **Demo note:** This is a design demo for the existing business at [claritize.co.uk](https://claritize.co.uk/). Search engines are instructed not to index it (`noindex`).

## Business

| | |
|---|---|
| **Business** | Claritize Ltd — Cleaning & Property Maintenance Services |
| **Location** | 1711 High Street, Knowle, Solihull, West Midlands B93 0LN |
| **Phone** | [01564 663317](tel:+441564663317) |
| **Email** | info@claritize.co.uk |
| **Company No.** | 16669103 (England & Wales) · VAT Registered |
| **Rating** | 5.0★ on Google |

## Project structure

```
.
├── index.html          # Homepage (entry point)
├── css/
│   └── style.css       # Design system + components (CSS variables, mobile-first)
├── js/
│   └── script.js       # Navigation, FAQ accordion, reviews slider, smooth scroll
├── assets/
│   ├── images/         # Hero, services, about photography
│   └── logo/           # Logo assets (SVG, transparent) + favicon
├── .nojekyll           # Serve all files as-is on GitHub Pages
└── README.md
```

## Design

- **Direction:** premium minimal luxury editorial — charcoal, warm white & brand gold.
- **Colours:** exact brand gold from the existing Claritize logo (`#B9975B`, accents `#8C6F2E`, `#D4B978`), charcoal `#1A1A1A`, warm white `#FAF7F0`.
- **Fonts:** Montserrat (headings) + Inter (body) — Google Fonts.
- **Icons:** inline SVG (Lucide-style, stroke consistent).
- **Logo:** original Claritize logo, professionally re-set as transparent SVG for header (dark text) and footer (light text) — core mark unchanged.

## Sections

Topbar · Sticky navigation · Hero (signature composition + service strip) · Trust bar · About · Services grid (9 services) · Why Choose Us · Process · Work gallery · Reviews (5.0 Google) · Service areas · FAQ accordion · Final CTA · Footer · Floating call button · Mobile bottom action bar.

## Features

- Mobile-first responsive (audited 360 → 1440px breakpoints; interaction logic covered by an automated jsdom test-suite — see Features QA), no horizontal overflow, safe-area aware bottom bar.
- Accessible: semantic HTML, alt text, focus states, skip link, `aria-expanded` states, reduced-motion support.
- SEO meta + `noindex` for the demo.
- All CTAs live: `tel:` and `mailto:` links to real business contact details.

### QA performed

- HTML structure validated (balanced tags, unique IDs, all asset paths resolve).
- `js/script.js` syntax-checked and executed against the real DOM (jsdom): menu open/close (toggle, scrim, Escape, link click), FAQ accordion, reviews slider, year injection, all `#anchors` resolve — 16/16 pass, zero console errors.
- CSS brace/quote/paren validation + fixed-width/overflow audit at 360/390/430/768/1024/1280/1440.
- All assets served HTTP 200 locally.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment (GitHub Pages)

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch** → branch `main` (or this branch) → folder `/ (root)`
3. Save — site serves at `https://<user>.github.io/claritize.co.uk/`
