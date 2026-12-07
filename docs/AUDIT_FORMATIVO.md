# Audit formativo — matrice per famiglia di contenuti

Applicazione del vincolo inderogabile in [AGENTS.md](../AGENTS.md) (comprensione tecnica, sperimentazione, analisi della sicurezza applicativa). Fonte unica di pianificazione: [ROADMAP.md](ROADMAP.md); competenze: [COMPETENZE.md](COMPETENZE.md).

**Come si legge.** Ogni riga è una famiglia di contenuti, strumenti, laboratori o simulazioni. Ogni cella riporta uno stato: **OK** (criterio verificato, con evidenza), **PARZ** (verificato in parte o con difetti noti), **NV** (non verificato: nessuna evidenza raccolta), **NA** (non applicabile). Nessuna cella è OK senza evidenza rintracciabile; la revisione è automatizzata e di un singolo revisore: **nessuna revisione umana tecnica, didattica o linguistica è stata svolta**.

**Criteri.** C1 correttezza tecnica · C2 utilità concreta · C3 riproducibilità · C4 conformità agli standard · C5 isolamento · C6 realismo delle interfacce · C7 progressione · C8 qualità dei distrattori · C9 feedback · C10 accessibilità · C11 parità IT/EN.

**Evidenze trasversali verificate (2026-12-07).** C11: parità chiavi e segnaposto automatizzata (`src/i18n/index.test.ts`); 259 test unitari/componente in 51 file; 45 E2E Chromium verdi, con controllo axe WCAG 2 AA sulle rotte elencate in `e2e/a11y.spec.ts` e controlli «nessuna richiesta esterna» (`e2e/privacy.spec.ts`, `e2e/http-flow.spec.ts`, `e2e/terminal.spec.ts`). Firefox e WebKit non eseguiti. Tecnologie assistive reali non provate.

