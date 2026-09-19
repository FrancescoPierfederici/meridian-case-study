# QA Report — Meridian (mini-site, 4 pagine)

**Data:** 2026-09-19
**Build:** `output/meridian_2026-09-19/build/` (index, projects, studio, contact)
**Riferimenti:** `DESIGN.md`, `PRODUCT.md`, `context/brand/anti-ai-writing-style.md`, `brief/brief_cro_meridian.md`
**Nota:** mini-site statico senza auth/DB — punto 5 della direttiva (flusso end-to-end signup/login) non applicabile, saltato come da istruzioni.

---

## 0. Verifica dei 5 bug già corretti manualmente

Tutti confermati risolti e ancora attivi nel codice attuale:

1. **Reveal-on-scroll** — `IntersectionObserver` nativo in `script.js`, classe `.js` applicata sincrona in `<head>` prima del paint, rete di sicurezza a 6s. Confermato.
2. **Hover project card** — transizione su `opacity` (non `display`), nessuno spostamento di layout. Confermato.
3. **`clearProps` GSAP** — assente, con commento esplicativo nel codice sul perché va lasciato così. Confermato.
4. **Hero media invisibile** — regola `.hero-media.media-placeholder{ position:absolute; inset:0; }` presente e vince per specificità a due classi. Confermato.
5. **Immagini locali** — tutte le 10 immagini referenziate esistono in `images/`, nessun hotlink esterno, fallback `onerror` presente su ogni `<img>`. Confermato.

---

## 1. Problemi trovati e CORRETTI direttamente nel build

### 1.1 — Violazione No-Line Rule (DESIGN.md) — bordi decorativi come separatori di sezione
**Impatto: medio (coerenza design system / anti-slop)**

DESIGN.md è esplicito: *"No decorative borders or dividers separate sections, cards, or images... Don't draw a border or shadow around a card/image purely for separation — use spacing and surface tone instead."* Il CSS violava questa regola in 4 punti, usando `border-top` come separatore puramente decorativo:
- `.case-study` (blocchi case-study su Projects)
- `.principle-item` (card "Approach"/"Principles" su Home e Studio)
- `.cta-final` (blocco CTA finale, tutte le pagine)
- `.site-footer` (separazione dal contenuto)

**Fix applicato** (`styles.css`): rimossi tutti e 4 i `border-top`. Per case-study/principle-item/cta-final la separazione resta affidata allo spacing già presente (padding-block coerente coi token `--space-lg`/`--space-md`, esattamente come prescrive DESIGN.md). Per il footer, sostituito il bordo con uno step della scala superficie (`background: var(--color-surface)` invece di `background`), applicando la gerarchia "background → surface" che il sistema stesso indica come alternativa al bordo.

### 1.2 — Affordance di click fuorviante su 3 project card non cliccabili
**Impatto: medio-alto (UX/CRO — falsa promessa d'interazione)**

Su `projects.html`, 3 delle 6 card progetto (Courtyard House, Mere Coffee Roastery, Aldgate Wine Bar) sono intenzionalmente prive di link e di case-study di dettaglio (confermato in `copy/copy_projects.md`: *"minimo richiesto: 2 [case-study], i restanti 3 progetti in griglia restano a livello card"* — quindi nessuna decisione di contenuto da prendere qui, solo un bug tecnico). Il problema: la classe condivisa `.project-card` applicava comunque `cursor:pointer` e attivava scale sull'immagine + sottolineatura del meta al passaggio del mouse su *tutte* le card, incluse queste 3 — l'utente riceve un segnale visivo "questo è cliccabile" che non porta a nulla.

**Fix applicato**: aggiunta classe modificatore `.project-card--static` alle 3 card non interattive (`projects.html`); in `styles.css` il cursore pointer e tutti gli hover/focus-visible (scala immagine, sottolineatura meta) sono ora scoped con `:not(.project-card--static)`. Le card interattive (Solberg, Kanal Hotel, Pinewood Retreat, e tutte e 4 le card su Home, che sono `<a>` reali) non sono state toccate nel comportamento.

### 1.3 — Trappola da tastiera nel menu mobile (WCAG 2.1.1 / 2.4.3)
**Impatto: alto (accessibilità, tutte e 4 le pagine)**

Il menu mobile è un overlay `position:fixed; inset:0` con `z-index` superiore all'header, ma header/main/footer restavano nel tab-order anche a overlay aperto. Un utente da tastiera che apre il menu e preme Tab poteva finire su link/bottoni visivamente coperti dal pannello (es. il CTA "Request a consultation" dell'header a larghezza 640–900px, o il bottone hamburger stesso) — elementi a fuoco ma invisibili, una violazione standard di accessibilità.

