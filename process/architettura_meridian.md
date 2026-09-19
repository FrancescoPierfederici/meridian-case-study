# Architettura & Wireframe — Meridian (mini-site, 4 pagine)

**Fase:** 5 · Architettura/Wireframe · ⟦GATE⟧ — approvazione richiesta prima del build (fase 7)
**Data:** 2026-09-19
**Riferimenti:** `PRODUCT.md`, `DESIGN.md`, `output/meridian_2026-09-19/brief/brief_cro_meridian.md`,
`directives/00_cro_principles.md`

---

## 0. Decisioni trasversali (valgono su tutte e 4 le pagine)

**Message match.** Sorgente = referral/diretto (case study portfolio, link diretto). Nessun
annuncio da echeggiare: il "messaggio d'ingresso" è implicito (il visitatore arriva già
curioso/scettico, vuole verificare in autonomia se lo studio è serio). Conseguenza
architetturale: niente hero "da campagna" (no claim tipo landing page paid), homepage con
navigazione completa (persona multiple, non un solo segmento freddo — vedi
`00_cro_principles.md` §10 "Homepage"), gerarchia costruita per la fiducia progressiva
(credibilità → prova → processo → azione) più che per l'urgenza.

**CTA unico.** "Request a consultation" — stesso testo ovunque, bottone primario ripetuto
2-3 volte per pagina lunga (nav sticky + fine sezione + CTA finale), mai bottoni secondari
con lo stesso peso visivo. Nessun secondo ask (newsletter, social, download).

**Social proof.** Il brand è fittizio (case study di portfolio front-end). Niente numeri,
testimonianze o loghi cliente spacciati per reali — `[DATO DA VERIFICARE]` non si applica qui
perché la scelta è già presa a monte: zero claim quantitativi. La "prova sociale" del sito è
**il lavoro stesso**: 4-6 progetti fittizi ma trattati con rigore (materiali, metratura,
location-type, stadio del progetto), mai presentati come "100+ progetti completati" o
citazioni di clienti. Una riga di trasparenza sul fatto che sia un progetto dimostrativo vive
**in footer, su tutte le pagine** — non above the fold, non a rompere l'immersione della
narrazione, ma sempre accessibile.

**Nav (tutte le pagine).** Sticky. Trasparente su hero, passa a superficie elevata dopo lo
scroll (vedi `DESIGN.md` §5). Wordmark "MERIDIAN" (no logo) · Projects · Studio · Contact ·
bottone CTA a destra. Mobile: wordmark + hamburger + CTA compatto.

**Footer (tutte le pagine).** Wordmark, ripetizione dei 4 link, riga di trasparenza
("Fictional studio — a front-end/design portfolio case study."), nessun link social/newsletter
(coerente con "un solo CTA").

---

## 1. HOME

**Obiettivo di pagina:** far riconoscere allo scettico "questo studio è serio e fa cose come le
mie" in pochi secondi, e instradarlo verso Projects (approfondimento) o direttamente verso
Contact (conversione).

