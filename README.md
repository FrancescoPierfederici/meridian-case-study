# Meridian — a front-end & design case study

**[View the live site →](https://francescopierfederici.github.io/meridian-case-study/)**

Meridian is a fictional boutique architecture & interior design studio, designed and built
end to end as a portfolio case study: brand direction, information architecture, copy, visual
design system, and front-end build. Every project, team member, and detail shown on the site
is invented for the exercise — see [Disclaimer](#disclaimer).

---

## Process

The site was built through a structured process, not a single pass. Each stage has a written
artifact in [`process/`](process):

| Stage | Artifact |
|---|---|
| 1. Brief (goal, audience, offer, KPI) | [`brief_cro_meridian.md`](process/brief_cro_meridian.md) |
| 2. Brand identity & design system | [`design_system.md`](process/design_system.md) · [visual preview](process/design_system_preview.html) |
| 3. Information architecture & wireframe | [`architettura_meridian.md`](process/architettura_meridian.md) · [low-fi wireframe](process/wireframe_meridian.html) |
| 4. Copywriting | [`copy_home.md`](process/copy_home.md), [`copy_projects.md`](process/copy_projects.md), [`copy_studio.md`](process/copy_studio.md), [`copy_contact.md`](process/copy_contact.md) |
| 5. Build | this repository's root (`index.html`, `styles.css`, `script.js`) |
| 6. QA pass | [`qa_report.md`](process/qa_report.md) |

Strategic and visual foundations: [`PRODUCT.md`](process/PRODUCT.md) (who/what/why) and
[`DESIGN.md`](process/DESIGN.md) (the full design system: tokens, named rules, components).

## Design system highlights

A dark-by-default editorial system — near-black is the identity, not a toggle on a light
design.

| Token | Value | Role |
|---|---|---|
| Background / surface / elevated | `#0B0B0A` / `#141311` / `#1D1B17` | Depth through a surface scale, not shadows |
| Text / muted text | `#F2EFEA` (17.2:1) / `#A39A8E` (7.1:1) | Both verified against WCAG AA on `#0B0B0A` |
| Accent | `#B08552` (warm brass) | Focus rings, underlines, tags — never a fill |
| Typography | Fraunces (display) + Work Sans (UI/body) | An editorial pairing, not the default Playfair+Inter combo |

Three rules that shaped every decision:

- **No-Line Rule** — no decorative borders or drop shadows separate sections or cards;
  hierarchy comes from the surface scale and spacing alone.
- **One Bright Value** — a single warm off-white does the job of both body text and the only
  button fill in the system, instead of a separate "brand color" for CTAs.
- **Reveal, Don't Perform** — motion only ever marks content entering the viewport or a state
  change (hover, focus, form validation). No parallax, no looping animation, no decoration.

Full rationale in [`DESIGN.md`](process/DESIGN.md).

## Engineering notes

A few decisions worth calling out from the build:

- **Resilient scroll reveal.** The reveal-on-scroll effect is built on a native
  `IntersectionObserver` rather than a scroll-position library, with the hidden state applied
  synchronously (before first paint, so there's no flash) and a 6-second safety-net timeout
  that force-reveals anything that somehow never intersects. The goal: a broken CDN request,
  a slow connection, or an unexpected error should never leave content permanently invisible.
- **Accessibility, checked, not assumed.** Every text/background pairing's contrast ratio is
  calculated and documented in `DESIGN.md`, not eyeballed. The mobile menu applies `inert` to
  the rest of the page while open, so keyboard users can't tab into links hidden underneath
  it. `prefers-reduced-motion` disables all motion globally through a single check.
- **No build step, on purpose.** Plain HTML, CSS, and JavaScript — no framework, no bundler.
  Fonts load from Google Fonts, motion from a CDN-hosted GSAP core; everything used is free
  and requires no account or API key. The whole site is readable and deployable as-is.
- **A real QA pass.** The [QA report](process/qa_report.md) caught and fixed, among other
  things, a keyboard focus trap in the mobile menu, a misleading hover affordance on
  non-clickable project cards, and an insufficient border contrast on the secondary button —
  all before this was called done.

## Tech stack

- HTML5 + CSS3 (custom properties as design tokens, no framework)
- Vanilla JavaScript, [GSAP](https://gsap.com/) 3.12 core (CDN, free)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) + [Work Sans](https://fonts.google.com/specimen/Work+Sans) (Google Fonts)
- Photography: [Pexels](https://www.pexels.com/) (free license, see credits below)
- Hosting: GitHub Pages

## Running locally

No build step required — clone the repo and open `index.html` in a browser, or serve the
folder with any static file server (e.g. `npx serve`).

## Photo credits

All photography from [Pexels](https://www.pexels.com/), used under its free license:
photographers whose work appears here include Max Vakhtbovycn, Musa Ortaç, gökçe erem,
Rachel Claire, and others credited on the respective Pexels photo pages.

## Disclaimer

Meridian is not a real studio. It was designed and built as a self-directed exercise to
demonstrate front-end development and design process for a job application. Project names,
locations, materials, and team members are invented and should not be treated as real data.