| Famiglia | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | C11 | Note / difetti aperti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Encoding/decoding (Base64, URL, HTML, hex, Unicode) | OK (test unitari) | OK | OK | PARZ (RFC 4648/3986 non ricontrollati in rete) | OK | NA | PARZ | NA | PARZ | OK (axe) | OK | Il laboratorio di confronto encoding è PL |
| Hashing (MD5, SHA-*) e Hash Lab | OK (vettori RFC 1321 / WebCrypto) | OK | OK | PARZ | OK | NA | PARZ | NV | PARZ | PARZ (axe sullo strumento, non sul lab) | OK | MD5/SHA-1 etichettati come legacy (CWE-327) |
| HMAC e HMAC Lab | OK (RFC 2104, vettori) | OK | OK | PARZ | OK (chiave mai in URL/export) | NA | PARZ | NV | PARZ | NV | OK | Guida HMAC autonoma assente |
| JWT (ispettore e simulazione) | OK | OK | OK | PARZ (RFC 7519) | OK | PARZ | PARZ | NV | PARZ | OK | OK | «decodifica ≠ verifica» esplicito nel terminale e nella guida |
| Cookie (ispettore, Cookie Lab, mockup Application→Cookies) | OK | OK | OK | PARZ (RFC 6265bis) | OK | OK (DevTools) | PARZ | NV | PARZ | OK (axe, corretto 2026-12-06) | OK | |
| CSP (analizzatore, simulazione) | OK | OK | OK | PARZ (CSP L3) | OK | PARZ | PARZ | NV | PARZ | OK | OK | «CSP ≠ sanitizzazione» in `flow` |
| CORS (analizzatore, simulazione) | OK | OK | OK | PARZ (Fetch/RFC 6454/CWE-942 non aperti in rete) | OK | PARZ | PARZ | NV | PARZ | NV | OK | «CORS ≠ autorizzazione» in `flow`; nessun laboratorio dedicato |
| HTTP (ispettore, Host Lab, mockup Network→Headers) | OK | OK | OK | PARZ (RFC 9110/9112) | OK | OK (DevTools) | PARZ | NV | PARZ | NV | OK | |
| Flusso HTTP (`flow`: browser → WAF → server) | OK (test motore) | OK | OK (deterministico) | PARZ | OK (E2E senza rete) | OK | PARZ | NA | OK (osservazioni con limiti) | OK (axe) | OK | Nessuna revisione umana; caso ambiguo e cambio lingua non coperti da E2E |
| Terminale virtuale (`terminal`) | OK (digest, magic bytes, xxd reali) | OK | OK | PARZ (formati output non confrontati con le versioni reali dei tool) | OK (insieme chiuso, E2E senza rete) | OK | PARZ | NA | OK (debrief «non concludibile») | OK (axe) | OK (chiave `hint.lab.terminal` corretta il 2026-12-07, vedi UI-01) | Nessun comando di scrittura o rete; mondo `.example`/RFC 5737 |
| Controllo accessi / IDOR (`access`) | OK (test motore) | OK | OK | PARZ (OWASP API1/A01, CWE-639 non citati nel contenuto) | OK | PARZ (non è una console API reale) | PARZ | NA | PARZ | OK (axe) | OK | Glossario, guida, simulazione e verifica collegate assenti |
| Regex tester (worker, timeout) | PARZ | OK | OK | NA | OK | NA | NA | NA | PARZ | OK (axe) | OK | Test dedicati su timeout e limiti da aggiungere (P0) |
| Contesti XSS e payload didattici inerti | PARZ | PARZ | OK | PARZ (OWASP, CWE-79) | OK (inerti, DOMPurify, preview isolata da verificare) | PARZ | PARZ | NA | PARZ | OK (axe) | OK | Non c'è ancora un laboratorio vulnerabile/sicuro con verifica della correzione |
| Defense Playground (sanitizzazione) | OK | OK | OK | PARZ | OK | NA | PARZ | NA | PARZ | OK (axe) | OK | |
| Simulazioni esistenti (30 casi, finestra terminale con comando inerte) | PARZ (eseguono l'operazione reale) | PARZ | OK | NV | OK | **PARZ**: comando fisso, non un terminale interattivo | NV | NA | OK (note «cosa NON puoi concludere») | OK (axe) | OK | Da convertire a strumenti interattivi reali (vincolo sulle simulazioni) |
| Verifica (20 esercizi, 3 opzioni) | PARZ | PARZ | OK | NV | OK | NA | PARZ | **DIFETTO** (vedi sotto) | OK (spiegazione per ogni alternativa) | OK (axe) | OK | Vedi difetti QA-FORM-01 |
| Glossario | NV | PARZ | OK | NV | OK | NA | NV | NA | NA | OK (axe) | OK | 28 voci contro circa 180 previste; nessuna revisione terminologica |
| Guida (8 moduli, 2 livelli) | NV | PARZ | OK | NV | OK | NA | PARZ | NA | NA | OK (axe) | OK | Mancano moduli su rappresentazione dati, DNS, TLS, XSS/SQLi/CSRF, API, artefatti |
| Traffic Inspector, Artifact Explorer grafico, Web Security Lab, console proxy/WAF | — | — | — | — | — | — | — | — | — | — | — | **Non implementati** (EV-04-TRF/ART/WEB/CON) |

## Difetti registrati

| ID | Gravità | Difetto | Evidenza | Correzione / criterio di chiusura |
|---|---|---|---|---|
| QA-FORM-01 | Alta · **CORRETTO 2026-12-07 (FEATURE_DONE)** | Qualità dei quesiti: solo 3 opzioni per esercizio (`ASSESSMENT_OPTIONS = 3`); posizione della risposta giusta sbilanciata (indice 0: 8, 1: 9, 2: 3 su 20); nei 13 esercizi analizzabili in IT la risposta corretta è l'unica più lunga in 9 casi e l'unica più corta in 1 (indizio di lunghezza). Misura eseguita il 2026-12-07 su `assess.<id>.o<n>` del catalogo italiano; 7 esercizi non analizzati per formato del catalogo. | script di misura dell'audit, riproducibile | Portare a 4 opzioni, bilanciare la posizione, riscrivere i distrattori con errori concettuali reali e lunghezze comparabili, aggiungere un test automatico di lunghezza e posizione (IT/EN). | **Esito:** 20 esercizi a 4 opzioni (nuovo distrattore per esercizio, spiegazione per ogni alternativa, IT+EN); posizione corretta 5/5/5/5 su 20; riscritti 13 esercizi con distrattori e risposta di lunghezza comparabile; risposta unica più lunga: IT 15→2 su 20, EN 15→4 (soglia 35%); test `catalog.test.ts` «free of positional and length cues». **Resta** (QA-FORM-03): 3 esercizi `concept` non partono da un artefatto leggibile; revisione madrelingua dei nuovi distrattori.
| QA-FORM-02 | Media | Le simulazioni esistenti mostrano un comando fisso in una finestra terminale: contrario al vincolo «strumenti reali, mondo finto». | `SimulationExplorer.tsx` | Sostituire con strumenti interattivi (terminale/DevTools/ispettore) dello stesso motore, con obiettivi tracciati dagli eventi. |
| QA-FORM-03 | Media · **CORRETTO 2026-12-07 (FEATURE_DONE)** | Esercizi non partono da artefatti leggibili in modo uniforme (alcuni sono concettuali: 3 `concept` su 20). | `assessment.ts` | Riformulare partendo da richieste, log, token o configurazioni. | **Esito:** i 3 esercizi `concept` ora partono da un artefatto: un JWT sintetico con segmenti Base64URL reali (`jwt-decode-not-verify`), una richiesta `fetch` con risposta 200 senza header `Access-Control-*` (`cors-sop-default`), un campo di export con il valore Base64 (`encoding-base64`); tipo → `evidence`; test «starts every exercise from a readable artifact». **Resta:** revisione madrelingua.
| QA-FORM-04 | Media | Riferimenti a standard (RFC, OWASP, CWE, Fetch) non verificati in rete e non uniformemente presenti nei contenuti. | ROADMAP, tranche CORS | Verificare e registrare URL, versione e claim supportato. |
| QA-FORM-05 | Bassa | Progressione non documentata: nessuna mappa dai dati ai protocolli, ai controlli, alle vulnerabilità e agli artefatti. | assenza di documento | Aggiungere mappa di progressione alla guida e ai percorsi (EV-05). |

## Procedura di applicazione
1. A ogni nuova famiglia o modifica sostanziale: aggiungere o aggiornare la riga, compilare ogni criterio con OK/PARZ/NV/NA e l'evidenza.
2. Un percorso formativo non è «pronto» se un criterio applicabile è PARZ o NV senza un difetto registrato con criterio di chiusura.
3. Ogni difetto va anche in ROADMAP con ID, priorità, test ed evidenza; le correzioni aggiornano la matrice nello stesso commit.
4. Le revisioni umane (tecnica, didattica, linguistica, tecnologie assistive) restano voci differite finché non svolte realmente.