**Fix applicato** (`script.js`): `inert` viene applicato a `header`, `main`, `footer` quando il menu si apre e rimosso alla chiusura, rimuovendoli da focus e accessibility tree finché l'overlay è visibile. Supportato da tutti i browser evergreen correnti (Safari da 15.5+); nessun impatto visivo.

### 1.4 — Contrasto insufficiente sul bordo di `.btn-secondary` (WCAG 1.4.11)
**Impatto: medio (accessibilità — bottone "Request a consultation" secondario in nav)**

Il bordo del bottone secondario, `rgba(242,239,234,0.24)` su sfondo `#0B0B0A`, calcola a **~1.95:1** — sotto la soglia 3:1 richiesta da WCAG 1.4.11 (Non-text Contrast) per il confine di un componente UI.

**Fix applicato**: alzata l'opacità a `0.4` (**~3.45:1**, passa). Il testo del bottone resta a piena leggibilità (17:1, invariato) — cambia solo la visibilità del bordo a riposo, restando comunque un bordo sottile "da ghost button".

**⚠️ Da segnalare al brand owner:** questo è l'unico fix che tocca un valore *esplicitamente numerico* scritto in DESIGN.md (`components.button-secondary` / sezione 5 "Buttons": *"1px rgba(242,239,234,0.24) border"*). L'ho corretto perché rientra nei "contrasti insufficienti" che mi è stato chiesto di applicare direttamente, ma è una deviazione dal token approvato — se preferite lo 0.24 originale per motivi estetici, sappiate che resta sotto soglia AA e andrebbe compensato in altro modo (es. testo più corposo, sfondo hover più marcato di default).

### 1.5 — Commento CSS obsoleto (documentazione, non funzionale)
Un commento in `styles.css` diceva ancora *"Real photography (Pexels, free to hotlink)"*, riferito al vecchio hotlink esterno risolto al punto 5 del changelog manuale. Aggiornato per riflettere che le immagini sono ora locali in `images/`. Nessun impatto sul rendering, solo pulizia documentazione per chi tocca il file in futuro.

---

## 2. Problemi trovati, NON corretti — da decidere/valutare

### 2.1 — Leggibilità nav trasparente su hero (variabile in base all'immagine)
**Impatto: basso con la foto attuale, potenzialmente medio in futuro**

