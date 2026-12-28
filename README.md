# My June 2026 as a Google Student Ambassador

> **Issue 02 · Momentum & Makers** — A high-contrast chronological dispatch documenting Monisha Kumar's second month as a Google Student Ambassador 2026 at Sri Manakula Vinayagar Engineering College (SMVEC), Puducherry (GID: 5429).

**Live Website:** https://kmonisha187-ship-it.github.io/GSA-June-Blog/  
**Repository:** https://github.com/kmonisha187-ship-it/GSA-June-Blog

---

## Overview

May was about getting started. June was about showing up — to the Director's office, to 12 departments across 4 floors, to an official signed circular, to the arrival of the official GSA Welcome Kit, to **Battle of Bands: Music Night with Lyria**, and to 10 conversations with campus creatives.

This standalone website preserves every June 2026 milestone, photograph, document, quotation, and story in a fast, responsive, broadsheet-inspired editorial format.

---

## Screenshots

| Desktop — Light Mode | Desktop — Dark Mode | Mobile View |
| :---: | :---: | :---: |
| ![June 2026 Desktop Light](./docs/screenshots/desktop-light.png) | ![June 2026 Desktop Dark](./docs/screenshots/desktop-dark.png) | ![June 2026 Mobile](./docs/screenshots/mobile-light.png) |

---

## Features

- **Distinct Broadsheet Identity**: High-contrast dark editorial masthead paired with gallery alabaster (light) and deep carbon (dark) reading surfaces, `Fraunces` optical-size serif, `DM Sans`, and `DM Mono`.
- **Month at a Glance & Campus Reach Chart**: Animated verified statistics (`12` departments visited, `9` webinar attendees, `10` creatives interviewed, `1` official kit received) and a clean proportional bar breakdown of real June outreach figures.
- **Sticky Date Rail & Chronological Timeline**: Jump smoothly across all 9 dispatch dates (`Jun 11`, `Jun 12`, `Jun 13`, `Jun 14`, `Jun 15`, `Jun 19`, `Jun 24`, `Jun 25`, `Jun 27`) with live scroll-spy highlighting.
- **Portrait-Balanced Document Showcases**: Dedicated split layouts for the Director's documentation file, the official signed circular (HOD Dr. M. Auxilia, Dean Academics Dr. S. Anbumalar, Director cum Principal Dr. V. S. K. Venkatachalapathy), the 4-role Campus Support Team, and **The Madagadipet Mavericks** winning band poster.
- **Visual Archive & Accessible Lightbox**: All 6 original images extracted losslessly (3 JPEGs + 3 PNGs) into `assets/images/`, viewable in a full-resolution lightbox with keyboard (`ArrowLeft`, `ArrowRight`, `Escape`) and touch-swipe navigation.
- **Reading Comfort & Sharing**: Reading progress bar, persistent dark/light toggle, mobile hamburger drawer, back-to-top button, Copy Link toast, Web Share API, LinkedIn, and WhatsApp sharing.
- **Performance, SEO & Accessibility**: Semantic HTML5, skip link, explicit image dimensions, lazy loading, Open Graph & Twitter Card metadata, SVG favicon, `robots.txt`, `sitemap.xml`, and `prefers-reduced-motion` support.

---

## Technology Stack

- **HTML5** (semantic markup, ARIA landmarks, SEO metadata)
- **CSS3** (custom properties, CSS Grid & Flexbox, broadsheet layout, dark/light themes)
- **Vanilla JavaScript (ES6+)** (zero runtime framework dependencies)
- **Google Fonts** (`Fraunces`, `DM Sans`, `DM Mono`)
- **Inline SVG Icons** (crisp scalable iconography)

---

## Folder Structure

```text
GSA-June-Blog/
├── .github/
│   └── workflows/
│       └── azure-static-web-apps-zealous-bay-035593500.yml
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/                # 6 original losslessly extracted assets (3 JPG + 3 PNG)
├── docs/
│   └── screenshots/           # Desktop (light/dark/editorial) & mobile previews
├── robots.txt
├── sitemap.xml
├── LICENSE
├── .gitignore
└── README.md
```

---

## Installation & Local Execution

No build step or package manager is required.

```bash
# 1. Clone the repository
git clone https://github.com/kmonisha187-ship-it/GSA-June-Blog.git
cd GSA-June-Blog

# 2. Serve locally (choose any option)
python3 -m http.server 8000
# or: npx serve .
# or: open index.html with the VS Code Live Server extension
```

Then visit `http://localhost:8000` in your browser.

---

## GitHub Pages Deployment

This project is structured as a static site ready for **GitHub Pages**:

1. Open your repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. GitHub Pages publishes the site at:  
   **https://kmonisha187-ship-it.github.io/GSA-June-Blog/**

> Note: The existing Azure Static Web Apps workflow under `.github/workflows/` has been preserved unchanged.

---

## Author & Contact

**Monisha Kumar**  
Google Student Ambassador 2026 · GID: 5429  
Sri Manakula Vinayagar Engineering College (SMVEC), Puducherry

- **Email:** [kmonisha187@gmail.com](mailto:kmonisha187@gmail.com)
- **LinkedIn:** [linkedin.com/in/monisha-kumar-645676284](https://www.linkedin.com/in/monisha-kumar-645676284)

---

## License

Website source code is licensed under the [MIT License](./LICENSE). Personal photographs, screenshots, signed institutional circulars, creative artwork, written reflections, and third-party names/trademarks (`Google`, `Google Student Ambassador`, `Gemini`, `Lyria`, `Nano Banana`, `Veo`, `SMVEC`) remain the property of their respective owners.
