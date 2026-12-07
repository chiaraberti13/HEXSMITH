# Audit UI/UX e Visual Design — 2026-12-07

Competenze applicate come prospettive di revisione (UI/UX/Visual Design, Design System, Responsive, Accessibilità, Frontend, Visual QA): vedi [COMPETENZE.md](COMPETENZE.md). Pianificazione: [ROADMAP.md](ROADMAP.md). **Nessuna revisione umana di design o accessibilità è stata svolta.**

## Metodo (applicazione effettivamente renderizzata)
- Build di produzione servita con `vite preview`; Chromium (Playwright) con harness di misura geometrica sulla pagina renderizzata: overflow orizzontale del documento, controlli fuori viewport (esclusi i contenitori scrollabili), target interattivi < 44 CSS px, testo troncato, pulsanti adiacenti a < 4 px o sovrapposti.
- Matrice: 18 rotte (7 sezioni, 5 strumenti, 8 laboratori, simulazioni, glossario, verifica) × larghezze 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560, 3840 × tema scuro/chiaro × IT/EN (passata completa: scuro/IT; passata mirata: chiaro/EN a 320, 390, 768, 1280, 3840).
- Screenshot a pieno schermo a 320, 390 e 1440 (scuro/IT) e campioni a 1024, 2560, 3840 (Light/EN e Dark/IT), esaminati visivamente prima e dopo.
- Gate esistenti: axe WCAG 2 AA (`e2e/a11y*.spec.ts`, ora anche su `flow`, `access`, `terminal`), E2E funzionali e privacy, `pnpm ds:check`.
- **Non eseguiti localmente:** Firefox e WebKit (browser non scaricabili; coperti dalla CI, vedi matrice sotto), dispositivi reali, zoom browser al 200% e ingrandimento del testo di sistema, orientamento landscape su mobile reale, tecnologie assistive reali, stampa e `forced-colors`. Restano verifiche differite (DS-03/04/05).

## Riferimento canonico
`COMPTIA-SECURITY-SY0-701` (clone locale, sola lettura). I 9 file del kit (`src/ds/*`, `public/ds-theme-init.js`) sono **identici byte per byte** al canonico e `pnpm ds:check` è verde: nessuna deriva del design system. Le divergenze si trovano solo nel CSS applicativo (`src/index.css`, classi `wf-*`), che qui è stato corretto senza toccare il kit.

## Misure prima/dopo (passata scuro/IT, 11 larghezze × 18 rotte)
| Controllo | Prima | Dopo |
|---|---|---|
| Overflow orizzontale del documento (320 px) | 9 rotte (5–7 px) | **0** |
| Controlli fuori viewport | 9 | **0** |
| Etichette distinte di target < 44 px | 54 | 24, **tutte del kit** (header e schede principali) |
| Chiave i18n grezza visibile nell'interfaccia | 1 (`hint.lab.terminal`) | **0** |
| Passata chiaro/EN (320, 390, 768, 1280, 3840) | — | 0 overflow, 0 fuori viewport |

