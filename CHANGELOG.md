# Changelog

All notable changes to WebFang are documented in this file. The project follows [Semantic Versioning](https://semver.org/) and keeps this structure compatible with [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

Use this section only for changes already merged into `main` but not yet included in a tagged release.

### Added

- Guided practical simulations (`src/content/simulations.ts`, `Simulazioni` tab): four scenarios (JWT, cookies, CSP, encoding) with three cases each (correct / dangerous / ambiguous), run through the real operations on synthetic-only data (`.example` domains, RFC 5737 IPs); every case explains what you observe, what it means, what you cannot conclude and the recommended action, with difficulty and verdict filters. Dangers are never executed (no links opened, no commands run, no network). IT/EN parity and synthetic-data integrity are enforced by unit tests, plus an e2e flow and axe accessibility checks at 390 and 1280 px.
- Simulazioni pratiche guidate (`src/content/simulations.ts`, scheda `Simulazioni`): quattro scenari (JWT, cookie, CSP, codifiche) con tre casi ciascuno (corretto / pericoloso / ambiguo), eseguiti con le operazioni reali su dati esclusivamente sintetici (domini `.example`, IP RFC 5737); ogni caso spiega cosa osservi, cosa significa, cosa non puoi concludere e l'azione consigliata, con filtri per difficoltà e verdetto. I pericoli non vengono mai eseguiti (nessun link aperto, nessun comando lanciato, nessuna rete). La parità IT/EN e l'integrità dei dati sintetici sono verificate da test unitari, oltre a un flusso e2e e ai controlli di accessibilità axe a 390 e 1280 px.
- Local HTTP request inspector (`http-inspect`): parses a pasted textual request (method, target, version, headers) client-side, with no traffic, and flags interpretation ambiguities (missing/duplicate `Host`, `Content-Length` with `Transfer-Encoding` → request smuggling, CWE-444).
- Ispettore locale di richieste HTTP (`http-inspect`): analizza una richiesta testuale incollata (metodo, risorsa, versione, header) lato client, senza traffico, ed evidenzia ambiguità di interpretazione (`Host` assente/duplicato, `Content-Length` con `Transfer-Encoding` → request smuggling, CWE-444).
- MD5 hash operation (compatibility only), implemented dependency-free on the text/byte contract and verified against the RFC 1321 test vectors; its Defense panel states the algorithm is broken (CWE-327).
- Operazione di hash MD5 (solo compatibilità), implementata senza dipendenze sul contratto testo/byte e verificata sui vettori RFC 1321; il pannello Difesa ne dichiara la rottura (CWE-327).
- HMAC operation (SHA-1/256/384/512, RFC 2104 via WebCrypto). The secret key is a "secret parameter": entered only in the workbench and never serialized into the shared recipe URL or exported JSON.
- Operazione HMAC (SHA-1/256/384/512, RFC 2104 via WebCrypto). La chiave segreta è un "parametro segreto": si inserisce solo nel workbench e non viene mai serializzata nel link condiviso né nel JSON esportato.
- Format auto-detect ("Magic"): suggests the likely decoding operations (JWT, percent-encoding, HTML entities, Unicode escapes, hex, Base64) with a confidence level and a bilingual rationale, applied only after manual confirmation.
- Auto-detect del formato ("Magic"): propone le operazioni di decodifica probabili (JWT, percent-encoding, entità HTML, Unicode escape, hex, Base64) con livello di confidenza e spiegazione bilingue, applicate solo dopo conferma manuale.
- CyberChef recipe import (JSON format): maps the supported generic transforms (Base64/URL/HTML/Hex encode-decode, MD5, SHA1, SHA2, JWT Decode) into a WebFang recipe and reports any unsupported operations; wired into the recipe import with automatic format recognition.
- Import di ricette CyberChef (formato JSON): mappa le trasformazioni generiche supportate (Base64/URL/HTML/Hex encode-decode, MD5, SHA1, SHA2, JWT Decode) in una ricetta WebFang e segnala le operazioni non supportate; integrato nell'import con riconoscimento automatico del formato.
- In-app "request interpretation" diagram: an accessible, bilingual inline SVG shown next to the HTTP inspector, illustrating how a proxy rewrite can make proxy and application see different paths.
- Diagramma "interpretazione della richiesta" in-app: un SVG inline accessibile e bilingue mostrato accanto all'ispettore HTTP, che illustra come una riscrittura del proxy possa far vedere percorsi diversi a proxy e applicazione.
- Repository scaffolding and GitHub-facing governance aligned with the account template: bilingual `README.md` / `README.it.md` with the shared banner and badge row, `LICENSE` (GPL-3.0), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, this changelog, `descrizione.md`, `.github` templates (CODEOWNERS, issue/PR templates, labels, `security-exceptions.yml`), and the baseline tooling configuration.
- Scaffolding e governance GitHub-facing allineati al template dell'account: `README.md` / `README.it.md` bilingui con banner e riga di badge condivisi, `LICENSE` (GPL-3.0), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, questo changelog, `descrizione.md`, i template `.github` (CODEOWNERS, template issue/PR, label, `security-exceptions.yml`) e la configurazione di tooling di base.
- Project setup and roadmap document (`docs/ROADMAP.md`, v3.0): context → transformation → defense model, text/byte data contract, phased feasibility-first roadmap and KPIs.
- Documento di impostazione e roadmap (`docs/ROADMAP.md`, v3.0): modello contesto → trasformazione → difesa, contratto dati testo/byte, roadmap a fasi feasibility-first e KPI.
- Phase 0 application foundations: text/byte data contract (`src/core`), Base64 sample operation with tests, Vite + React 19 shell, inline Web Worker, PWA and single-file build variants with a build-time Content-Security-Policy.
- Fondamenta applicative di Fase 0: contratto dati testo/byte (`src/core`), operazione campione Base64 con test, impalcatura Vite + React 19, Web Worker inline, varianti di build PWA e single-file con Content-Security-Policy iniettata a build-time.

### Changed

- Redesigned the interface around a professional, technological design system ("cyber-slate"): cool slate neutrals with an azure primary accent (the "Fang") and a violet secondary, refined system-font typography (no runtime web fonts, preserving the no-network privacy guarantee), and consistent tokens for spacing, radius, elevation and motion. The language switch is now an IT/EN segmented control, the theme toggle uses sun (light) and moon (night) SVG icons, tabs scroll horizontally on narrow viewports, and the brand assets (banners, favicon, screenshots) were realigned. All text colors verified ≥ 4.5:1 in both themes.
- Ridisegnata l'interfaccia attorno a un design system professionale e tecnologico ("cyber-slate"): neutrali slate freddi con accento primario azzurro (il "Fang") e secondario violetto, tipografia di sistema curata (nessun web-font a runtime, così da preservare la promessa "niente rete"), e token coerenti per spazi, raggi, profondità e transizioni. Il selettore di lingua è ora un controllo segmentato IT/EN, il tema usa icone SVG sole (chiaro) e luna (notte), le tab scorrono orizzontalmente su viewport strette e gli asset di brand (banner, favicon, screenshot) sono stati riallineati. Tutti i colori-testo verificati ≥ 4.5:1 in entrambi i temi.
- Analyze reports (CSP, Set-Cookie, JWT) are now fully localized: value phrases follow the selected language instead of mixing Italian and English in the same text.
- I report di analisi (CSP, Set-Cookie, JWT) sono ora pienamente localizzati: le frasi dei valori seguono la lingua selezionata invece di mescolare italiano e inglese nello stesso testo.
- Updated `dompurify` from 3.2.6 to 3.5.0 to close the moderate XSS-bypass advisories affecting the sanitizer behind the Defense Playground.
- Aggiornata `dompurify` da 3.2.6 a 3.5.0 per chiudere gli advisory XSS moderati che toccavano il sanitizer del Defense Playground.
- Migrated `zod` from 3.24.1 to 4.6.7 to close the remaining high-severity memory-exhaustion advisory; `pnpm audit --prod` now reports no known vulnerabilities.
- Migrata `zod` da 3.24.1 a 4.6.7 per chiudere l'ultimo advisory high di esaurimento memoria; `pnpm audit --prod` non riporta più vulnerabilità note.

### Fixed

- Light-theme contrast: amber/bronze accents used as text (links, brand, output, active buttons, labels) fell below WCAG AA (3.07–3.38:1); darkened them to meet 4.5:1 on all light surfaces. Covered by a new 320 px + light-theme axe gate.
- Contrasto del tema chiaro: gli accenti ambra/bronzo usati come testo (link, brand, output, pulsanti attivi, etichette) erano sotto WCAG AA (3,07–3,38:1); scuriti per raggiungere 4,5:1 su tutte le superfici chiare. Coperto da un nuovo gate axe a 320 px e tema chiaro.

### Security

- Recipe import now bounds resource use before decompression, parsing and validation (compressed-hash cap, decompressed/imported JSON cap, per-parameter string and parameter-count limits), rejecting decompression bombs and oversized inputs with a `too-large` outcome.
- L'import delle ricette ora limita le risorse prima di decomprimere, parsare e validare (tetto sulla hash compressa, tetto sul JSON decompresso/importato, limiti su lunghezza parametro e numero di parametri), rifiutando bombe di decompressione e input sovradimensionati con l'esito `too-large`.