L'header è trasparente sopra l'hero e il gradiente di overlay (`.hero-overlay`) è quasi nullo nella parte alta (0.02 di opacità), dove sta la nav — per design, dato che serve a lasciare leggibile il resto della foto. Con la foto attuale (interno scuro) il contrasto testo-nav sembra reggere, ma è un pattern strutturalmente fragile: cambiando foto hero (es. più chiara in alto), i link `nav-link` in `textMuted` (#A39A8E, testato solo su `background` solido, non su foto) rischiano di scendere sotto AA. Non l'ho corretto perché è un comportamento esplicitamente documentato in DESIGN.md (nav trasparente → crossfade a `surfaceElevated` on scroll) e non è oggettivamente rotto con la foto attuale — richiede una scelta di design (es. scrim più marcato in alto o text-shadow su nav) più che un fix tecnico ovvio. Consiglio di ricontrollarlo visivamente ogni volta che si sostituisce la foto hero.

### 2.2 — Errori inline del form (`name`, `message`) di fatto irraggiungibili via CSS
**Impatto: basso (non è un buco di accessibilità, solo codice morto)**

`.field-error` compare solo con `:invalid:not(:placeholder-shown)`. Per i campi obbligatori senza `pattern` (name, message), l'unico stato invalido è "vuoto" — e quando sono vuoti mostrano il placeholder, quindi `:not(:placeholder-shown)` li esclude sempre. Il messaggio d'errore rosso custom, in pratica, non si accende mai; a farsi carico della validazione ci pensa il tooltip nativo del browser via `form.reportValidity()` (che è accessibile e funziona). Non ho toccato la logica JS/validazione perché è una scelta di comportamento più che un bug CSS isolato — se volete che il messaggio custom sia davvero visibile serve un piccolo cambio di logica (es. aggiungere/rimuovere una classe via JS su submit fallito), da valutare voi.

### 2.3 — Target touch piccoli su hamburger e chiusura menu mobile
**Impatto: basso**

`.menu-toggle` e `.mobile-menu-close` sono 32×32px, sotto i 44×44px raccomandati per target touch (WCAG 2.5.5, livello AAA — non un requisito AA bloccante, ma buona pratica mobile). Non corretto per non alterare le proporzioni della nav senza vostro ok.

### 2.4 — Nessuna Subresource Integrity (SRI) sullo script GSAP da CDN
**Impatto: molto basso**

`<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js">` senza `integrity`/`crossorigin`. Best practice di hardening pre-deploy (non specifico di questo sito), da considerare in fase 11 (`/deploy`) più che qui.

---

## 3. Anti-slop / coerenza DESIGN.md — esito

- **Palette:** nessun gradiente viola/neon, nessun glassmorphism decorativo. Il gradiente in `.hero-overlay` è funzionale (legibilità testo), coerente con quanto DESIGN.md giustifica esplicitamente.
- **Motion:** nessun bounce/elastic — verificato `power1.out`/`power2.out` ovunque in GSAP e nei `cubic-bezier` CSS equivalenti. `prefers-reduced-motion` rispettato (disabilita `translateY`/stagger, mostra contenuto finale).
- **Bottoni/card:** nessun pill-shape, nessun drop-shadow decorativo su card/immagini, radius coerenti coi token (2/4px).
- **Tipografia:** Fraunces solo su display/headline/title/quote, Work Sans su tutto il resto — nessuna mescolanza nello stesso blocco, verificato su tutte e 4 le pagine.
- **No-Line Rule:** violata in 4 punti (vedi 1.1), corretta.
- **Grigio-su-colore illeggibile:** non trovato — `textMuted` (#A39A8E) usato solo su `background` solido dove è certificato ≥7:1, mai su superfici più chiare senza verifica.

## 4. Copy — coerenza con anti-ai-writing-style.md

- Nessun em dash trovato in nessuna delle 4 pagine (grep dedicato, 0 risultati).
- Nessun termine della banned list (delve, leverage, seamless, elevate, ecc.) trovato nell'HTML.
- Nessun pattern di parallelismo negativo/reframe ("not X, Y" e varianti) rilevato.
- Numeri coerenti tra Home e Projects per gli stessi progetti (metrature, location, anno) — verificato incrociando `index.html` e `projects.html`, nessuna discrepanza.
- Disclaimer "Fictional studio. A front-end and design portfolio case study." presente e identico su tutte e 4 le pagine — trasparente sui dati fittizi, coerente col brief (nessun dato spacciato per reale).

## 5. Self-check CRO

- **CTA unico:** "Request a consultation" identico ovunque (nav, hero, mobile menu, tutti i blocchi CTA finali, submit form) — nessun CTA concorrente (niente newsletter/social/download), coerente col brief.
- **Message match:** l'obiettivo del brief (submit del form Contact) è supportato coerentemente: zero prezzo mostrato, framing "prima call gratuita, nessun prezzo richiesto per iniziare" ripetuto in ogni CTA finale — allineato all'offerta dichiarata nel brief.
- **Form:** un solo campo realmente obbligatorio a rischio frizione (project type via select) più name/message; location opzionale — coerente con "bassa frizione, gated pricing dietro la call".

## 6. Controlli tecnici aggiuntivi (link, ID, immagini)

- Nessun ID duplicato in nessuna delle 4 pagine.
- Tutti gli anchor cross-page (`projects.html#...`) risolvono a un ID esistente in `projects.html`.
- Tutte le 10 immagini referenziate esistono in `images/`, nessun riferimento rotto.
- Nessun `<img>` senza `alt`.
- `aria-current="page"` correttamente impostato sul link nav attivo di Projects/Studio/Contact (su Home non serve: "Home" non è nel menu, si raggiunge solo via wordmark, pattern comune).

---

## Riepilogo priorità

| # | Problema | Stato | Impatto |
|---|---|---|---|
| 1.3 | Trappola da tastiera nel menu mobile | **Corretto** | Alto (a11y) |
| 1.2 | Affordance click fuorviante su 3 card | **Corretto** | Medio-alto (CRO/UX) |
| 1.4 | Contrasto bordo bottone secondario < 3:1 | **Corretto** (⚠️ deviazione da token DESIGN.md, vedi 1.4) | Medio (a11y) |
| 1.1 | No-Line Rule violata in 4 punti | **Corretto** | Medio (design system) |
| 2.1 | Leggibilità nav trasparente su hero variabile | Da monitorare | Basso ora / medio in futuro |
| 2.2 | Errore inline form irraggiungibile via CSS | Da decidere | Basso |
| 2.3 | Target touch 32px su hamburger/chiudi menu | Da decidere | Basso |
| 2.4 | Nessuna SRI su script CDN | Da valutare in fase deploy | Molto basso |

Nessun problema bloccante residuo per il deploy. Consiglio di dare un'occhiata visiva rapida (desktop + mobile reale) dopo questi fix prima del gate finale, in particolare al footer (ora `surface` invece di bordo) e alle 3 project card statiche.