## Criticità e stato
| ID | Gravità | Criticità (evidenza) | Stato | Intervento |
|---|---|---|---|---|
| UI-01 | Alta | Banner del laboratorio Terminale con chiave grezza `hint.lab.terminal` (screenshot 1440 scuro/IT): la chiave era stata registrata come `hint.lab.term`. Non rilevata da test o parità IT/EN perché le chiavi dinamiche non erano verificate. | **FEATURE_DONE** | Chiave corretta; nuovo test `src/i18n/keys-used.test.ts` (ogni `t('…')` letterale esiste; ogni laboratorio ha titolo e hint). |
| UI-02 | Alta | Overflow a 320 px su tutti i laboratori (sottoscheda con titolo lungo) e su Payload (selettore + «Copia» non andavano a capo; pulsante tagliato fuori schermo). | **FEATURE_DONE** | Titolo del terminale abbreviato; `.wf-subtabs .ds-subtab` con `flex-basis` e testo a capo; `.wf-fix__controls` con `flex-wrap`. |
| UI-03 | Media | Sottoschede da 36 px (kit) e righe sbilanciate (screenshot 390/1440): target sotto il criterio 44 px, allineamento irregolare. | **FEATURE_DONE** | Override applicativo `min-height: var(--ds-control-min)`, griglia flessibile a larghezza minima 11rem. Il kit non è stato modificato. |
| UI-04 | Media | Campi con etichetta affiancata che andava a capo su tre righe a 390 px (es. «Content-Security-Policy»). | **FEATURE_DONE** | `.wf-lab__select` in colonna (etichetta sopra, controllo a tutta larghezza fino a 28rem); caselle e radio a 44 px; gruppi di radio in colonna; checkbox accanto a select su una linea di base comune. |
| UI-05 | Media | Schede DevTools: «Taccuino» tagliata a 320 px; target < 44 px. | **FEATURE_DONE** | `flex-wrap` e 44 px minimi, bordo attivo preservato. |
| UI-06 | Media | Liste di evidenze e taccuino come testo continuo con pulsanti a metà frase (screenshot 390/3840). | **FEATURE_DONE** | Nuovo pattern `wf-evidence` (testo + azione, separatori, a capo ordinato). |
| UI-07 | Media | A 3840 px il contenuto occupava circa un quarto dello schermo con testo minuscolo (screenshot 3840). | **FEATURE_DONE** | Scala uniforme dell'interfaccia (`zoom` 1,35 da 2560 px e 1,75 da 3200 px); verificato a 2560 e 3840, nessun overflow. Da verificare su Firefox/WebKit. |
| UI-08 | Bassa | Spazio assente tra il terminale e la nota «Mondo simulato»; elenco obiettivi senza ritmo verticale. | **FEATURE_DONE** | Spaziature con token `--ds-space-*`. |
| KIT-01 | Media | Il design system dichiara 44 px minimi, ma il kit stesso definisce controlli dell'header a 32 px (IT/EN, tema, 36 px il menu), schede principali a 28 px e `ds-subtab` a 36 px. 24 etichette in 11 larghezze. Soddisfano WCAG 2.5.8 AA (24 px) ma non il criterio di prodotto. | **BLOCKED (kit canonico)** | Va risolto in `COMPTIA-SECURITY-SY0-701` e propagato con `ds:sync`: aree di tocco estese (pseudo-elemento) senza cambiare l'aspetto compatto. Il checkout è in sola lettura in questa sessione. |
| KIT-02 | Bassa | A 320 px il testo «Hexsmith» del brand risulta troncato (`ds-brand-text`, 54 occorrenze). Il kit lo dichiara «untruncated»: da verificare in canonico. | TODO | Segnalare al canonico. |
| UI-09 | Media | Le simulazioni esistenti sono ancora una finestra con comando fisso (non è un difetto grafico ma di realismo). | TODO | QA-FORM-02. |
| UI-10 | Media | Zoom 200%, text scaling, landscape su dispositivi reali, forced-colors e stampa non eseguiti; misure geometriche dell'audit solo su Chromium. | TODO | DS-03/05. Baseline visiva (DS-04) e gate E2E su tre browser ora presenti: vedi sezione dedicata. |

## Baseline visiva (DS-04) e matrice cross-browser (2026-12-07)

**Baseline visiva.** `e2e/visual.spec.ts` confronta 36 screenshot a pagina intera: Light/Dark × IT/EN × (desktop 1280 px: Panoramica, Flusso HTTP, Terminale, Simulazioni, Verifica; mobile 390 px: Panoramica, Flusso HTTP, Terminale, Payload). Opt-in e solo Chromium (`pnpm test:visual`, rigenerazione con `pnpm test:visual:update`), perché l'output a pixel dipende da browser e sistema. Snapshot in `e2e/visual.spec.ts-snapshots/` (8,8 MB). Evidenze: generata e rieseguita con 36/36 confronti identici; **controllo negativo** con una modifica CSS temporanea (padding dei pannelli) → rilevati l'11% di pixel diversi e il cambio di altezza della pagina. Soglia `maxDiffPixelRatio` 0,002. In CI il job `visual` è **non bloccante**: l'esito sul runner GitHub dirà se il rendering coincide con quello locale; in caso di diff la baseline va rigenerata sul runner dopo ispezione, mai silenziata.

