# Product — Meridian

> **Brand layer, per-cliente.** Boutique architecture & interior design studio (fictional —
> built as a front-end/web design portfolio case study, treated with real-brief rigor).

## Users
- **"The Private Client"** — 35-55, high income, commissioning a private residence or major
  renovation for the first time at this scale. Pain: can't tell serious studios from
  portfolio-padding ones online; wants proof of finished, lived-in work, not renders.
- **"The Development Lead"** — principal/project manager at a small development firm sourcing
  a design partner for a boutique commercial or hospitality project. Pain: evaluating several
  studios in parallel, needs to assess type/scale fit fast.
- Secondary (outside the copy itself): recruiters/hiring managers viewing this as a portfolio
  case study — shapes the process documentation around the project, not the on-site copy.

## Product Purpose
A four-page marketing site (Home, Projects, Studio, Contact). Success = a qualified visitor
submits the "Request a consultation" form on Contact, after understanding the studio's
positioning (residential + boutique commercial) through 3-4 project examples.

## Brand Personality
Three words: **precise, atmospheric, confident.**
Voice: "we," not "I." Calm authority, never salesy. States facts about materials, scale, and
process instead of adjectives about being "the best." Confident enough to leave white space
and let the projects speak.

## Anti-references
- Generic real-estate/corporate sites (stock handshake photos, "excellence since 20XX" copy)
- Infoproduct sales pages (urgency banners, countdown timers, "book now!!" energy)
- Default Bootstrap/Material look (rounded cards everywhere, drop shadows, blue primary CTAs)
- AI slop copy: "unlock your dream home," "cutting-edge design solutions"

## Design Principles
1. **Dark by default, not a toggle** — near-black backgrounds are the identity, not a mode
   bolted onto a light design.
2. **Let the work carry the page** — large, uncropped project photography persuades; copy
   stays short.
3. **Motion with restraint** — GSAP/ScrollTrigger reveals mark hierarchy and transitions,
   never decoration for its own sake, and always respect `prefers-reduced-motion`.
4. **One CTA, repeated, never shouted** — "Request a consultation" is the only ask, styled
   consistently, never as urgency-bait.
5. **Editorial typography does the talking** — a serif/sans pairing carries hierarchy so the
   UI itself can stay quiet.

## Accessibility & Inclusion
WCAG AA minimum (contrast checked explicitly against the dark palette — the biggest risk with
dark UI). `prefers-reduced-motion` disables/reduces all scroll-triggered animation.
Mobile-first, down to 360px. English copy, neutral spelling.

## Funnel & Architettura (se c'è area riservata / app)
Visitor → Home (hero + featured projects + approach) → Projects (grid) → Studio (philosophy,
team) → Contact (consultation request form). No login/account/data area — pure static funnel.

## Stack tecnico (target)
Static mini-site, deployed to Vercel (free tier). No auth, no database. Contact form posts to
a simple serverless function or form service (decide at build phase, fase 7). Source public on
GitHub as the case study.
