---
# Meridian — design system. Approved 2026-09-19 (fase 2 /brand-dna).
# Motore: default engine — ui-ux-pro-max + design-system + brand (da zero, nessun URL/Stitch).
name: "Meridian — Dark Editorial"
description: "Dark-by-default editorial system: warm near-black surface scale, Fraunces/Work Sans pairing, one restrained brass accent, motion that only reveals."

colors:
  # Surface scale (dark-by-default identity, not inverted light theme)
  background: "#0B0B0A"        # page canvas — warm near-black, not OLED-flat, not blue-black
  surface: "#141311"           # cards, form fields, project grid tiles
  surfaceElevated: "#1D1B17"   # sticky nav on scroll, dropdown, modal, hover state of surface
  border: "#2A2724"            # hairline only — functional dividers, never decorative
  # Foreground
  primary: "#F2EFEA"           # warm off-white — doubles as text-primary AND button-primary fill (see "One Bright Value" rule)
  text: "#F2EFEA"
  textMuted: "#A39A8E"         # secondary text, meta labels, captions — verified ≥7:1 on background
  # Accent — used sparingly, never as a large fill
  accent: "#B08552"            # warm brass/clay — focus ring, active nav, link underline, tag labels

typography:
  display: { fontFamily: "Fraunces", fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.01em" }
  headline: { fontFamily: "Fraunces", fontSize: "clamp(1.75rem, 3.5vw, 3rem)", fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.005em" }
  title: { fontFamily: "Fraunces", fontSize: "1.5rem", fontWeight: 500, lineHeight: 1.25, letterSpacing: "0em" }
  body: { fontFamily: "Work Sans", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6 }
  label: { fontFamily: "Work Sans", fontSize: "0.8125rem", fontWeight: 500, letterSpacing: "0.08em" }

rounded: { sm: "2px", md: "4px", lg: "6px", xl: "8px", full: "9999px" }
spacing: { sm: "8px", md: "24px", lg: "64px", xl: "128px" }

motion:
  durationSubtle: "350ms"       # micro state changes (hover, focus, form feedback)
  durationStandard: "550ms"     # scroll-triggered reveals (hero, section entrance)
  easingSubtle: "power1.out"    # GSAP ease — arrivals decelerate, never bounce/elastic
  easingStandard: "power2.out"
  distance: "8-16px translateY" # reveal offset — reads as a fade, not a slide
  staggerPerItem: "60-80ms"     # project grid / list entrance, max ~8 items
  reducedMotion: "prefers-reduced-motion: reduce → disable translateY and stagger entirely, render final state immediately; opacity-only or no transition at all. Never substitute a different animation — remove it."

components:
  button-primary: { backgroundColor: "#F2EFEA", textColor: "#14120F", rounded: "2px", padding: "14px 28px" }
  button-secondary: { backgroundColor: "transparent", textColor: "#F2EFEA", rounded: "2px", padding: "14px 28px" }
  input-field: { backgroundColor: "#141311", textColor: "#F2EFEA", rounded: "2px", padding: "12px 4px" }
  card: { backgroundColor: "#141311", textColor: "#F2EFEA", rounded: "4px", padding: "0px" }
---

# Design System: Meridian

> Brand layer, per-cliente. Approvato 2026-09-19. Preview visiva:
> `output/meridian_2026-09-19/brief/design_system_preview.html`.

## 1. Overview

Meridian's interface is not a light template with a dark toggle flipped on — near-black is
the material the system is built from, the way a night-lit gallery is built around low
ambient light so the work on the walls is the only thing that pulls focus. Everything here
exists to keep the project photography, and the four or five words of copy under it, as the
loudest thing on the page.

The system explicitly rejects:
- **SaaS gradients and neon glow** — no purple-to-blue hero gradients, no glassmorphism
  panels, no soft neon accent glow around cards or buttons.
- **Bounce and elastic motion** — every transition decelerates on arrival (`power1`/`power2`
  out); nothing overshoots, springs, or loops.
- **Default component-kit tells** — no pill-shaped buttons, no drop-shadowed rounded cards,
  no blue-500 primary CTA.
- **Bright "corporate real-estate" layouts** — no airy white hero with a stock handshake
  photo, no "excellence since 20XX" banner treatment.

Instead: a warm near-black surface scale (never pure `#000`, never blue-black — both read as
"cheap OLED demo" or "dev tool," not "architecture studio"), an editorial serif that carries
all the emotional weight, a quiet grotesque sans that does none of the talking, one muted
brass accent used only in thin functional marks, and scroll-triggered motion whose entire job
is to reveal the next photograph — never to perform.

## 2. Colors

| Token | Hex | Role | Contrast on `background` |
|---|---|---|---|
| `background` | `#0B0B0A` | page canvas | — |
| `surface` | `#141311` | cards, project tiles, form fields | — |
| `surfaceElevated` | `#1D1B17` | sticky nav (scrolled), dropdown, hover surface | — |
| `border` | `#2A2724` | hairline dividers, input underline only | — |
| `primary` / `text` | `#F2EFEA` | primary text, button-primary fill | **17.2 : 1** (AAA) |
| `textMuted` | `#A39A8E` | captions, meta labels, secondary copy | **7.1 : 1** (AAA for normal text) |
| `accent` | `#B08552` | focus ring, active nav mark, link underline, tags | **5.9 : 1** (AA, incl. small text) |

Every text/background pairing above was checked against WCAG 2.1 contrast math, not eyeballed
— `textMuted` in particular was tuned specifically because "elegant dark grey" is where most
dark UIs quietly fail AA. `#A39A8E` sits at 7.1:1, comfortably past the 4.5:1 floor, so it can
be used for real body captions, not just decorative labels.

**Named rules:**
- **The One Bright Value rule.** There is no separate "brand color" for CTAs. `primary`
  (`#F2EFEA`) is reused as both the text color and the only large-fill button color in the
  system. Restraint means the system never introduces a second bright hue competing for
  attention — one warm off-white does the job of both text and call-to-action.
- **Material Accent, Not Brand Color.** `accent` (`#B08552`, a warm brass/clay) never fills
  a shape larger than a focus ring or an underline. It marks *state* (active, focused,
  hovered-link) — it never becomes a button background or a section background. This is what
  keeps the accent feeling like a material detail (a brass fixture, a warm sconce) rather than
  a SaaS brand swatch.
- **No-Line Rule.** No decorative borders or dividers separate sections, cards, or images.
  Hierarchy comes from the `background → surface → surfaceElevated` scale and from spacing,
  not from drawn lines or drop shadows. `border` (`#2A2724`) exists only for functional
  hairlines — under an input, inside a data table — never as a frame around a card or photo.

## 3. Typography

**Display/headline/title:** Fraunces (variable serif, optical-size + soft axes). **Body/UI:**
Work Sans. This is a deliberate high-contrast pairing: Fraunces is warm, slightly soft-edged,
unmistakably editorial at large sizes — it carries the emotional register ("atmospheric").
Work Sans is neutral, precise, gets out of the way for captions, nav, labels, and the contact
form ("precise," "confident enough to stay quiet"). Neither font is the default
Playfair+Inter or Montserrat+Inter combination that reads as a templated "elegant" theme —
Fraunces' soft, slightly irregular curves keep it from tipping into generic luxury-real-estate
territory. Both are free, open-source Google Fonts (SIL license) — no paid font licensing.

| Level | Font | Size | Weight | Line-height | Use |
|---|---|---|---|---|---|
| Display | Fraunces | `clamp(2.5rem, 5.5vw, 4.75rem)` | 400 | 1.05 | Hero headline (Home) |
| Headline | Fraunces | `clamp(1.75rem, 3.5vw, 3rem)` | 400 | 1.15 | Section titles, page titles |
| Title | Fraunces | `1.5rem` | 500 | 1.25 | Project card title, pull-quote |
| Body | Work Sans | `1.0625rem` (17px) | 400 | 1.6 | Paragraphs, form copy |
| Label | Work Sans | `0.8125rem` (13px) | 500, tracking `0.08em`, uppercase | 1.4 | Nav, meta tags ("Residential · 340m² · 2024"), buttons |

**Named rule — Serif Speaks, Sans Serves.** Fraunces is reserved for display/headline/title
and italic pull-quotes only. Work Sans handles everything functional: navigation, forms,
buttons, captions, meta data. The two never mix mid-sentence or mid-block — a heading is never
half-serif-half-sans, and body copy never borrows the display font "for emphasis." This is
what lets the UI chrome stay quiet per Meridian's design principle 5.

Minimum body size is 17px (above the 16px floor) because long-form project descriptions and
the contact form are read at a normal sitting distance, not skimmed at mobile-app density.

## 4. Elevation & Motion

**Elevation.** Meridian is flat by default — there is no drop-shadow scale mimicking Material
Design elevation. Depth is expressed only through the surface scale
(`background #0B0B0A → surface #141311 → surfaceElevated #1D1B17`) plus, on the two places
that truly float above content (sticky nav after scroll, the mobile menu overlay), a single
soft, warm-tinted shadow: `0 12px 32px rgba(0,0,0,0.4)` — never a generic gray or blue-tinted
shadow, never a blurred "glass" panel behind it. z-index scale: `0` content · `10` sticky nav ·
`20` dropdown/tooltip · `40` mobile menu overlay · `100` toast/confirmation.

**Motion.** GSAP/ScrollTrigger drives every reveal; the vocabulary is intentionally narrow:

| Token | Value | Applies to |
|---|---|---|
| `durationSubtle` | 350ms, `power1.out` | Hover/focus state changes, form feedback |
| `durationStandard` | 550ms, `power2.out` | Section/hero entrance on scroll |
| `distance` | 8–16px translateY | Reveal offset — always reads as a fade, never a slide-in |
| `staggerPerItem` | 60–80ms, max ~8 items | Project grid entrance |

**Named rule — Reveal, Don't Perform.** Motion only ever marks something entering the
viewport (opacity + a small upward drift) or a direct state change (hover, focus, form
validation). There is no parallax, no looping/idle animation, no animated gradient, no
scroll-scrubbed pinning "for effect." If an animation doesn't mark hierarchy or a state
change, it doesn't ship.

**`prefers-reduced-motion: reduce`** disables `translateY` and stagger entirely across the
whole site — content renders in its final, fully visible state immediately. This is checked
once via `gsap.matchMedia()`, not per-component, so it can't be missed on a new page.

## 5. Components

**Navigation** — sticky, `background` transparent over the hero, crossfades to
`surfaceElevated` + soft shadow once scrolled past the hero. Wordmark (Fraunces, no icon/logo
mark — typography carries the identity) + 4 links (Work Sans label style) + the
"Request a consultation" button, right-aligned. Active page marked with a 1px `accent`
underline, not a filled pill or background.

**Hero (Home)** — full-bleed real project photography (currently sourced free from Pexels
as placeholder-quality stand-ins), revealed once on load with a subtle Ken Burns settle
(scale 1.08 → 1.0 over 1.8s, one-shot, never a loop — still "Reveal, Don't Perform"). Overlay
is a bottom-weighted linear gradient (`rgba(11,11,10,0.55)` under the copy fading to
`rgba(11,11,10,0.02)` at the top) rather than a flat single-opacity scrim: this keeps display
text legible against the busiest part of the photo while letting the rest of the image read
clearly, and is a legibility gradient (single hue, functional), not the decorative
multi-hue "SaaS gradient" the system rejects elsewhere. Display-size headline (one sentence,
a specific claim per tone-of-voice — never a generic tagline) + one line of body copy + the
single CTA button. No secondary CTA, no scroll-cue animation loop.

**Project grid / case-study card (Projects)** — image-led, no card chrome: photograph at
`rounded.md` (4px), title (Title style) and meta label row
(`"Residential · 340m² · Oslo"` in Label style, `textMuted`) sit directly below on
`background`, no bounding box, no shadow. Hover: image scales to 1.02 over `durationSubtle`,
meta row's `accent` underline appears — nothing else moves.

**Case-study detail block** — large uncropped image, an italic Fraunces pull-quote at Title
size for the one specific detail that proves the point (per tone-of-voice: "let a caption
carry more weight than a paragraph"), and a plain two-column spec list (label/value, Work
Sans) for material, scale, timeline stage. No icon decoration on spec items.

**Philosophy/team section (Studio)** — statement blocks in Body copy under Headline-level
section titles; team portraits (if used) are desaturated toward the warm-dark palette rather
than full-color stock-style headshots, kept small and captioned in Label style — never a grid
of generic circular avatar crops.

**Contact form** — single column, generous `spacing.lg` (64px) between field groups, never a
dense two-column form. Fields: name, project type (select), location, message. `input-field`
token: `surface` background, `border` bottom-hairline only (no full box outline — ties to the
No-Line Rule), focus state = `accent`-colored underline that thickens from 1px to 2px over
`durationSubtle`, no glow/halo. Errors appear inline below the field in `accent`-adjacent
warm red (not the palette's brass — reserve a distinct, tested-for-contrast red if an error
state is needed), never a top-of-form banner. Submit confirmation is a single quiet sentence
in place of the form ("We'll be in touch within a few days.") — no confetti, no modal, no
checkmark animation loop.

**Buttons** — `button-primary`: `primary` (`#F2EFEA`) fill, `#14120F` text, `rounded.sm` (2px,
never pill-shaped), 14px/28px padding, Label-style text (uppercase, tracked). Hover: fill
dims to `#E4DFD5` over `durationSubtle` — no scale, no shadow pop. `button-secondary`:
transparent fill, 1px `rgba(242,239,234,0.4)` border (raised from an initial 0.24 during QA —
that measured ~1.95:1 on `#0B0B0A`, below the 3:1 WCAG 1.4.11 floor for a UI component
boundary; 0.4 measures ~3.45:1 and still reads as a faint ghost-button border), same
text/padding; hover fills with
`surfaceElevated` and border brightens to full `primary` opacity.

## 6. Do's & Don'ts

**Do**
- Use the `background → surface → surfaceElevated` scale to express hierarchy and depth.
- Keep `accent` (brass) confined to rings, underlines, and small labels.
- Let project photography run large and uncropped; keep copy blocks short around it.
- Use `power1.out`/`power2.out` decelerating eases for every transition.
- Verify every new text/background pairing against the 4.5:1 AA floor before shipping —
  don't assume a "dark, elegant" gray passes.
- Respect `prefers-reduced-motion` globally, once, via `gsap.matchMedia()`.
- Use only free/open-source fonts and assets (Fraunces + Work Sans, both Google Fonts) — no
  paid licenses.

**Don't**
- Don't introduce a second saturated brand color, a gradient, or glassmorphism/blur panels.
- Don't use pill-shaped buttons, drop-shadowed rounded cards, or a blue-500 CTA.
- Don't add parallax, looping idle animation, or scroll-scrub "effects" that don't mark a
  real state or entrance.
- Don't draw a border or shadow around a card/image purely for separation — use spacing and
  surface tone instead (No-Line Rule).
- Don't let secondary/muted text drop below the tested `#A39A8E` (~7:1) — a darker gray "for
  elegance" is the single most likely accessibility failure in this system.
- Don't mix Fraunces and Work Sans inside the same text block, or use Fraunces for UI chrome
  (buttons, nav, form labels).
