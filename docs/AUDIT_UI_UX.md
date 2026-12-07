# Audit UI/UX e Visual Design — 2026-12-07

Competenze applicate come prospettive di revisione (UI/UX/Visual Design, Design System, Responsive, Accessibilità, Frontend, Visual QA): vedi [COMPETENZE.md](COMPETENZE.md). Pianificazione: [ROADMAP.md](ROADMAP.md). **Nessuna revisione umana di design o accessibilità è stata svolta.**

## Metodo (applicazione effettivamente renderizzata)
- Build di produzione servita con `vite preview`; Chromium (Playwright) con harness di misura geometrica sulla pagina renderizzata: overflow orizzontale del documento, controlli fuori viewport (esclusi i contenitori scrollabili), target interattivi < 44 CSS px, testo troncato, pulsanti adiacenti a < 4 px o sovrapposti.
- Matrice: 18 rotte (7 sezioni, 5 strumenti, 8 laboratori, simulazioni, glossario, verifica) × larghezze 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560, 3840 × tema scuro/chiaro × IT/EN (passata completa: scuro/IT; passata mirata: chiaro/EN a 320, 390, 768, 1280, 3840).
- Screenshot a pieno schermo a 320, 390 e 1440 (scuro/IT) e campioni a 1024, 2560, 3840 (Light/EN e Dark/IT), esaminati visivamente prima e dopo.
- Gate esistenti: axe WCAG 2 AA (`e2e/a11y*.spec.ts`, ora anche su `flow`, `access`, `terminal`), E2E funzionali e privacy, `pnpm ds:check`.
- **Non eseguiti:** Firefox e WebKit, dispositivi reali, zoom browser al 200% e ingrandimento del testo di sistema, orientamento landscape su mobile reale, tecnologie assistive reali, stampa e `forced-colors`. Restano verifiche differite (DS-03/04/05).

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
| UI-10 | Media | Prove cross-browser, zoom 200%, text scaling, landscape su dispositivi reali, forced-colors e stampa non eseguite. | TODO | DS-03/04/05; baseline visiva Light/Dark × IT/EN (DS-04) ancora assente. |

## Falsi positivi del harness (non difetti)
Segmenti contigui di `ds-seg` e schede dell'header (progettati adiacenti), testo `sr-only` e URL con ellissi nel pannello DevTools (voluto, con testo completo nel DOM).

## Criteri di chiusura dell'audit
Chiuso solo quando: KIT-01/02 risolti nel canonico e sincronizzati; matrice completa su Firefox/WebKit; zoom 200% e text scaling verificati; baseline di regressione visiva presente e verde. Fino ad allora l'audit è **PARTIAL**: le correzioni sopra sono applicate e verificate in Chromium con le evidenze elencate.
