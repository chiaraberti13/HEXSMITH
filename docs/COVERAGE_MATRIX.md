# Matrice di copertura e migrazione — HEXSMITH (Web & Application Security Lab)

Stato verificato il 2026-12-05 su `main` (`7f3cca8`). Legenda: **D** disponibile e testato · **P** parziale · **PL** pianificato · **NA** non applicabile. Nessuna voce è "D" senza implementazione e test. Modello e standard: [LEARNING_MODEL.md](LEARNING_MODEL.md), [SCENARIO_STANDARD.md](SCENARIO_STANDARD.md).

## 1. Baseline

| Controllo | Esito (2026-12-05) |
|---|---|
| `tsc` typecheck, `eslint`, `prettier` sui file toccati | verdi |
| Test unitari (`vitest`) | 31 file, 178 test verdi |
| E2E (`playwright`: functional, a11y, a11y-responsive, privacy) | 28/28 verdi |
| Build (`tsc -b && vite build`, PWA + singlefile) | verde |
| Errori preesistenti noti | nessuno nella baseline; limiti elencati in ROADMAP |

Inventario: 19 operazioni del Workbench (base64/url/html/hex/unicode encode-decode, MD5, SHA-1/256/384/512, ispettori JWT, cookie, CSP, HTTP) · Recipe Builder con undo/redo, import/export, compatibilità CyberChef, link di condivisione (`#r=`) · 5 contesti XSS · 6 pacchetti payload didattici inerti · Defense Playground (sanitizzazione) · Regex Tester in Web Worker · Wizard · 4 moduli di studio (JWT, cookie, CSP, encoding; base+avanzato) · 4 famiglie di simulazione × 3 casi = 12 casi · 18 termini di glossario contestuale · IT/EN · PWA/offline.

## 2. AS-IS → TO-BE (nessuna rimozione silenziosa)

| AS-IS (scheda attuale) | TO-BE (macrosezione › sottosezione) | Azione | Alias / regressione |
|---|---|---|---|
| — | **Panoramica** (identità, percorsi, accesso rapido) | nuovo | — |
| Studio (`study`) | **Guida** (moduli) | conservare, estendere | `study` → `guide` |
| Trasforma (`transform`) | **Strumenti › Trasforma** | conservare | `transform` → `tools/transform` |
| Componi (`compose`) | **Strumenti › Componi** | conservare | `compose` → `tools/compose`; `#r=` invariato |
| Contesto XSS (`context`) | **Strumenti › Contesto XSS** | conservare | `context` → `tools/context` |
| Payload (`payloads`) | **Strumenti › Payload** | conservare | `payloads` → `tools/payloads` |
| Regex (`regex`) | **Strumenti › Regex** | conservare | `regex` → `tools/regex` |
| Playground (`playground`) | **Laboratori › Defense Playground** | ricollocare | `playground` → `labs/playground` |
| Simulazioni (`simulations`) | **Simulazioni** | conservare, estendere | `simulations` → `simulations` |
| Wizard / Aiuto / Guidata-Esperto | invariati (barra comune) | conservare | e2e esistenti |
| Glossario contestuale (18 termini) | **Glossario** A–Z + tooltip contestuali | estendere (senza perdere i tooltip) | — |
| — | **Verifica** (esercizi scenario-based) | nuovo | — |

## 3. Copertura dei dodici moduli specialistici

| # | Modulo | Guida | Strumento | Laboratorio | Simulazione | Verifica |
|---|---|---|---|---|---|---|
| 1 | Rappresentazione dati (bit, byte, ASCII, UTF-8, Unicode) | PL | P (unicode escape) | PL | — | PL |
| 2 | Encoding e decoding | D (base+avanzato) | D | PL (Encoding Lab) | D (3 casi) | D (3 esercizi) |
| 3 | Hashing e integrità | D (base+avanzato) | D (MD5, SHA-*) | D (SHA-256) | D (3 casi) | D (2 esercizi) |
| 4 | HMAC | PL | D (Workbench HMAC) | D (HMAC-SHA-256) | PL | PL |
| 5 | HTTP | D (base+avanzato) | D (ispettore HTTP) | D (Host Lab) | D (3 casi) | D (2 esercizi) |
| 6 | Cookie e sessioni | D | D | D (Cookie Lab) | D (3 casi) | D (4 esercizi) |
| 7 | JWT | D | D | PL | D (3 casi) | D (3 esercizi) |
| 8 | Browser security: SOP, CORS, CSP | P (solo CSP) | D (analizzatore CSP) | PL | D (CSP, 3 casi) | P (3 esercizi, solo CSP) |
| 9 | Sicurezza dell'input | PL | D (sanitizzazione) | D (Defense Playground) | PL | PL |
| 10 | XSS e injection | PL | D (XSS/Payload Explorer inerti) | PL | PL | PL |
| 11 | Regex / ReDoS | PL | D (worker con timeout) | PL | — | PL |
| 12 | Security assessment | PL | P (ReportView) | — | PL | PL |

Ambienti di simulazione (§6 del mandato): DevTools · HTTP Security Inspector · portale aziendale simulato · Secure Code Review — **tutti PL**. Obiettivo indicativo del mandato (12 moduli, ~10 laboratori, 4 ambienti, ≥ 24 casi) subordinato alla copertura effettiva: oggi 6 moduli con guida D, 5 laboratori D (Defense Playground, Cookie Lab, Host Lab, Hash Lab, HMAC Lab), 0 ambienti, 18 casi, 17 esercizi di verifica.

## 4. Verifiche manuali

Revisione tecnica e didattica dei contenuti, revisione linguistica IT/EN da parte di persone qualificate, prove con tecnologie assistive reali: **non svolte** (registrate come attività differite in ROADMAP).

## 5. Aggiornamento 2026-12-06

Nuovo laboratorio **Controllo degli accessi / IDOR** (`access`): API Lab sintetico, 3 policy lato server, motore puro testato (`src/lib/access-lab.test.ts`, `AccessLab.test.tsx`). Guida, simulazione, verifica e glossario collegati: PL. Catalogo requisiti del mandato: ROADMAP, sezione «Nuovi requisiti registrati sotto EV-04».
