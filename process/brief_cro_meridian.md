## Brief CRO — Meridian (mini-site, 4 pagine)

**Data:** 2026-09-19
**Versione:** 1.0

### Obiettivo
Il visitatore compila e invia il form "Request a consultation" in fondo alla pagina Contact.

### Audience
Due personas (da `PRODUCT.md` / `context/brand/business_strategy.md`):
- **The Private Client** — 35-55, alto reddito, prima commessa a questa scala. Awareness:
  *solution aware* (sa di volere un architetto/interior designer, sta valutando quale).
- **The Development Lead** — developer/PM boutique commerciale-hospitality. Awareness:
  *product aware* (valuta più studi in parallelo, cerca fit rapido).

**Obiezioni principali:**
1. "Come faccio a sapere se questo studio gestisce progetti della mia scala/tipo?"
2. "Sarò solo un lavoretto minore nella loro lista clienti?"
3. "Vale la pena una call prima ancora di vedere un prezzo indicativo?"

### Sorgente di traffico
Referral/diretto — chi arriva dal case study (GitHub/portfolio) o da un link diretto, già
predisposto ad approfondire. Nessun ads message-match da rispettare; il focus resta su
chiarezza e fiducia immediata, non su corrispondenza con un annuncio.

### Offerta
Consulenza iniziale gratuita (commitment: prenotare una call, non un acquisto). Nessun prezzo
mostrato sul sito — l'accesso al prezzo è gated dietro la consulenza.

### KPI
Conversion rate sul submit del form Contact. Nessun baseline (progetto nuovo) — sarà la
metrica primaria una volta deployato.

### Differenziazione
- Identità visiva dark/atmosferica invece del look chiaro/arioso di default degli studi
  di architettura
- Un solo CTA coerente ("Request a consultation") invece di CTA sparsi (newsletter, social,
  download…)
- Motion usato per rivelare i progetti, non per decorare l'interfaccia

### Social proof disponibile
`[DATO DA VERIFICARE]` — brand fittizio creato come case study di portfolio front-end/design.
Nessun numero, testimonianza o logo cliente reale esiste: dove il layout richiede social
proof, verrà usato contenuto esplicitamente fittizio (progetti/case study inventati per
l'esercizio, coerenti nello stile ma non presentati come dati reali).

### Vincoli
- Mini-site statico, 4 pagine: Home, Projects, Studio, Contact
- Copy in inglese (target audience internazionale del case study)
- Stack: no auth/DB, hosting Vercel free tier, repo pubblico GitHub
- Identità dark-by-default, tipografia editoriale, motion GSAP/ScrollTrigger con rispetto di
  `prefers-reduced-motion`
- WCAG AA minimo

### Assunzioni esplicite
- ASSUNTO — dopo il submit del form, lo studio risponde entro pochi giorni per fissare la
  call (nessun follow-up automatico/email tool, essendo sito statico senza backend)
- ASSUNTO — "Projects" mostra 4-6 progetti fittizi con dettagli plausibili (materiali,
  metratura, location-type) coerenti col tone of voice, chiaramente parte dell'esercizio
  creativo e non spacciati per dati reali
- ASSUNTO — nessun vincolo di deadline: il progetto procede a ritmo del case study, non di
  un cliente con scadenza

### Gap informativi
- GAP — impatto basso: nessun vincolo su un page builder specifico; si procede con build
  custom (HTML/CSS o React, deciso in fase 7 `/build`)
- GAP — impatto basso: nessun competitor reale nominato (brand fittizio); la differenziazione
  sopra è sufficiente per guidare le scelte di design/copy