**Matrice cross-browser.**
| Verifica | Chromium | Firefox | WebKit | Evidenza |
|---|---|---|---|---|
| E2E funzionali, privacy («nessuna rete»), axe WCAG 2 AA, navigazione (45 test) | OK | OK | OK | CI run `47834058637` sul commit `e2c5067`: «135 passed» = 45 × 3 browser (log del job `end-to-end`) |
| Gate di layout (`e2e/layout.spec.ts`: 18 rotte × 320/390/768/1280, nessun overflow né controllo fuori viewport) | OK (locale) | in CI | in CI | Locale: verde; Firefox e WebKit non installabili nella sessione (download bloccato dalla rete), girano nel job CI |
| Misure geometriche dell'audit (target 44 px, troncamenti, spaziatura) | OK | NV | NV | Solo harness locale Chromium |
| Baseline visiva | OK (locale) | NA | NA | Solo Chromium per scelta |
| Dispositivi reali, zoom 200%, text scaling, forced-colors, stampa | NV | NV | NV | Non eseguiti |

Nota: il job CI `lint · typecheck · format · test · build` era rosso su `main` per un solo file non formattato (`HttpLab.tsx`, controllo `prettier --check`): corretto il 2026-12-07.

## Falsi positivi del harness (non difetti)
Segmenti contigui di `ds-seg` e schede dell'header (progettati adiacenti), testo `sr-only` e URL con ellissi nel pannello DevTools (voluto, con testo completo nel DOM).

## Criteri di chiusura dell'audit
Chiuso solo quando: KIT-01/02 risolti nel canonico e sincronizzati; esito del gate di layout e del job visivo confermato sul runner CI; zoom 200% e text scaling verificati. Fino ad allora l'audit è **PARTIAL**: le correzioni sopra sono applicate e verificate in Chromium con le evidenze elencate.

## Esito gate cross-browser CI (run 47836333945) e correzione

- Difetti reali trovati dalla CI: Chromium con scrollbar classiche (Verifica, +1px a 320: `span.wf-chip` +15px) e WebKit (Guida +81px a 320, +11px a 390; min-content di `.wf-select`/item flex).
- Correzione: `.wf-sim__badges` con `flex-wrap`; catena flex/grid con `min-width:0; max-width:100%`.
- Verifica locale: layout gate Chromium, 261 test unitari, lint, typecheck, prettier, baseline visiva invariata (36/36). Conferma Firefox/WebKit: attesa dal nuovo run CI.
- Run `1e2024d`: Chromium e Firefox passano il gate di layout; resta WebKit Guida (+81px @320, +11px @390). Seconda correzione: bottoni della Guida con testo che va a capo, griglia checklist con `minmax(0,1fr)`. Conferma WebKit: attesa dalla CI.
- Run `9a59711` (gate diagnostico): ipotesi «drawer chiuso del kit» **smentita** (il drawer è già clippato; nessun box né testo esce dal viewport). I diagnostici successivi (`3fec349`, `d2275b4`, `79305dd`, `23ce117`) hanno isolato il pannello controlli della Guida (`section.wf-panel`, sw384/cw286 @320). Causa più plausibile: larghezza dell'opzione più lunga del `<select>` dei moduli (~401px) mantenuta da WebKit nell'overflow del contenitore (`overflow:hidden` sul select ignorato). Correzione: `.wf-study__controls { overflow-x: clip }`. **KIT-03 ritirato** (non è un difetto del kit).

- **Esito finale cross-browser (run su `a6ec099`):** job `end-to-end` **verde** su Chromium, Firefox e WebKit (45 test × 3 browser, incl. gate di layout 18 rotte × 4 larghezze). La causa esatta dell'overflow WebKit resta un'inferenza: il fix è verificato dall'esito del gate, non da un'ispezione diretta di WebKit.
- **Verifica differita VIS-CI-01:** il job `visual` fallisce su tutti i 36 screenshot perché la baseline locale (Chromium sandbox, scrollbar overlay) differisce dal runner CI. Rigenerare la baseline dal runner richiede il download dell'artifact `visual-diffs` (bloccato dalla rete del sandbox, host blob Azure non consentito). Criterio di chiusura: baseline committata generata sul runner e job `visual` verde, poi promosso a bloccante nella fase finale.