### Above the fold
```
[Nav — sticky, trasparente]
[Hero: foto progetto full-bleed, overlay scuro piatto]
  [Headline — Display/Fraunces] claim specifico sul posizionamento (non tagline generica)
  [Body 1 riga] qualifica l'headline
  [CTA primario] "Request a consultation"
```
- **Leva:** regola dei 5 secondi (00_cro_principles §1) — cosa sei / per chi / cosa faccio ora.
  Niente claim astratto ("cutting-edge design"), niente superlativi (vedi tone_of_voice: "no
  best/leading/premier").
- **CTA:** primario, unico, nessuna CTA secondaria nell'hero (niente "guarda il video" o simili).
- **Trust anchor:** l'immagine stessa (fotografia di progetto reale-fittizio, non stock) fa da
  trust anchor — non serve badge/logo perché non esistono loghi cliente da mostrare.

### Sezioni in ordine (dopo il fold)

**2. Selected projects (grid 3-4 card)**
- Contenuto: foto + titolo (Title style) + meta label ("Residential · 340m² · [location-type]")
  sotto ogni card, no cornice/ombra (No-Line Rule).
- Leva: proof point rapido — dimostra tipo/scala prima possibile, risponde all'obiezione #1 del
  brief ("gestiscono progetti della mia scala/tipo?") per entrambe le persona, in particolare
  The Development Lead (product-aware, valuta più studi in parallelo → deve capire il fit in
  10 secondi di scroll, non deve cliccare altrove).
- Social proof: qui vive la prova sociale del sito (i progetti stessi), dichiaratamente
  d'esercizio via footer, mai spacciata per dato reale in-sezione.
- CTA: card cliccabile → rimanda a Projects (CTA secondaria, subordinata — link testuale/hover,
  non bottone pieno).

**3. Approach (3 blocchi, deriva dalle 3 leve di differenziazione del brief)**
- Contenuto: 3 blocchi brevi (Label + 2-3 righe body ciascuno), non icone decorative:
  1. Focus di scope — "solo residenziale + boutique commerciale" (niente portfolio-padding
     generico) → rassicura sul fit
  2. Un solo processo, non un funnel — "una conversazione, non una lista di iscrizioni" →
     risponde all'obiezione #2 ("sarò solo un lavoretto minore?")
  3. Il lavoro parla, non gli aggettivi — coerente con "designed to be lived in, not
     photographed" (lessico brand)
- Leva: gestione obiezioni anticipata, prima ancora della sezione Studio/Contact (00_cro
  §7 — non più di 4-5 obiezioni, qui ne tocchiamo 2 delle 3 principali).
- **Nota per il copy-agent:** questi 3 blocchi sono la traduzione client-facing dei 3 punti di
  differenziazione strategica nel brief (identità dark, CTA unico, motion-non-decorativo) — non
  vanno scritti come claim "sul sito" (es. "usiamo il dark mode"), ma come principi di lavoro
  percepibili dal cliente.
- CTA: nessuna qui — sezione di puro trust-building.

**4. CTA finale**
- Contenuto: riga breve (non ripete l'headline hero pari pari) + bottone CTA + micro-copy
  factual sotto il bottone (es. "No pricing required to start — the first conversation is
  free.") che risponde preventivamente all'obiezione #3 ("vale la pena una call prima di un
  prezzo?").
- Leva: CTA finale dopo gestione obiezioni (00_cro §3, punto 6), micro-copy friction-removal
  (00_cro §4).
- CTA: primario, "Request a consultation" → Contact.

**5. Footer** — vedi §0.

### Gerarchia informativa
Fiducia immediata (hero) → prova/scope (progetti) → rassicurazione di processo (approach) →
azione (CTA finale). Ogni sezione fa una cosa sola.

---

## 2. PROJECTS

**Obiettivo di pagina:** far valutare velocemente il fit di tipo/scala (soprattutto per The
Development Lead) e approfondire un progetto specifico senza uscire dal flusso.

### Above the fold
```
[Nav]
[Page intro: Headline "Projects" + 1-2 righe body]
[Filtro: All / Residential / Commercial — tab in stile Label, no dropdown]
```
- Leva: message match interno (non da annuncio, ma da intento) — chi arriva su questa pagina
  (da Home o diretto) vuole scremare per tipo subito; il filtro above the fold evita scroll a
  vuoto.
- CTA: nessuno above the fold qui (la pagina stessa È l'approfondimento, il CTA primario resta
  in nav).

### Sezioni in ordine

**2. Grid progetti (4-6 card)**
- Contenuto: card image-led, no chrome — foto (rounded.md), titolo, meta label
  (`Residential · 340m² · Oslo`-style, textMuted). Hover: solo immagine che scala + underline
  accent sulla meta row (no altro movimento — Reveal, Don't Perform).
- Leva: proof/fit assessment — risponde direttamente all'obiezione #1. Griglia filtrabile =
  riduzione di attrito per chi valuta più studi in parallelo (persona Development Lead).
- Mobile: griglia 1 colonna, stesso ordine, filtro sticky sotto la nav.
- CTA: click su card → apre/scrolla al case-study detail corrispondente (in-page anchor,
  nessun nuovo routing/pagina — semplifica il build, coerente col vincolo "static mini-site").

**3. Case-study detail (per progetto, espande in-page sotto la card o in sezione dedicata
sotto la grid)**
- Contenuto: immagine grande non ritagliata, pull-quote in corsivo Fraunces (Title size) — "una
  didascalia pesa più di un paragrafo" (tone_of_voice) — e una lista specifiche a 2 colonne
  (materiale, metratura, location-type, stadio del progetto). Niente icone decorative sugli
  spec item.
- Leva: prova sociale approfondita (00_cro §3, punto 4) — qui il dettaglio tecnico sostituisce
  la testimonianza che non può esistere (brand fittizio).
- CTA: micro-CTA testuale subordinato dentro il detail block ("Discuss a project like this" →
  Contact), mai un secondo bottone pieno che competa con la nav CTA.

**4. CTA finale** — stesso pattern di Home (riga breve + bottone + micro-copy friction-removal).

**5. Footer**

### Gerarchia informativa
Filtro/scrematura veloce → prova per tipo/scala → approfondimento solo su richiesta (click) →
azione. Nessuna obiezione nuova introdotta qui, solo prova a supporto dell'obiezione #1.

---

## 3. STUDIO

**Obiettivo di pagina:** costruire fiducia sul processo e rispondere a "sarò trattato con lo
stesso rigore anche se il mio progetto è piccolo?" prima che il visitatore arrivi al form.

### Above the fold
```
[Nav]
[Philosophy statement: Headline + hook concreto (fatto/immagine, non claim) + 1-2 paragrafi
 brevi]
```
- Leva: hook per fatto concreto, non domanda retorica (tone_of_voice vieta "Ever wondered
  what your dream home could look like?"). Calma autorità, "we" voice.
- CTA: nessuno above the fold — pagina di puro trust-building, il CTA arriva dopo aver dato
  ragioni per fidarsi.

### Sezioni in ordine

**2. Principi/approccio (3-5 blocchi)**
- Contenuto: blocchi Label + Body brevi, es. principi di processo (site-first, scelta
  materiali, rigore indipendente dalla scala del progetto).
- Leva: risposta diretta ed esplicita all'obiezione #2 del brief ("sarò un lavoretto
  minore?") — almeno uno dei principi deve indirizzarla senza ambiguità.
- CTA: nessuno qui.

**3. Team (opzionale)**
- Contenuto: 2-4 ritratti trattati desaturati verso la palette dark (mai grid di avatar
  circolari stock), nome + ruolo in Label style.
- Leva: umanizzazione senza cliché corporate ("stock handshake photos" è negli
  anti-reference). Modulo esplicitamente **opzionale** — può essere omesso in fase di build se
  non c'è materiale fotografico coerente; non è bloccante per il gate.
- CTA: nessuno qui.

**4. CTA finale** — stesso pattern.

**5. Footer**

### Gerarchia informativa
Fiducia sul "perché siamo seri" (philosophy) → fiducia sul "come lavoriamo, a qualunque scala"
(principi, risponde a obiezione #2) → fiducia umana opzionale (team) → azione.

---

## 4. CONTACT

**Obiettivo di pagina:** unico gate di conversione del sito — massimizzare il submit del form
riducendo l'attrito e l'ansia ("vale la pena una call senza vedere un prezzo?").

### Above the fold
```
[Nav — invariata per coerenza di wayfinding, ma pagina minimale sotto]
[Intro: Headline "Request a consultation" + 1-2 righe: cosa succede dopo]
[Form: Name · Project type (select) · Location · Message]
[Bottone submit: "Request a consultation" — stesso testo del CTA in tutto il sito]
```
- Leva: l'intro risponde preventivamente all'obiezione #3 ("vale la pena una call prima di un
  prezzo?") inquadrando il form come primo passo a basso impegno, non come richiesta di
  preventivo. Micro-copy sotto il form: aspettativa temporale esplicita ("We'll be in touch
  within a few days") — riduce l'ansia del silenzio post-submit (rischio friction per un sito
  statico senza email tool automatico, vedi assunzione nel brief).
- **Nota CRO esplicita (tradeoff, non un errore):** il form ha 4 campi, sopra la soglia dei
  "max 3 obbligatori in fase top-of-funnel" di `00_cro_principles.md` §8/§9. Scelta consapevole:
  Contact non è un gate top-of-funnel ma l'unica pagina di conversione bottom-of-funnel del
  sito; "Project type" è un select (non testo libero) e qualifica il lead per lo studio senza
  aggiungere friction percepita significativa. Se in fase di copy/build si vuole ridurre
  ulteriormente, il candidato a diventare opzionale è "Location".
- CTA: il submit stesso è l'unico CTA della pagina — nessun link/uscita prima del bottone
  (00_cro §9: niente link che portano via dalla pagina prima del CTA). Footer qui resta
  minimale, senza invogliare a tornare ad altre pagine prima di aver inviato.

### Sezioni in ordine

**2. Stato post-submit**
- Contenuto: il form viene sostituito da un'unica frase quieta — "We'll be in touch within a
  few days." Nessun modal, nessuna checkmark animata, nessun coriandolo (coerente con
  `DESIGN.md` §5 "Contact form").
- Leva: chiusura del loop di fiducia aperto nell'intro — l'aspettativa dichiarata viene
  confermata subito dopo l'azione.

**3. Footer** — minimale, vedi §0.

### Gerarchia informativa
Aspettativa dichiarata (cosa succede dopo) → azione a basso attrito (form breve, select non
testo libero) → conferma immediata e quieta. Nessuna nuova obiezione introdotta: questa pagina
esiste per chiudere quelle già gestite altrove (Home §3, Studio §2).

---

## 5. Checklist self-check (00_cro_principles) applicata al mini-site

| Principio | Verifica |
|---|---|
| Above the fold risponde a "cosa/per chi/adesso" | Sì — Home hero |
| Un solo CTA primario, stesso testo | Sì — "Request a consultation" ovunque |
| CTA ripetuto ogni 2-3 sezioni, mai ogni sezione | Sì — nav + fine pagina (+ detail block su Projects) |
| CTA finale dopo gestione obiezioni | Sì — su Home e Projects |
| Social proof onesta, no numeri inventati | Sì — solo progetti trattati con rigore, disclaimer in footer |
| Max 4-5 obiezioni gestite | 3 obiezioni del brief, coperte su Home §3, Studio §2, Contact intro |
| Form max 3 campi top-of-funnel | Deroga motivata (4 campi, bottom-of-funnel) — vedi nota Contact |
| Mobile-first, CTA visibile above the fold anche a 375px | Sì — hero e form restano single-column, CTA non sotto il fold mobile |
| Nessun testo < 16px | Body minimo 17px da `DESIGN.md`, rispettato |

---

## 6. Da approvare (⟦GATE⟧)

Prima di passare a `/copy` (fase 6) e poi `/build` (fase 7), confermare:
1. Ordine sezioni per le 4 pagine come sopra (o segnalare modifiche).
2. Il trattamento "3 blocchi Approach" su Home come traduzione client-facing dei 3 punti di
   differenziazione del brief (non claim meta sul sito).
3. Deroga sul form Contact a 4 campi (vs. regola dei 3 campi top-of-funnel).
4. Modulo Team su Studio come opzionale, non bloccante.
