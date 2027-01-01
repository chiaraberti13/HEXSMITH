<p align="center"><sub>Progetto · documento di impostazione e roadmap · v3.0 · 2026-10-30</sub></p>

# 🦷 Hexsmith — Offensive Web Toolkit

## Tranche UX-NAV — catalogo e navigazione operativa (2026-12-21)

**FEATURE_DONE — validazione finale parziale.** Su richiesta diretta, riprogettata la navigazione di HEXSMITH mantenendo l'identità dell'ecosistema e le cinque voci Dashboard, Manuale, Pratica, Verifica, Glossario (IT/EN). La Dashboard mostra accessi alle tre famiglie di pratica e progressi effettivi della verifica; il catalogo offre categorie, conteggi, ricerca multi-parola e filtro per stadio dei laboratori. Ogni attività ha un titolo proprio, ritorno esplicito al catalogo e alla Dashboard, selettore dei laboratori compatto e istruzioni guidate richiudibili. I deep link preesistenti e lo stato degli strumenti restano compatibili. Il drawer mobile usa nuovamente la misura del kit, senza override CSS che ne causava la chiusura immediata. Nessuna modifica ai motori, al kit canonico o all'isolamento locale.

**Evidenze:** 432 test unitari/componente, typecheck e build PWA verdi; controllo integrità DS (9 file) e contrasto (110 coppie) eseguiti. Suite Chromium: 70 E2E verdi (36 confronti pixel opt-in non eseguiti), inclusi privacy, Dashboard/catalogo/lab, categorie, selettori e controlli axe/layout. Screenshot di Dashboard/catalogo/terminale ispezionati a 390 e 1280 px; terminale affiancato agli obiettivi su desktop. Vedi [audit UI/UX](AUDIT_UI_UX.md) e [audit formativo](AUDIT_FORMATIVO.md). Restano differiti Firefox/WebKit, dispositivi reali, tecnologie assistive e rigenerazione baseline visiva sul runner. Non si dichiara una validazione umana indipendente.

## 🎯 Direttiva trasversale — pratica interattiva, hands-on e animazioni (2026-12-20)

**Riferimenti.** Grafica e design system: **OSI-CYBER-EXPLORER** (fonte canonica, invariata). Pratica, interattività e animazioni: ispirazione da **TryHackMe** e **duckintel.io** (riferimenti esterni; alla data non raggiungibili dall'ambiente di sviluppo di sessione — verificarne i pattern su fonte primaria prima di adottarli). Esemplare interno già allineato: **SOC-VIRTUAL-ACADEMY** (missioni evidence-first, identità «Command Center» con movimento sobrio guidato dallo stato).

**Obiettivo (permanente).** Elevare la pratica a esperienza *hands-on* in stile TryHackMe, mantenendo la grafica OSI:
- compiti con **risposta ricavata dall'evidenza** (formato atteso, varianti equivalenti, verifica immediata, «usa questo valore» dallo strumento), oltre alle scelte con distrattori motivati per interpretazione e decisione;
- **strumenti reali nel contesto** su **dati sintetici**, superfici etichettate «Simulazione», elaborazione locale e nessuna richiesta esterna (terminale, DevTools, ispettori di rete e di artefatti, playback del flusso HTTP browser→WAF→server);
- **progressione guidata → autonoma**, suggerimenti graduati, avanzamento visibile e salvato;
- **animazioni sobrie guidate dallo stato** (reveal scaglionato, transizioni, feedback corretto/errato, playback di flusso), nel rispetto di `prefers-reduced-motion` e senza regressioni di accessibilità o di performance.

**Vincolo di governance (permanente).** Chiunque acceda a questo repository **continua o migliora** il lavoro e **registra SEMPRE l'avanzamento in questo stesso file** (`docs/ROADMAP.md`), applicando il **team multidisciplinare** di [COMPETENZE.md](COMPETENZE.md) con attivazione selettiva (interviene solo il ruolo pertinente). Non creare roadmap parallele o file di stato duplicati. Pubblicare ogni tranche verificata su `main` (`git push origin HEAD:main`, mai force push) e verificare lo SHA remoto. Distinguere completamento funzionale da validazione finale; non dichiarare concluso ciò che non è stato verificato.


> **Trasforma una stringa, capisci cosa cambia e impara quale difesa serve nel contesto giusto.**
> *Transform a string, understand what changes, and learn which defense fits the right context.*

**Nome:** `Hexsmith` — nome proprio e indipendente, non legato all'ecosistema Olympus. Evoca "il morso sul web": corto, aggressivo, memorabile. Disponibilità: non risultano tool di sicurezza affermati con questo nome (solo un piccolo toolkit OSINT omonimo e non confermato, in ambito diverso). Resta modificabile.

> 🧭 **In una riga:** un "coltellino svizzero" per la sicurezza offensiva del web, **nel browser** (elaborazione locale), con **ogni trasformazione legata al suo contesto e alla sua difesa**, bello e usabile **anche da chi non è esperto**.

> 📌 **Cosa è cambiato dalla v2.1 (sintesi delle revisioni).** L'identità non è "tante operazioni" ma il collegamento **contesto → trasformazione → difesa**. L'MVP è stato **ristretto a tre flussi impeccabili**. La promessa "privacy totale" è stata **corretta** in una formulazione verificabile. È stato aggiunto un **modello dati testo/byte** prima di ampliare la UI. La roadmap parte da una **prova di fattibilità** e sposta i ruoli in appendice. Il team passa da ~20 ruoli a **3 cappelli realistici**. La licenza consigliata diventa **Apache-2.0**. Sono entrate killer feature (importer CyberChef, wizard per principianti, PWA anticipata, Defense Playground).

---

## 🎯 Obiettivi e target

**Cosa è e perché.** Hexsmith è un toolkit di sicurezza web offensiva che gira **interamente nel browser**: decodifica, trasforma e spiega stringhe e token del web, legando ogni tecnica al suo contesto d'uso e alla sua **difesa**. **Problema risolto:** capire *cosa* cambia in una stringa, *dove* è pertinente e *come* ci si difende, senza inviare input, token o chiavi a un server. **Target:** professionisti di security (bug bounty, pentest), sviluppatori non specialisti e **principianti**, con modalità guidata, esempi pronti e un wizard. È anche un progetto da **portfolio**: deve risultare chiaro e curato al primo sguardo per utenti e valutatori/recruiter. Questi obiettivi sono il filtro con cui si accetta o si scarta ogni proposta.

---

## Evoluzione a laboratorio specialistico (mandato CYBERSECURITY_SUITE_EVOLUTION)

**Obiettivo.** Evolvere Hexsmith in un laboratorio specialistico di Web & Application Security, autonomo ma coerente con la suite: sette macrosezioni (Panoramica, Guida, Strumenti, Laboratori, Simulazioni, Glossario, Verifica), catena didattica Guida → Strumento → Laboratorio → Simulazione → Verifica → Ripasso, nessuna funzione esistente rimossa. Riferimenti in sola lettura: OSI-CYBER-EXPLORER e COMPTIA-SECURITY-SY0-701.

**Baseline verificata (2026-12-05, `main` `7f3cca8`).** 31 file e 178 unit test verdi (rieseguiti oggi); 28 test e2e Chromium (functional, a11y, a11y-responsive, privacy), ultimo run completo verde nella sessione; build `tsc -b && vite build` verde. Inventario e mappa di migrazione in [COVERAGE_MATRIX.md](COVERAGE_MATRIX.md).

**Priorità.** (1) navigazione a sette sezioni con alias per le schede attuali (`study`, `transform`, `compose`, `context`, `payloads`, `regex`, `playground`, `simulations`) preservando `#r=`; (2) fetta verticale sul modulo Cookie e sessioni (guida, ispettore, laboratorio, simulazione, glossario, verifica); (3) pagina Glossario A–Z e sezione Verifica; (4) moduli mancanti: rappresentazione dati, hashing/HMAC con UI, HTTP, SOP/CORS, sicurezza dell'input, XSS/injection, security assessment.

**Avanzamento (2026-12-05).** EV-02 e EV-03 implementati in `src/navigation.ts` (rotte `#/<sezione>[/<elemento>]`, tabella `ROUTE_ALIASES`, link `#recipe=` → Strumenti/Componi), `Overview`, `GlossaryPage`, `AssessmentView`, `CookieLab` (motore `src/lib/cookie-lab.ts`, riuso dell'ispettore cookie), contenuti `src/content/{labs,assessment}.ts` e cataloghi `src/i18n/learning.ts`. Verifiche eseguite: 38 file e 217 unit test verdi, `tsc` ed `eslint` puliti, build verde, 40 e2e Chromium verdi (functional, a11y, a11y-responsive, privacy, navigation), header misurato a 360–1920 px senza overflow (inline da 1180 px). Lo stato dello store usa solo id esercizio, esito e giorno (test e2e). Restano non verificate: revisione umana tecnica/didattica/linguistica, tecnologie assistive reali, dispositivi reali.

**Stato consolidato (2026-12-15).** *Feature-complete, non ancora production-ready.* Pubblicato su `main` e verificato CI verde cross-browser (quality + e2e Firefox/WebKit/Chromium): **EV-04 tool set completo** — Web Security Lab `websec`/`sqli`/`csrf` (modelli chiusi con motori reali), `artifact` (byte magici, hash, IOC, redazione), `traffic` (dissettori reali DNS/TLS/HTTP su cattura sintetica), `proxy` (WAF a firme con normalizzazione/evasione/falsi positivi); **glossario 117 voci / 11 categorie** con backlink bidirezionali; **EV-05 (parziale):** mappa di progressione nella Panoramica, «Explain My Mistake» nella Verifica, ricerca globale con deep-link al glossario, export JSON del report del lab `flow`. Suite: **385 unit/component test** verdi, build PWA+single-file, `ds:check` kit v2.0.0 intatto. **EV-04-NET** chiuso come coperto da `flow` (confronto prima/dopo) + `proxy`/`flow` (HTTP+WAF): i soli pannelli Security/Storage non sono stati duplicati come inspector separato (vincolo anti-ridondanza AGENTS.md). **Resta per il production-ready (EV-07, vincolato a risorse esterne non disponibili in sessione):** verifica degli URL delle referenze (rete), revisione umana tecnica/didattica/linguistica, test con tecnologie assistive e dispositivi reali, Lighthouse, rigenerazione della baseline visiva su runner (VIS-CI-01), deploy/rollback e tag, attivazione dei gate CI bloccanti definitivi. **EV-05 residuo (rifinitura a valore marginale):** livelli, Decision Replay, salvataggio file/stampa (progressione intra-modulo chiusa il 2026-12-16). Punto di ripresa: partire da EV-07 quando le risorse esterne sono disponibili; in alternativa, una voce EV-05 di rifinitura su richiesta esplicita.

**Verifica evidenze integrate (2026-12-17).** Riallineato a `main` (`807b5ae`) e rieseguita la baseline su checkout pulito: `tsc -b` pulito, **401 unit/component test verdi (71 file)**, `eslint` 0, build PWA+single-file verde, `ds:check` kit v2.0.0 intatto (9 file). Tentato in sessione l'unico sottotask EV-07 non vincolato a risorse esterne — **Lighthouse** sulla build di produzione (`vite preview`, Chromium headless locale): **Accessibilità 100** e **Best Practices 96** stabili; **Performance non attendibile in sandbox** (due run: 68 e 92, differenza quasi tutta in Total Blocking Time 840→110 ms per contesa di CPU del container), LCP ~3,3 s, CLS 0, precache 1135 KiB (coerente con l'avviso bundle >500 kB già tracciato). Conclusione: il KPI Performance ≥ 90 resta da misurare su **runner stabile** (voce già differita), mentre Accessibilità/Best Practices sono confermate. Nessuna modifica al codice: solo verifica. Nota del team (Release Engineer, QA Lead): evitata la duplicazione del Web Security Lab — un motore `websec-lab.ts` abbozzato in parallelo è stato **scartato** perché i motori `websec-xss.ts`/`websec-sqli.ts`/`websec-csrf.ts` erano già presenti e più completi (vincolo anti-ridondanza AGENTS.md).

**Tranche EV-07 — verifica in rete degli URL degli standard (2026-12-17).** Abilitati in sessione i soli host ufficiali (`www.rfc-editor.org`, `datatracker.ietf.org`, `cwe.mitre.org`, `owasp.org`, `www.w3.org`, `fetch.spec.whatwg.org`) e verificato ogni URL di `src/content/references.ts` (HTTP 200 + titolo combaciante). **25/29 confermate:** 12 RFC, 10 CWE (catalogo 5.1), CSP Level 3, Fetch Standard e **API1:2023** (confermata sulla fonte ufficiale OWASP su **GitHub** `OWASP/API-Security`, poiché `owasp.org` → 403 «Vercel Security Checkpoint» anti-bot). Aggiunti i campi `url` e `verifiedOn` alle voci verificate. Le **4 voci OWASP Top 10 2021** (A01/A02/A03/A05) restano `verificationBlocked: true`: owasp.org bot-walled e il repo `OWASP/Top10` non serve più i sorgenti 2021 perché l'**edizione 2021 è superata dal Top 10 2025** (README ufficiale, 2026-12). Scoperta tracciata come backlog: valutare la migrazione delle citazioni all'edizione 2025. Non si dichiara verificato ciò che non lo è. Corretto il titolo di CWE-942 su quello ufficiale («Permissive Cross-domain Security Policy with Untrusted Domains»). Gli URL verificati sono ora **link cliccabili** (nuova scheda, `rel=noopener noreferrer`) nella pagina Glossario. Test `references.test.ts` aggiornato (9 test: URL https, verifica XOR blocco, solo Top10-2021 bloccate, URL CWE per numero). Verifiche: `tsc -b` pulito, **404 unit/component test** verdi, `eslint` 0, build PWA+single-file verde. QA-FORM-04 → quasi completa (resta la conferma manuale delle 4 voci Top 10 2021, oppure la migrazione al 2025). EV-07: avanzata la verifica referenze; restano gli item vincolati a risorse esterne (revisione umana, dispositivi/AT reali, Lighthouse su runner, baseline visiva CI, deploy/rollback+tag, gate CI definitivi).

**Tranche EV-07 — migrazione citazioni OWASP Top 10 2025 (2026-12-17).** Chiusa la voce di backlog della tranche precedente: poiché il Top 10 2021 è ufficialmente **superato** dal Top 10 2025, le 4 citazioni del registro sono state **migrate all'edizione 2025** e verificate sulla fonte ufficiale OWASP su **GitHub** — branch `gh-pages` del repo `OWASP/Top10` (`raw.githubusercontent.com/OWASP/Top10/gh-pages/2025/<capitolo>/index.html`, HTTP 200 + intestazione «A0x:2025 …» combaciante), con URL canonico a `owasp.org/Top10/2025/`. Rinumerazione verificata: Broken Access Control A01→**A01**, Cryptographic Failures A02→**A04**, Injection A03→**A05**, Security Misconfiguration A05→**A02**. Gli `id` interni del registro restano stabili (chiavi opache, commentate). **Tutte le 29 referenze ora portano `verifiedOn`; nessuna resta `verificationBlocked`.** `references.ts` (intestazione + 4 voci), `references.test.ts` (pattern codice OWASP → `A\d{2}:2025`, nuovo test «OWASP Top 10 migrate al 2025 + URL canonico 2025 + verificate, zero bloccate»), `docs/AUDIT_FORMATIVO.md` (C4 + QA-FORM-04 → **COMPLETA 29/29**) aggiornati. Verifiche: `prettier --check` pulito, `tsc -b` pulito, **404 unit/component test** verdi, `eslint` 0, **build PWA+single-file** verde. QA-FORM-04 → **completa**. EV-07: restano solo gli item vincolati a risorse esterne (revisione umana, dispositivi/AT reali, Lighthouse su runner, baseline visiva CI, deploy/rollback+tag, gate CI definitivi).

**Tranche EV-07 — verifiche finali eseguibili in sessione (2026-12-17).** Revisione dell'intero backlog EV-07 e classificazione per eseguibilità reale (nessuna simulazione al posto di una verifica che richiede ambiente reale). **Eseguite con evidenza reale:** (1) **installazione da checkout pulito** — clone fresco di `main` (`4f027c0`) in directory isolata, `pnpm install --frozen-lockfile` OK, `pnpm build` (tsc -b + Vite + PWA + single-file) OK, **404 test** verdi (71 file), `eslint` 0, `ds:check` kit v2.0.0 intatto (9 file); (2) **supply-chain** — `pnpm audit --prod`: nessuna vulnerabilità nota; (3) **assenza di segreti** — scansione pattern (chiavi AWS/GCP/Slack/GitHub, PEM, JWT) sul tree versionato: nessun segreto reale (gli unici match sono JWT **sintetici** didattici, etichettati «dati sintetici», issuer `.example`); (4) **README bilingue** — link reciproci IT↔EN presenti, licenza GPL-3.0 coerente, parità chiavi/segnaposto IT/EN coperta dal test automatico `src/i18n/index.test.ts`. **Finding risolto (demo URL):** dopo aver abilitato i due host Vercel (approvazione utente), verifica in rete — **`https://hexsmith-eta.vercel.app/`** è la demo reale (HTTP 200, titolo e build Vite/PWA coerenti con il repo), come già indicato nei README; `https://hexsmith.vercel.app/` (ipotizzato in una nota precedente) è un **progetto estraneo** (Next.js/Clerk, «Build anything with AI») e la nota è stata corretta. Resta aperto solo il sottoitem REL-01 della corrispondenza demo↔commit di release e del rollback (richiede accesso al deploy). **Confermato bloccato a risorse esterne:** revisione umana (QA-01), tecnologie assistive e dispositivi reali (UI-10/DS-03/DS-05), Lighthouse Performance su runner stabile (A11y 100 / Best Practices 96 già confermati; Performance inattendibile in container), baseline visiva CI (VIS-CI-01, rigenerabile solo dal runner), cross-browser Firefox/WebKit (solo Chromium preinstallato), deploy/rollback + tag (REL-01), attivazione gate CI bloccanti definitivi (governance + autorizzazione). Nessuna modifica al codice: sola verifica.

**Tranche UI-03 — menu principale snellito a 5 voci (2026-12-17).** Su richiesta («snellisci il menu principale, è troppa roba e sembra ripetersi», con riferimento ai due siti di esempio) e scelta esplicita dell'utente in sede di opzioni (**«5 voci»**), la navigazione di primo livello passa da **7 a 5 voci**: `Panoramica · Guida · Pratica · Glossario · Verifica`. La nuova voce **«Pratica»** accorpa i tre spazi operativi (Strumenti + Laboratori + Simulazioni), prima tre tab separate, con uno **switch d'area interno** (segmented control `ds-seg` del kit DS, `role="group"`/`aria-pressed`, classe applicativa `wf-areaseg`) tra l'intestazione comune (occhiello «PRATICA» + titolo dell'area attiva) e il contenuto. La voce «Pratica» è attiva quando `section ∈ {tools, labs, simulations}` e **ricorda l'ultima area visitata** (`lastPracticeSection`), così il click la riapre dov'era. **Routing invariato:** `navigation.ts` (SECTIONS/rotte/alias) non è stato toccato, quindi **tutti i deep-link storici restano validi** (`#/tools/…`, `#/labs/…`, `#/simulations`, più i vecchi id `#transform`, `#playground`, `#study`…). Conservati il montaggio persistente del pannello Strumenti (stato Workbench/ricetta non perso) e la navigazione principale a `role="tab"` (l'E2E dipende da `getByRole('tab')`); etichette ARIA dei pannelli ri-puntate alla tab «Pratica». Nuova chiave i18n `section.practice` (IT «Pratica» / EN «Practice»), parità verificata. **Nessuna modifica al kit DS.** Verifiche: `prettier --write` pulito, `tsc -b` pulito, test mirati `navigation.test.ts` + `i18n/index.test.ts` verdi, `eslint` 0, **build PWA+single-file** verde, **E2E Chromium 32/32 verdi** (`navigation.spec` deep-link + `a11y.spec` axe WCAG 2 AA su tutte le 23 viste), reso verificato con screenshot desktop 1280 e mobile 390 (controllo **«0 richieste esterne»**). Baseline visiva (`visual.spec.ts`) da rigenerare sul runner (VIS-CI-01, già differita). Nessun dato reale, nessun segreto.

**Tranche UI-02 — sottomenu Laboratori raggruppato e gerarchizzato (2026-12-17).** Su richiesta («ottimizza il menu accorpando le voci… controlla UX/UI, elementi non gerarchizzati soprattutto nei sottomenu»), con riferimento ai pattern a sezioni etichettate di SOC Virtual Academy e BiteRadar (quest'ultimo ispezionato nel checkout locale: layout a `section`/card con intestazione). Il sottomenu dei Laboratori era una **griglia piatta di 14 pill** di pari larghezza, senza gerarchia. Ora è **raggruppato per i 4 stadi di progressione** (fonte dichiarativa già esistente `content/progression.ts`: `data → protocols → controls → vulnerabilities`): ogni gruppo ha un'intestazione a occhiello teal (etichetta stadio i18n, riuso delle chiavi `progression.stage.*`) e la **propria `tablist`** con le sole schede pertinenti. `SubTabs` esteso con una modalità `groups` (ogni gruppo è una tablist ARIA autonoma con `aria-labelledby` sull'intestazione, roving tabindex per gruppo, prima scheda raggiungibile se nessuna è attiva nel gruppo); la modalità piatta `items` resta per gli Strumenti. Schede dimensionate al contenuto e allineate a sinistra (classe applicativa `wf-labnav` in `index.css`, **nessuna modifica al kit DS**). Nessun lab perso (tutti i 14 coperti da `LAB_STAGE`), navigazione per `role="tab"` invariata. Verifiche: `prettier --check` pulito, `tsc -b` pulito, **404 unit/component test** verdi, `eslint` 0, **build PWA+single-file** verde, **E2E Chromium verdi** (navigazione, **axe WCAG 2 AA** su tutte le rotte lab, **gate layout** nessun overflow), reso verificato con screenshot Light desktop 1280 e mobile 390 (controllo «0 richieste esterne»). Baseline visiva (`visual.spec.ts`) da rigenerare sul runner (VIS-CI-01, già differita). Nessun dato reale, nessun segreto.

**Tranche EV-04-GLO — categoria glossario `access` (2026-12-17).** Chiuso il gap della famiglia `access` segnalato dall'[audit formativo](AUDIT_FORMATIVO.md) (il lab `access` aveva `glossary: []` e mancavano del tutto i termini IDOR/BOLA/controllo accessi). Nuova categoria glossario `access` (glossario a **121 voci / 12 categorie**) con 4 termini ad alto valore didattico: `access-control` (controllo accessi lato server, Broken Access Control), `idor` (CWE-639, chiave controllata dall'utente senza controllo di autorizzazione), `bola` (OWASP API1:2023, controparte lato API dell'IDOR) e `authorization-vs-authentication` (distinzione authN/authZ, distrattore chiave del mandato: «un id valido non implica il diritto di accesso»). Definizioni bilingui sintetiche con i codici degli standard **come testo** (nessun URL inventato). **Collegamento bidirezionale glossario↔standard:** aggiunta la mappa `GLOSSARY_CATEGORY_FAMILY['access'] = 'access'`, così i termini mostrano i badge A01:2025 / API1:2023 / **CWE-639** presi da `references.ts`; **CWE-639 aggiunta al registro referenze** (famiglia `access`, prima con sole voci OWASP) e **verificata in rete** su `cwe.mitre.org` (HTTP 200, titolo ufficiale «Authorization Bypass Through User-Controlled Key», catalogo 5.1) → registro a **30 referenze, tutte `verifiedOn`**. Backlink dal lab `access` (`labs.ts`, pulsanti «correlati» nel Glossario); invariante `study.test.ts` soddisfatto (ogni termine referenziato da un lab). Verifiche: `prettier --check` pulito, `tsc -b` pulito, **404 unit/component test** verdi (conteggi glossario derivati da `GLOSSARY`, parità chiavi/segnaposto IT/EN), `eslint` 0, **build PWA+single-file** verde, `ds:check` kit v2.0.0 intatto. Nessun tocco a `App.tsx`/DS/CSS (sessione parallela), nessun dato reale, nessun segreto. Resta per `access`: guida/simulazione/verifica dedicate.

**Tranche EV-04 HTTP (2026-12-05).** Aggiunti guida IT/EN, tre simulazioni collegate all’ispettore HTTP, due esercizi e due termini. Test: 217 unit/component test verdi, più un nuovo test mirato sulle tre fixture (9/9 test HTTP); build e lint verdi. Laboratorio HTTP interattivo ancora da realizzare.

**Tranche laboratorio HTTP (2026-12-05).** Esperimento Host singolo/assente/duplicato con previsione, confronto mediante ispettore reale, reset e collegamenti a guida, simulazione e verifica. IT/EN; 221 test verdi (40 file), typecheck, lint e build verdi. Corretto anche il controllo TypeScript del test delle fixture HTTP precedente. E2E e verifica manuale differiti.

**Tranche hashing (2026-12-05).** Guida IT/EN, tre scenari, due esercizi, due termini e laboratorio SHA-256 con confronto di digest reali (testo identico, modificato, spazio finale), previsione e reset. 223 test verdi in 42 file; typecheck, lint e build verdi. Avviso non bloccante Vite sul bundle oltre 500 kB da valutare in EV-05; E2E differiti.

**Tranche laboratorio HMAC (2026-12-05).** Confronto HMAC-SHA-256 reale con tre fixture sintetiche, previsione, feedback e reset; collegato al modulo hashing. 225 test verdi in 44 file, typecheck, lint e build verdi. Guida HMAC autonoma, simulazioni e verifica dedicate ancora da completare. E2E differiti.

**Tranche SOP/CORS (2026-12-05).** Nuovo modulo `cors` end-to-end: motore puro `src/lib/cors.ts` (`parseCorsHeaders`/`corsReport` + operazione `cors-analyze` nel catalogo) che analizza header CORS sintetici e la decisione del browser (origine riflessa, jolly `*`, origine `null`, jolly con credenziali, metodi/header jolly); guida allo studio bilingue a due livelli con checklist; simulazione `cors` con tre casi (allowlist/correct, riflessione+credenziali/dangerous, jolly senza credenziali/ambiguous) che eseguono l'operazione reale su dati sintetici (`.example`); 6 termini di glossario nella nuova categoria `cors` (SOP, CORS, ACAO, ACAC, preflight, riflessione) e 3 esercizi di verifica (base concept/evidence, avanzato uncertainty). Verifiche: typecheck pulito, 233 unit/component test verdi in 45 file (+8 `src/lib/cors.test.ts`), lint, build e `prettier --check` verdi. E2E differiti al consolidamento (EV-05). Avviso Vite bundle >500 kB preesistente (EV-05). Riferimenti citati (Fetch Standard WHATWG, RFC 6454, CWE-942) non aperti dalla rete della sessione: da verificare in EV-07.

**Tranche mockup terminale simulazioni (2026-12-05).** Le simulazioni passano da pannelli chiari a una **finestra terminale** coerente: `SimulationExplorer` avvolge il comando inerte e l'output reale in un frame `.wf-term` con barra del titolo (pallini, titolo «hexsmith · shell simulata», indicatore «Simulazione»), prompt `$` e superficie «code» scura in Light e Dark (come impone il design system per i terminali). Nessun cambiamento al motore: l'operazione continua a girare davvero (es. `jwt-inspect` decodifica i token sintetici) e il `ReportView` resta leggibile su scuro grazie a override di colore scoped. Due nuove chiavi i18n (`sim.termTitle`, `sim.simTag`) in IT/EN. Verifiche: typecheck pulito, 233 unit/component test verdi in 45 file (parità i18n inclusa), lint e `prettier --check` verdi, build PWA+single-file verde; reso verificato con screenshot Light/Dark dello scenario JWT. E2E differiti.

**Tranche mockup browser DevTools HTTP (2026-12-05).** Il laboratorio HTTP (`HttpLab`) passa da `<pre>` spoglio a un **pannello browser DevTools «Rete → Intestazioni»**: barra del browser con URL sintetico della richiesta (`https://portal.example/account`), indicatore «Simulazione», scheda «Rete» attiva, sezione «Generale» (URL e metodo della richiesta) e «Intestazioni della richiesta» con le intestazioni effettive — nel caso Host duplicato si vedono entrambe le righe `Host`, che è esattamente il punto didattico. Cornice onesta (ispezionare le intestazioni di una richiesta è ciò che mostra DevTools) e senza modifiche al motore: il parsing è solo presentazionale sull'`input` prodotto da `evaluateHttpLab`, superficie «code» scura coerente in Light e Dark. Dieci nuove chiavi i18n `lab.http.dt.*` in IT/EN (parità preservata). Verifiche: typecheck pulito, 233 test verdi in 45 file, lint e build PWA+single-file verdi; reso verificato con screenshot Light/Dark del caso Host duplicato. E2E differiti.

**Tranche mockup DevTools cookie (2026-12-05).** Il laboratorio Cookie (`CookieLab`) aggiunge una **tabella browser DevTools «Applicazione → Cookie»**: barra con titolo e indicatore «Simulazione», scheda «Cookie» attiva e una riga con Nome, Valore, Dominio, Percorso, HttpOnly, Secure, SameSite che riflette in tempo reale gli attributi commutati (spunta ✓ per i flag, «(solo host)» quando manca Domain). Quando la configurazione è rifiutata dal browser (regole `__Host-`, SameSite=None senza Secure) la tabella mostra lo stato vuoto onesto «nessuna voce memorizzata» accanto alla spiegazione esistente. Cornice onesta (è dove il browser espone i cookie) e senza modifiche al motore: gli attributi sono derivati dalla stessa config di `buildSetCookie`; l'header `Set-Cookie` testuale resta sopra. Undici nuove chiavi i18n `lab.cookie.dt.*` in IT/EN (parità preservata). Verifiche: typecheck pulito, 233 test verdi in 45 file (CookieLab 7/7), lint e build verdi; reso verificato con screenshot Light/Dark del preset «solida». E2E differiti.

**Tranche laboratorio controllo accessi / IDOR (2026-12-06, mandato HEXSMITH-CHECKLIST).** Nuovo laboratorio `access` (API Lab, modello puro `src/lib/access-lab.ts`, `AccessLab`): tre policy lato server (solo UI, solo autenticazione, verifica di proprietà), tre chiamanti più sessione assente, oggetti sintetici e oggetto inesistente; previsione, esito (401/403/404/200), motivazione e verdetto «accesso non conforme» (IDOR/BOLA). Nessuna rete né persistenza; IT/EN con parità. Test: +6 (5 motore, 1 componente), totale 239 in 47 file; typecheck, lint, build PWA e single-file verdi. E2E, glossario dedicato (IDOR, BOLA, autorizzazione), guida, simulazione e verifica collegate: ancora da fare.

**Tranche HTTP Flow Lab / HS-G01 (2026-12-06).** Dalla chat di progetto: la simulazione è un *ambiente virtuale* in cui ispezionare, decidere e vedere le conseguenze, non un quiz con cornice. Nuovo laboratorio `flow` («Flusso HTTP: browser → WAF → server»): motore puro `src/lib/http-flow.ts` (richieste sintetiche `account`/`search`/`profile`, politiche cookie, CSP, CORS, WAF off/rileva/blocca, codifica dell'output; osservazioni con ID stabili, log UTC, diff rispetto alla configurazione debole, report Markdown con escaping) e componente `HttpFlowLab` (pannello DevTools con barra indirizzo inerte, diagramma di flusso come elenco ordinato accessibile, schede Intestazioni/Log/Confronto/Taccuino, Evidence Notebook con fatti e ipotesi separati e confidenza, anteprima e copia del report). Messaggi didattici: CSP non è sanitizzazione, CORS non è autorizzazione (il server elabora comunque), un segnale WAF non prova un exploit. Nessuna rete, nessuna persistenza, nessuna esecuzione. IT/EN. Test: 247 unit/componente in 49 file, **43 E2E Chromium** (incluso `e2e/http-flow.spec.ts` con controllo «nessuna richiesta esterna» e axe sui laboratori `flow` e `access`); typecheck, lint, build PWA e single-file verdi. HS-G01: FEATURE_DONE (restano caso ambiguo, cambio lingua in e2e, WebKit/Firefox). EV-04-NET: PARTIAL.

**Correzioni E2E (2026-12-06).** Trovati 6 E2E rossi già su `main` (la roadmap li dava verdi): contrasto 1,96:1 dei tag «Simulazione» su superficie scura (`.wf-devtools__tag`, `.wf-term__tag`, ora con token `--ds-code-*`), area scrollabile della tabella cookie non focalizzabile a 320 px (ora `role=region` con `tabIndex`), due test datati che assumevano JWT come primo scenario/modulo (ora navigano a `#/simulations/jwt` e `#/guide/jwt`). Nota operativa: `playwright.config.ts` riusa un `vite preview` già attivo sulla porta 4173 (`reuseExistingServer`); un server residuo serve un `dist` vecchio e produce falsi esiti, quindi terminarlo prima degli E2E.

**Vincolo di prodotto: strumenti reali, mondo finto (2026-12-06, richiesta esplicita).** Le simulazioni riproducono fedelmente strumenti veri e calcolano davvero su dati sintetici; nessun quiz con cornice, nessun output pre-scritto al posto di un calcolo, nessuna rete reale. Testo normativo in `CLAUDE.md`. Applicazione: laboratorio `terminal` («Terminale virtuale»): motore `src/lib/vterm.ts` con 16 comandi a insieme chiuso (`file` con magic bytes reali, `xxd` nel formato reale, `strings`, `sha256sum`/`sha1sum`/`md5sum` con digest reali, `base64`, `jwt decode`, `curl` sul mondo simulato, `dig` su zona sintetica, `openssl s_client` con certificati fittizi), caso 001 con cinque obiettivi tracciati dagli eventi dei tool e debrief «osservato / non concludibile»; HS-G02 (artefatto con estensione e firma incoerenti, confronto hash, IOC, nessuna apertura) FEATURE_DONE nel terminale. Test: 259 unit/componente in 51 file, 45 E2E Chromium (nuovi `e2e/terminal.spec.ts` e axe sul terminale). **Backlog derivato:** convertire le simulazioni esistenti (finestra terminale con comando inerte in `SimulationExplorer`) verso strumenti interattivi reali; aggiungere Traffic Inspector (pcap sintetico con dissettori reali), Artifact Explorer grafico, proxy HTTP in stile intercettazione e console WAF, tutti con lo stesso vincolo (EV-04-TRF/ART/CON).

**Baseline visiva e matrice cross-browser (2026-12-07).** DS-04: baseline Light/Dark × IT/EN di 36 screenshot (`e2e/visual.spec.ts`, `pnpm test:visual`), controllo negativo superato; **FEATURE_DONE** localmente, job CI `visual` non bloccante e **rosso sul runner** (36/36 screenshot diversi da quelli locali): attività differita VIS-CI-01 (rigenerare la baseline dal runner, criterio in [AUDIT_UI_UX.md](AUDIT_UI_UX.md)). DS-05 (parte cross-browser): il job CI `end-to-end` ha eseguito 45 test × Chromium, Firefox e WebKit = 135 verdi sul commit `e2c5067` (run `47834058637`); nuovo gate `e2e/layout.spec.ts` (nessun overflow su 18 rotte × 4 larghezze) per i tre browser: verde in locale su Chromium, Firefox/WebKit: **verdi in CI sul commit `a6ec099`** dopo quattro correzioni (chip della Verifica, catena flex `min-width:0`, clip del pannello controlli della Guida per WebKit); causa WebKit dedotta, non ispezionata direttamente. Corretto il job di formato (rosso per `HttpLab.tsx`). Restano DS-03/05: zoom 200%, text scaling, forced-colors, stampa, dispositivi reali, tecnologie assistive, revisione madrelingua degli `aria-label`; Lighthouse su produzione (ultima misura storica Performance 99, Accessibilità 100, Best Practices 96, da rieseguire). Dettagli in [AUDIT_UI_UX.md](AUDIT_UI_UX.md).

**QA-FORM-02 avviato (2026-12-07).** Il terminale virtuale è ora un componente riusabile (`TerminalWindow`) con workspace isolato; le simulazioni con un equivalente reale (SHA-256, MD5, Base64, JWT) mostrano il comando vero nel terminale isolato, confrontabile con l'output dell'operazione. Verifiche: 268 unit, 48 E2E Chromium (axe e gate di layout inclusi sulla nuova rotta), baseline visiva invariata (36/36); confermato in CI su Chromium, Firefox e WebKit (commit `afa7d88`). Esteso ai casi cookie, CSP e CORS con `curl -i` verso un server sintetico `case.example` (271 unit, 50 E2E Chromium). Stato: PARTIAL; restano HTTP grezzo e URL/hex (nessun equivalente fedele) (nessun equivalente fedele). Obiettivi tracciati dagli eventi reali del comando (non da pulsanti) per ogni caso con strumento reale: 273 unit, 50 E2E Chromium; `37491a1` confermato in CI su Chromium, Firefox e WebKit.

**QA-FORM-03 chiuso (2026-12-07).** I 3 esercizi `concept` della Verifica partono ora da artefatti leggibili (token JWT sintetico, richiesta/risposta HTTP, campo di export); nessun esercizio di tipo `concept` (test di regressione). QA-FORM-01 confermato anche in CI: job `end-to-end` verde su Chromium, Firefox e WebKit sul commit `c6b2a7b`. Verifiche locali: 263 unit, 46 E2E Chromium, baseline Verifica rigenerata. Stato: FEATURE_DONE.

**QA-FORM-01 chiuso (2026-12-07).** Verifica portata a 4 opzioni per esercizio con distrattori realistici (errori concettuali: algoritmo robusto ≠ origine autenticata, iss ≠ firma, cache ≠ exp ignorato, riflessione dell'origine ≠ allowlist, ecc.), posizione della risposta bilanciata 5/5/5/5, indizio di lunghezza rimosso (risposta più lunga: IT 2/20, EN 4/20; soglia 35%) e test automatico di regressione. Verifiche: 262 unit, 46 E2E Chromium, baseline visiva Verifica rigenerata (4 scatti). Stato: FEATURE_DONE; resta QA-FORM-03 (esercizi `concept` → artefatti) e revisione linguistica madrelingua.

**Audit UI/UX e Visual Design (2026-12-07).** Registrato in [AUDIT_UI_UX.md](AUDIT_UI_UX.md) con metodo, misure prima/dopo ed evidenze (18 rotte × 11 larghezze 320–3840 × Light/Dark × IT/EN, screenshot, axe). Kit del design system identico al canonico (`ds:check` verde, nessuna deriva). Corretti nel CSS applicativo senza toccare il kit: UI-01 chiave i18n grezza nel mio laboratorio Terminale (con nuovo test `keys-used.test.ts`), UI-02 overflow a 320 px (9 rotte → 0), UI-03/04/05/06/08 sottoschede, campi, schede DevTools, liste di evidenze e spaziature a 44 px, UI-07 scala uniforme da 2560 px. Verifiche: 261 unit in 52 file, 45 E2E Chromium (axe), `ds:check`. **Aperti:** KIT-01 (controlli del kit a 32/28/36 px contro il criterio 44 px, da risolvere nel repository canonico), KIT-02 (brand troncato a 320 px), UI-09 (simulazioni esistenti, QA-FORM-02), UI-10 (Firefox/WebKit, zoom 200%, text scaling, dispositivi reali, forced-colors, stampa, baseline visiva DS-04). Stato audit: PARTIAL.

**Vincolo formativo e audit (2026-12-07).** Aggiunto in `AGENTS.md` il vincolo inderogabile su comprensione tecnica, sperimentazione e analisi della sicurezza applicativa; creata la matrice [AUDIT_FORMATIVO.md](AUDIT_FORMATIVO.md) con 17 famiglie e 11 criteri. Prima applicazione, difetti registrati: **QA-FORM-01 (P0)** qualità dei quesiti (3 opzioni, posizione della risposta sbilanciata, risposta corretta la più lunga in 9 casi su 13 analizzati), **QA-FORM-02** simulazioni esistenti con comando fisso, QA-FORM-03 esercizi concettuali, QA-FORM-04 riferimenti non verificati, QA-FORM-05 progressione non documentata. Stato: TODO. Nessuna correzione ancora applicata; nessuna revisione umana svolta.

**Revisione intermedia multidisciplinare (2026-12-12).** Revisione con le prospettive Product Lead, UX/IA, Visual/UI Designer, UX Writer, Accessibility e Frontend/QA su `main` `9fc8000`, condotta sulle rese reali (baseline visive `e2e/visual.spec.ts-snapshots/`, Light/Dark × IT/EN × 1280/390). **Esito: contenuto e forma risultano professionali e coerenti**; l'obiettivo "app professionale e fruibile anche da non esperti" è sostanzialmente raggiunto nel perimetro attuale.
- *Rettifica di tracciabilità.* A inizio sessione una prima impressione di "esposizione mediocre" era stata formulata su un checkout **superato** (`400acf2`, pre-design-system) e non va considerata: su `main` corrente i difetti ipotizzati (gerarchia debole, liste senza marcatori, monocromia, architettura informativa) sono **già affrontati** dall'adozione del design system condiviso (`src/ds/*` identico al canonico, `ds:check` verde), dall'audit UI/UX del 2026-12-07 e dalla **matrice "Percorso didattico"** nella Panoramica (modulo × Guida→Strumento→Laboratorio→Simulazione→Verifica con stati «Apri»/«Pianificato»). La bozza è conservata fuori da `main` sul branch locale `review-stale-400acf2`; nessun task parallelo creato.
- *Evidenze positive verificate nelle rese.* Panoramica con IA a percorso e gerarchia chiara; **Terminale virtuale** (strumenti reali su mondo finto: `file`/`xxd`/`sha256sum`/`strings`/`dig`/`openssl s_client`, badge «Simulazione», obiettivi tracciati dagli eventi); laboratori incorniciati come DevTools; **Verifica** con 20 esercizi da artefatti reali, 4 opzioni e distrattori su confusioni tipiche (codifica↔cifratura, hashing↔integrità, autenticazione↔autorizzazione, indicatore↔prova).
- *Nessun nuovo lavoro inventato.* I margini di miglioramento residui sono **già tracciati** e restano validi: QA-FORM-04 (verifica riferimenti RFC/CWE/OWASP, dipende da EV-07/rete), QA-FORM-05 (progressione documentata), KIT-01/KIT-02 (target 44 px e brand a 320 px nel canonico), UI-10 / DS-03 / DS-05 (zoom 200%, text scaling, forced-colors, stampa, dispositivi reali, tecnologie assistive, revisione madrelingua degli `aria-label`), VIS-CI-01 (baseline visiva dal runner), QA-01 (revisione umana tecnica/didattica/linguistica, Lighthouse) e REL-01 (deploy, rollback, tag). Distinzione mantenuta: **completamento funzionale ≠ production ready**.

**Tranche QA-FORM-05 — mappa di progressione (2026-12-13).** Chiusa la lacuna «progressione non documentata» dell'[audit formativo](AUDIT_FORMATIVO.md). Aggiunta la fonte dichiarativa `src/content/progression.ts` (4 stadi ordinati `data → protocols → controls → vulnerabilities`; `MODULE_STAGE` per i 7 moduli di studio, `LAB_STAGE` per gli 8 laboratori, helper `stageIndex`/`modulesInStage`/`labsInStage`) con test `src/content/progression.test.ts` (6 test: stadi ordinati/unici, ogni modulo e ogni laboratorio con stadio valido, nessun id pendente, ogni stadio coperto, avvio da `data`). Documentata in [LEARNING_MODEL.md §7](LEARNING_MODEL.md); matrice QA-FORM-05 → **FEATURE_DONE** (la progressione **intra-modulo** della cella C7 è stata **realizzata il 2026-12-16** — percorso ordinato per modulo nella Guida allo Studio, vedi tranche EV-05 sopra). Scelta deliberata di non toccare `App.tsx`/DS/CSS né i cataloghi i18n runtime, perché in rimaneggiamento da un'altra sessione (layer di product-identity, `032a481`): l'**esposizione nell'interfaccia** della mappa (con etichette i18n) è tracciata come **EV-05** ed è stata **realizzata il 2026-12-15** (sezione «Percorso di apprendimento» nella Panoramica, vedi tranche EV-05 sopra). Verifiche: `tsc -b` pulito, 6/6 test della tranche verdi, lint e `prettier --check` verdi sui nuovi file. Nessun dato reale, nessun segreto, nessuna rete.

**Tranche QA-FORM-04 — registro referenze agli standard (2026-12-13).** Portata a **PARTIAL** la lacuna «riferimenti non verificati e non uniformi» dell'[audit formativo](AUDIT_FORMATIVO.md). Aggiunto `src/content/references.ts`: registro dichiarativo di 29 referenze (RFC 1321/2104/3986/4648/6151/6265/6265bis/6454/7515/7519/9110/9112, CWE-20/79/116/327/347/444/693/916/942/1004, OWASP A01/A02/A03/A05:2021, API1:2023, CSP Level 3, Fetch Standard) con identificatore autorevole, *claim* sostenuto e famiglie di contenuti; `references.test.ts` (6 test: id/codici unici, formato per tipo, titolo/claim non vuoti, famiglie note, **nessun URL registrato**, risoluzione per id/famiglia). Scelta onesta: **nessun URL** finché non apribile in rete (host degli standard non in allowlist) — la conferma `url`+`version`+`retrieved` e il collegamento referenza↔i18n per famiglia restano **EV-07**. Matrice: QA-FORM-04 → PARTIAL, nota C4 aggiornata. Verifiche: `tsc -b` pulito, **285** unit test verdi (+6), lint 0 e `prettier --check` verdi sui nuovi file. Decisione del team multidisciplinare (Roadmap Strategist, Technical Lead, QA Lead, Terminology/Standards): priorità alla conformità standard perché PARZ trasversale, e a basso rischio di conflitto con la sessione che rimaneggia UI/DS.

**Tranche revisione linguistica IT/EN (2026-12-13).** Primo passo di revisione madrelingua *contestuale* (prospettiva Italian/English Language Specialist + Terminology + Linguistic QA del team, **revisore automatico singolo**, non sostitutivo di revisione umana indipendente). Difetti reali corretti nei cataloghi i18n: (1) **tecnico/terminologico** — parole chiave CSP rese con apostrofi tipografici (`’self’`/`’none’`/`’unsafe-inline’`) invece degli apici ASCII richiesti dalla sintassi CSP (`'self'`/`'none'`/`'unsafe-inline'`), in `src/i18n/index.ts` (IT+EN); (2) **coerenza EN** — ortografia uniformata su inglese americano in `src/i18n/learning.ts`: `defence→defense` (×3), `behaviour→behavior`/`behavioural→behavioral` (×4). Test aggiornato `src/lib/csp.test.ts` (atteso IT con apici ASCII). Nota C11 in [AUDIT_FORMATIVO.md](AUDIT_FORMATIVO.md). Parità chiavi/segnaposto invariata. Verifiche: `tsc -b` pulito, **285** unit test verdi, lint 0, `prettier --check` verde.

**Tranche armonizzazione tipografica apostrofo (2026-12-13).** Convenzione unica: apostrofo tipografico `’` in tutti i cataloghi i18n. Convertiti i 90 apostrofi di elisione ASCII residui in `src/i18n/learning.ts` (88 grezzi + 2 con escape, es. `l'input→l’input`, `dell'→dell’`, contrazioni EN `don't→don’t`), senza toccare i delimitatori di stringa JS né gli apici ASCII della sintassi CSP (`'self'`/`'none'`/`'unsafe-inline'` verificati intatti: 12/6 in learning.ts); `index.ts` e `study.ts` erano già conformi. Conteggio apostrofi ASCII di elisione nei tre cataloghi dopo l'intervento: **0**. Verifiche: `tsc -b` pulito, **285** unit test verdi, lint 0, `prettier --check` verde; parità chiavi/segnaposto invariata. Chiude la voce «armonizzazione cosmetica dell'apostrofo» della nota C11; resta solo la revisione madrelingua umana indipendente (QA-01).

**Tranche EV-04-GLO — espansione del glossario (2026-12-14).** Portata a **PARTIAL** la voce glossario (da 28 a **104 voci**, verso il target ~180; «qualità prima della quantità»). Prospettive del team: Terminology Specialist, Subject Matter Expert (SY0-701), Instructional Designer, Italian/English Language Specialist. Approfondite le 7 categorie esistenti e aggiunte 3 categorie **radicate in ciò che il prodotto già insegna** (modulo hashing integrità‑vs‑cifratura; laboratorio `terminal` con `dig`/`openssl s_client`): `crypto` (14 voci: salt, pepper, KDF, HMAC, cifratura simmetrica/asimmetrica, chiave pubblica/privata, firma digitale, testo cifrato/in chiaro, entropia, codifica‑vs‑cifratura), `tls` (10: TLS, handshake, certificato, CA, catena di fiducia, SNI, cipher suite, autofirmato, X.509, SAN), `dns` (6: DNS, record A/AAAA, CNAME, TXT, resolver, TTL). Definizioni **sintetiche, tecnicamente corrette, senza URL inventati** (IT+EN, parità garantita). **Collegamenti bidirezionali**: ogni nuova voce è agganciata al modulo pertinente (`src/content/study.ts`, chip «termini chiave» nella Guida) o al laboratorio `terminal` (`src/content/labs.ts`, pulsanti «correlati» nella pagina Glossario). Invariante del test `study.test.ts` rafforzato (voce «usata» = referenziata da un modulo **o** un laboratorio) e test `GlossaryPage.test.tsx` resi derivati da `GLOSSARY` (niente conteggi hardcoded). Verifiche: `tsc -b` pulito, **285** unit/component test verdi, lint 0, `prettier --check`, **build PWA** verde. Decisione del team (Roadmap Strategist, Technical Lead): tranche a basso rischio di conflitto (solo contenuti/dati + test, nessuna modifica a `App.tsx`/DS/CSS della sessione parallela). **Collegamento glossario↔standard:** la pagina Glossario ora mostra, per ogni voce con famiglia nota, i codici degli standard pertinenti (RFC/CWE/OWASP) presi da `src/content/references.ts` tramite la mappa `GLOSSARY_CATEGORY_FAMILY` (categoria→famiglia); codici come **testo** con titolo in `title`, **nessun URL** (coerente con la scelta onesta di QA-FORM-04: URL verificati differiti a EV-07). Le categorie `dns`/`tls`, prive di famiglia di referenze registrata, non mostrano standard (niente invenzioni). Nuova chiave i18n `glossary.standards` (IT/EN), test `GlossaryPage.test.tsx` esteso (voce cookie → `RFC 6265`, `CWE-1004`). Avanza la nota **C4** (referenze ora raggiungibili dall'utente, non solo nel registro). **Resta EV-04-GLO:** ulteriore crescita verso ~180 con categorie `session`/`api`/`vuln` quando i relativi laboratori saranno disponibili, e popover/tooltip aggiuntivi.

**Tranche EV-04-WEB — laboratorio XSS context-aware (2026-12-14).** Avviata la voce-faro «Web Security Lab» (prima assente come laboratorio). Prospettive del team: Security Architect, Application Security Engineer, Penetration Tester (scoping didattico), Instructional Designer, Frontend/QA. Nuovo laboratorio `websec` sopra il motore puro `src/lib/websec-xss.ts`: un valore controllato dall’attaccante (5 payload sintetici inerti) è riflesso in **4 contesti** (corpo HTML, attributo tra virgolette, stringa JavaScript, URL in `href`) a cui si applica una delle **5 difese reali** (nessuna, codifica entità HTML, escape stringa JS `\xHH`, validazione schema URL, sanitizer allowlist a modello). Le codifiche sono **trasformazioni reali**; l’eseguibilità è **analizzata sul risultato reale per contesto** (nessuna esecuzione, nessuna rete, nessuna persistenza: il laboratorio modella il parsing del browser su un insieme chiuso). Il componente `WebSecLab` mostra la sorgente che il browser interpreterebbe, la previsione dell’utente, il verdetto eseguibile/inerte con motivazione a codice stabile, l’**adeguatezza della difesa al contesto** (una difesa può bloccare l’esecuzione pur essendo lo strumento sbagliato) e il debrief «osservato / non puoi concludere». **Messaggio didattico centrale (OWASP XSS Prevention):** l’output encoding dipende dal contesto — la codifica entità HTML **non** neutralizza un URL `javascript:`, e non ogni `<tag>` nell’input è XSS. Collegamenti glossario: `html-entity`, `csp`, `unsafe-inline`, `script-src`, `nonce`. Stadio di progressione `vulnerabilities`. Verifiche: `tsc -b` pulito, **312** unit/component test verdi (+19: 13 motore con tabella di verità, 3 componente, più integrità cataloghi/keys-used/progressione), lint 0, `prettier --check` verde, **build PWA+single-file** verde, `ds:check` intatto, **21 E2E Chromium** mirati verdi (`e2e/websec.spec.ts` con axe, gate layout su `labs/websec` e controllo «nessuna richiesta esterna»; a11y su tutte le rotte). Stato EV-04-WEB: **PARTIAL** (restano SQLi e CSRF a modello chiuso, termini di glossario dedicati). Decisione del team: tranche a basso rischio di conflitto (nuovi file di motore/componente/contenuti + wiring minimo in `App.tsx`/`labs.ts`/`progression.ts`/`index.css`), nessun dato reale, nessun segreto.

**Tranche EV-04-WEB — laboratorio SQLi a modello chiuso (2026-12-14).** Seconda fetta del Web Security Lab. Prospettive del team: Application Security Engineer, Database Engineer, Penetration Tester (scoping didattico), Instructional Designer, Frontend/QA. Nuovo laboratorio `sqli` sopra il motore puro `src/lib/websec-sqli.ts`: un valore sintetico controllato dall’utente entra in una query in **2 contesti** (letterale stringa `WHERE user = '…'`, posizione numerica `WHERE id = …`) con una di **3 difese reali** (nessuna/concatenazione, escape degli apici ANSI, query parametrica). Per le difese a concatenazione la query finale è **costruita come stringa reale** e un **tokenizer SQL reale** (`stripStringLiterals`, che rispetta l’escape `''`) riduce la query alla sua struttura e decide se il valore ha **cambiato la struttura** rispetto a un baseline benigno; l’effetto è classificato (tautologia/aggiramento del filtro, commento che tronca i controlli, UNION/esfiltrazione, stacked/`DROP`). La query parametrica usa un **placeholder non quotato** (`WHERE user = ?`) con il valore legato come dato: mai iniettabile. **Caso-gemma didattico:** l’escape degli apici neutralizza l’uscita da un letterale stringa ma è **inutile in contesto numerico** — solo la parametrizzazione (o una validazione di tipo rigorosa) è robusta; `appropriate` segnala che una difesa può bloccare pur non essendo quella robusta. Debrief «osservato / non puoi concludere». Correzione di un bug reale individuato dai test: il ramo parametrico quotava il placeholder (`'?'`) — ora template parametrico dedicato, con test di regressione. Collegamenti: stadio `vulnerabilities`. Verifiche: `tsc -b` pulito, **324** unit/component test verdi (+12: 9 motore con tabella di verità, 3 componente), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **22 E2E Chromium** mirati verdi (`e2e/sqli.spec.ts` con axe, gate layout su `labs/sqli` — etichette-option corte WebKit-safe — e «nessuna richiesta esterna»). Stato EV-04-WEB: **PARTIAL** (resta CSRF a modello chiuso, termini di glossario dedicati). Nessun dato reale, nessun database, nessun segreto.

**Tranche EV-04-WEB — laboratorio CSRF a modello chiuso (2026-12-14).** Terza fetta del Web Security Lab; le tre classi XSS/SQLi/CSRF sono ora presenti. Prospettive del team: Security Architect, IAM/Session Specialist, Application Security Engineer, Instructional Designer, Frontend/QA. Nuovo laboratorio `csrf` sopra il motore puro `src/lib/websec-csrf.ts`: una richiesta che cambia stato (`/account/email`) è modellata da **stesso-sito o sito attaccante** × **vettore** (POST da form / GET da link top-level) × **5 difese** (nessuna, token CSRF, verifica Origin, SameSite=Lax, SameSite=Strict). L’esito è deciso da **regole reali dei cookie** (Lax allega il cookie su una GET top-level ma non su un POST cross-site; Strict mai cross-site; le altre difese lasciano il cookie inviabile cross-site) e dal **controllo anti-CSRF del server** (un token sincronizzatore o una verifica dell’Origin sono soddisfatti solo same-site per la SOP). `honored = cookie allegato && server accetta`; `vulnerable = cross-site && honored`. Il componente mostra la richiesta modellata, se il cookie è allegato, se il server accetta, il verdetto (vulnerabile/protetta/legittima) con motivazione a codice stabile, l’adeguatezza della difesa e il debrief «osservato / non puoi concludere». **Caso-gemma didattico:** **SameSite=Lax blocca il POST cross-site ma lascia scoperta una GET top-level che cambia stato** — quindi non è robusto da solo e non va instradato stato via GET; `appropriate` elenca token CSRF, verifica Origin e SameSite=Strict. Collegamenti glossario: `samesite`, `session-cookie`, `origin-header`; stadio `vulnerabilities`. Verifiche: `tsc -b` pulito, **335** unit/component test verdi (+11: 8 motore, 3 componente), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **23 E2E Chromium** mirati verdi (`e2e/csrf.spec.ts` con axe, gate layout su `labs/csrf` e «nessuna richiesta esterna»). Stato EV-04-WEB: **PARTIAL** (le 3 classi principali presenti; restano secure-coding esteso e revisione umana — i termini di glossario dedicati sono ora fatti, vedi tranche seguente). Nessun dato reale, nessun server, nessun segreto. **Nota CI:** il run e2e del commit SQLi `4324e80` era stato *cancelled* per timeout d’infrastruttura (≈24 min di setup/download browser sul runner prima dell’avvio dei test, nessun fallimento di asserzione); non ri-triggerabile via API (403). Questo push ri-valida l’intero set cross-browser.

**Tranche EV-04-GLO/WEB — categoria glossario `vuln` (2026-12-15).** Completa i termini di glossario dedicati del Web Security Lab e avanza EV-04-GLO (104 → **110 voci**, **11 categorie**). Nuova categoria `vuln` con 6 voci agganciate ai laboratori ora disponibili (come previsto): `xss` (CWE-79) e `output-encoding` → lab `websec`; `sqli` (CWE-89/OWASP A03) e `parameterized-query` → lab `sqli`; `csrf` (CWE-352/OWASP A01) e `synchronizer-token` → lab `csrf`. Definizioni bilingui sintetiche e tecnicamente corrette, con i codici di standard **come testo** (nessun URL inventato, coerente con QA-FORM-04); distinzioni chiave rese esplicite (output encoding ≠ validazione input; query parametrica ≠ escape; token sincronizzatore e SOP). Backlink bidirezionali tramite `lab.glossary` (pulsanti «correlati» nella pagina Glossario), invariante `study.test.ts` soddisfatto (ogni voce referenziata da un laboratorio). La categoria `vuln` non ha una famiglia di referenze singola registrata (XSS/SQLi/CSRF hanno CWE distinti), quindi non mostra badge standard aggregati — i codici restano nelle definizioni. Verifiche: `tsc -b` pulito, **335** unit/component test verdi (conteggi derivati da `GLOSSARY`, non hardcoded), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **30 E2E Chromium** verdi (navigazione glossario, a11y sulla pagina Glossario, gate layout). Nuova chiave i18n `glossary.cat.vuln` (IT/EN). EV-04-WEB: i termini di glossario dedicati sono **fatti**; restano secure-coding esteso e revisione umana.

**Tranche EV-04-TRF — Traffic Inspector a dissettori reali (2026-12-15).** Prima voce dei protocolli con una vista stile Wireshark. Prospettive del team: Network Security Engineer, Cryptography Specialist (SNI/TLS), Instructional Designer, Frontend/QA. Nuovo laboratorio `traffic` sopra il motore puro `src/lib/traffic.ts`: una **cattura sintetica** di due flussi — A su **HTTPS** verso `portal.example` (query/risposta DNS, TLS ClientHello con SNI, record Application Data opaco), B su **HTTP in chiaro** verso `status.example` (query/risposta DNS, richiesta e risposta HTTP) — con **dissettori reali** che ricavano ogni campo **parsando i byte**, mai da testo pre-scritto: parser di messaggi DNS (RFC 1035, header, sezione question, record A con **puntatore di compressione** `0xC0`), estrazione dell’SNI dall’estensione `server_name` (RFC 6066), parser delle intestazioni HTTP (metodo, target, Host, Cookie, stato). I campi derivati sono marcati **«calcolato dai byte»**; versione/cifrario TLS sono dichiarati **metadato** (non si finge una dissezione). Il frame TLS Application Data è **opaco**: `dissectFrame` non restituisce righe e la UI lo etichetta come non dissezionabile. Il pannello «cosa è osservabile per flusso» deriva host, schema e sorgenti del leak leggendo i frame con gli stessi parser. **Caso-gemma didattico:** il nome di destinazione di un flusso HTTPS è in chiaro nel DNS e nell’SNI **prima** che la cifratura entri in funzione, ma percorso/header/cookie restano opachi; e un host in cattura **non prova** una visita intenzionale (prefetch, terze parti, background). Fixture byte-accurate generate da uno script e verificate dai test del motore. Dati RFC 5737 (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`), host `.example`, nessuna cattura, nessuna rete, nessuna persistenza. Verifiche: `tsc -b` pulito, **357** unit/component test verdi (+17: 14 motore con parser verificati contro fixture, 3 componente), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **24 E2E Chromium** mirati verdi (`e2e/traffic.spec.ts` con dissezione reale dell’SNI, record opaco, verdetto `opaque` e «nessuna richiesta esterna»; gate layout e a11y su `labs/traffic`). Stadio di progressione `protocols`; nessun nuovo termine di glossario (riuso di `dns`, `a-record`, `sni`, `tls`, `tls-handshake`, `http-host`). EV-04-TRF: **FEATURE_DONE** (resta revisione umana e cross-browser via CI). Nessun dato reale, nessun pacchetto catturato, nessun segreto.

**Tranche EV-04-CON — Console proxy intercettante e WAF (2026-12-15).** Prospettive del team: Application Security Engineer, Network Security Engineer, DevSecOps (logica WAF), Instructional Designer, Frontend/QA. Nuovo laboratorio `proxy` sopra il motore puro `src/lib/proxy-waf.ts`: un **proxy intercettante** su mondo chiuso dove l’utente **modifica la richiesta grezza** (metodo, percorso `/search`|`/admin`, token di sessione, parametro controllato) e sceglie la modalità del **WAF** (spento / grezzo / normalizzante). Il WAF ha un **insieme chiuso di firme reali a parole chiave** (volutamente grossolane, come nei WAF deboli) che confronta sulla **stringa grezza** o su quella **normalizzata** da un `percentDecodeStable` reale (decodifica `%XX` fino a stabilità, cattura il doppio-encoding). La **maliziosità di verità** è decisa **strutturalmente** (regex di struttura d’attacco — `union select`, `' or`, `or 1=1`, `<script`, `javascript:`, `onerror=`, `../`) sulla query completamente decodificata, **distinta** dalle firme del WAF: da qui emergono due lezioni affiancate — **evasione** (`bypass`: payload realmente malevolo percent-encoded che elude il confronto grezzo ma viene colto in modalità normalizzante) e **falso positivo** (`falsePositive`: testo benigno che contiene una parola chiave, bloccato da una firma grossolana). Dopo il WAF, il **server simulato** instrada: `403` se bloccato, `401` se la rotta protetta non ha token valido, `200` altrimenti; il flag `sinkReached` evidenzia che **lasciare passare non corregge il sink vulnerabile** (il WAF è mitigazione, non fix). Preset didattici: benigno (falso positivo), SQLi in chiaro (il WAF grezzo blocca), SQLi codificato (evasione del WAF grezzo, colto dal normalizzante), rotta protetta (decide l’auth, non il WAF). **Distinzione da `flow`:** `flow` modella policy CSP/CORS/cookie end-to-end su richieste preimpostate; qui si **edita la richiesta grezza** e si **valuta la firma** con normalizzazione — nessuna sovrapposizione di scopo. Dati sintetici (query inventata, host chiusi), nessun inoltro, nessuna rete, nessuna persistenza. Verifiche: `tsc -b` pulito, **372** unit/component test verdi (+15: 12 motore con tabella di verità off/naive/normalizing e routing, 3 componente), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **25 E2E Chromium** mirati verdi (`e2e/proxy.spec.ts` con evasione dell’encoding e «nessuna richiesta esterna»; gate layout e a11y su `labs/proxy`). Stadio di progressione `vulnerabilities`; nessun nuovo termine di glossario (riuso di `sqli`, `percent-encoding`, `double-encoding`, `canonicalization`). EV-04-CON: **FEATURE_DONE** (resta revisione umana e cross-browser via CI). Nessun dato reale, nessun traffico inoltrato, nessun segreto.

**Tranche EV-05 — esposizione della mappa di progressione nell'interfaccia (2026-12-15).** Chiude il punto lasciato aperto dalla tranche QA-FORM-05 (2026-12-13): la mappa `src/content/progression.ts` era dichiarativa e testata ma non visibile all'utente. Ora la **Panoramica** (`Overview`) mostra una sezione «Percorso di apprendimento» che espone i **4 stadi ordinati** (`data → protocols → controls → vulnerabilities`) con numero d'ordine, nome e descrizione i18n, e per ogni stadio i **moduli** e i **laboratori** che vi appartengono, come pulsanti che navigano direttamente (riuso di `onNavigate`, helper `modulesInStage`/`labsInStage`/`stageIndex`, nessun dato duplicato). Dà all'utente l'ordine didattico reale richiesto dal mandato («Progressione reale»). Nuove chiavi i18n `progression.*` (titolo, descrizione, etichette moduli/laboratori, nome+descrizione dei 4 stadi, IT/EN con parità). Verifiche: `tsc -b` pulito, **373** unit/component test verdi (+1: la Panoramica mostra i 4 stadi e apre un laboratorio dalla mappa), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **E2E Chromium** verdi (a11y sulla Panoramica, gate layout su tutte le rotte). Resta EV-05: ricerca globale, livelli, Report Builder/export, Decision Replay, Explain My Mistake, progressione **intra**-modulo. Nessun dato reale, nessun segreto.

**Tranche EV-05 — «Explain My Mistake» nella Verifica (2026-12-15).** La Verifica già mostrava la spiegazione di ogni opzione (anche dei distrattori) e il ripasso degli errori; mancava il tassello «Explain My Mistake» come sintesi mirata. Ora, dopo una risposta **errata** e la rivelazione, compare un callout dedicato (`data-explain="mistake"`, `role="note"`) che **contrappone esplicitamente** l'opzione **scelta** (con la sua spiegazione del perché è sbagliata) e la **corretta** (con la sua spiegazione), più una riga di **metodo di ragionamento** che nomina le confusioni ricorrenti (codifica/cifratura, hashing/integrità, autenticazione/autorizzazione, indizio/prova) — coerente con il mandato «metodo di ragionamento». L'opzione scelta è anche evidenziata (`data-chosen`). Riuso dei testi per-opzione esistenti (`assess.<id>.o*`/`.w*`), nessun nuovo contenuto per esercizio; nuove sole chiavi `assess.explain.*` (IT/EN). Nessun dato sensibile memorizzato (lo store registra solo id/esito/giorno, invariante preservato). Verifiche: `tsc -b` pulito, **375** unit/component test verdi (+2: il callout contrappone scelta e corretta dopo un errore; nessun callout se la risposta è corretta), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **E2E Chromium** verdi (a11y sulla Verifica, gate layout). Resta EV-05: ricerca globale, livelli, Report Builder/export, Decision Replay, progressione intra-modulo.

**Tranche EV-05 — ricerca globale (2026-12-15).** Con l'ampliarsi dei contenuti (7 moduli, 11 laboratori, 117 termini di glossario, 5 strumenti) serviva un accesso rapido trasversale. Aggiunto il motore puro `src/lib/search.ts`: `buildSearchEntries(translate)` costruisce un indice piatto dai cataloghi (titoli tradotti + testo cercabile: per il glossario anche definizione e categoria; per ogni voce anche l'id come token), `searchEntries(entries, query, limit)` filtra con **match AND** su tutti i termini, **insensibile a maiuscole e diacritici** (`normalizeText` via NFD), ordinando per priorità di tipo (modulo → laboratorio → strumento → glossario) poi per etichetta. Nessuna rete, nessun indice persistito: derivato su richiesta dai cataloghi in memoria. Esposto nella **Panoramica** come casella di ricerca con elenco di risultati navigabili (ogni risultato porta direttamente alla rotta pertinente: guida/laboratorio/glossario/strumento; il glossario accetta l'id del termine come elemento di rotta). Verifiche: `tsc -b` pulito, **383** unit/component test verdi (+8: 7 motore — normalizzazione, indicizzazione dei 4 tipi, match AND/diacritici, ordinamento, limite — e 1 Panoramica: la ricerca trova un laboratorio e vi naviga), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **E2E Chromium** verdi (a11y sulla Panoramica con la casella di ricerca, gate layout). Nuove chiavi i18n `search.*` (IT/EN). Resta EV-05: livelli, filtri avanzati, Report Builder/export, Decision Replay, progressione intra-modulo. Nessun dato reale, nessun segreto.

**Tranche EV-05 — export JSON del report (Report Builder) (2026-12-15).** Il laboratorio `flow` produceva già un report Markdown del taccuino (anteprima, copia, escaping anti-markup). Aggiunto un **export strutturato JSON**: funzione pura `buildFlowReportJson(entries, meta)` in `src/lib/http-flow.ts` che serializza il taccuino con **schema versionato** (`hexsmith.flow-report/1`), tenendo separati fatti e ipotesi, ciascuno con riferimento all'evidenza (`evidenceId` o `null`) e confidenza; `JSON.stringify` quota in sicurezza il testo sintetico. Nella UI un **selettore Markdown/JSON** commuta l'anteprima e la copia (nessun download di file: resta tutto locale e copiabile, coerente con il mondo chiuso). Verifiche: `tsc -b` pulito, **384** unit/component test verdi (+1: il JSON è strutturato, fa il parse e separa fatti/ipotesi), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` intatto, **25 E2E Chromium** verdi (`e2e/http-flow.spec.ts`, a11y, gate layout). Nuove chiavi i18n `lab.flow.rep.format*` (IT/EN). Resta EV-05: stampa/salvataggio file, livelli, Decision Replay, progressione intra-modulo. Nessun dato reale, nessun segreto.

**Tranche UI-01 — allineamento al riferimento: chrome + Panoramica (2026-12-16).** Su richiesta («rivedi tutta la UI/UX»), con direzione «raffina l'attuale» e allineamento visivo al riferimento [SOC Virtual Academy](https://soc-virtual-academy.vercel.app/) (stesso design system Studio: accento teal `#0e7490`, canvas `#eef2f7`, ink `#0b1424`, font Inter — verificato ispezionando gli stili calcolati). Introdotti **pattern di pagina riusabili** (`src/index.css`): occhiello `.wf-eyebrow` (etichetta teal maiuscola col trattino), intestazione `.wf-pagehead` (occhiello + H1 + sottotitolo), hero `.wf-hero` (bordo teal, texture a punti leggera, azioni), riga di card `.wf-features` (icona + numero + titolo + descrizione), `.wf-minilabel`. **Panoramica** ridisegnata (`Overview.tsx`) nello stile del riferimento: intestazione «— HEXSMITH / Panoramica / sottotitolo», hero «— INIZIA QUI / Benvenuta in Hexsmith» con CTA primaria «Inizia il percorso» (primo modulo del primo stadio) e secondaria «Apri la guida», sezione «Come funziona» a 4 card (Studia/Sperimenta/Simula/Verifica → Guida/Strumenti/Simulazioni/Verifica), ricerca, percorso ordinato e accesso rapido agli strumenti invariati. **Rimossa la tabella-matrice** di 35 bottoni «Apri» (ridondante con percorso/navigazione/ricerca e visivamente pesante); l'onestà «Pianificato» è preservata come **nota di copertura** in coda («alcuni moduli non hanno ancora un laboratorio dedicato: nella guida sono indicati come pianificati, mai simulati»). **Chrome**: rimossa la tagline generica dalla toolbar (l'identità è ora nell'occhiello di pagina), l'hint guidato non si mostra più sulla Panoramica (lo sostituisce l'hero), footer a due lati (disclaimer a sinistra, autrice a destra). Nuove chiavi i18n `overview.eyebrow/subtitle/hero.*/how.*/coverageNote` (IT/EN con parità); rimossa la chiave morta `app.tagline`. Verifiche: `tsc -b` pulito, **395** unit/component test verdi (Overview: nuovi test CTA/hero, card «Come funziona», nota «pianificati»), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` kit v2.0.0 intatto (9 file), **E2E Chromium** verdi (`navigation.spec.ts` aggiornato all'hero/percorso; **a11y axe** su tutte le rotte, Panoramica inclusa; **gate layout** su tutte le rotte/larghezze; **0 richieste esterne** in cattura). Prossime tranche: Guida, poi Strumenti/Laboratori/Simulazioni/Glossario/Verifica. Nessun dato reale, nessun segreto.

**Tranche UI-02 — intestazione della Guida allo studio (2026-12-16, commit `90583e3`).** La Guida allo studio apriva con un'introduzione nuda, fuori dal pattern di pagina del riferimento. Ora apre con la stessa intestazione `.wf-pagehead` delle altre superfici: occhiello «— HEXSMITH», H1 «Guida allo studio» (`study.pageTitle`, IT/EN), sottotitolo con l'intro esistente. Nessun contenuto nuovo oltre al titolo di pagina. Verifiche: `tsc -b` pulito, suite unit/component verde, lint 0, `prettier --check .` verde, build verde, `ds:check` intatto, E2E Chromium verdi.

**Tranche UI-03 — intestazioni condivise su tutte le sezioni + indice A–Z del glossario (2026-12-17).** Chiude l'allineamento «schermata per schermata» richiesto. **Intestazione di pagina coerente** su ogni sezione tramite un componente riusabile `PageHeader` (`src/components/PageHeader.tsx`: occhiello + H1 + sottotitolo opzionale, pattern `.wf-pagehead`), iniettato centralmente in `App.tsx` per Strumenti (occhiello + «Strumenti» + hint della scheda attiva), Laboratori, Simulazioni, Glossario e Verifica (titolo di sezione + hint contestuale); **rimosse le introduzioni duplicate** in cima a `SimulationExplorer` e `AssessmentView` (ora sostituite dall'intestazione condivisa) e rimosso l'hint guidato globale ridondante. **Indice A–Z del glossario** (`GlossaryPage`): una barra di lettere **sticky** (`.wf-glossary__index`, sotto l'header dell'app) che salta alla lettera presente (`scrollIntoView`, target con `scroll-margin-top` per non finire sotto l'header), con le lettere assenti **attenuate** e non interattive (`data-empty`, `aria-hidden`); nuova chiave i18n `glossary.index` (IT «Vai alla lettera» / EN «Jump to letter»). **Allineata la riga di link correlati dei laboratori** (`.wf-lab__links`): era resa a colonna centrata perché ereditava `flex-direction: column` da `.wf-panel`; ora riga allineata a sinistra (`flex-direction: row; justify-content: flex-start`). Verifiche: `tsc -b` pulito, **396** unit/component test verdi (+1: il glossario offre l'indice A–Z, salta le lettere presenti e attenua quelle vuote), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` kit v2.0.0 intatto (9 file), **32 E2E Chromium** verdi (a11y axe su tutte le rotte col glossario sticky, gate layout nessun overflow, navigazione). Nessun dato reale, nessun segreto, nessuna rete.

**Tranche UI-04 — stati vuoti coerenti (2026-12-17).** Su richiesta («rifinisci gli stati»), introdotto un **pattern di stato vuoto unificato**: componente puro e i18n-agnostico `EmptyState` (`src/components/EmptyState.tsx`: icona decorativa `aria-hidden`, titolo, suggerimento opzionale, `role="status"`) e stile `.wf-empty` (card centrata a bordo tratteggiato, icona teal, titolo + hint) in `src/index.css` su token DS. Applicato ai due momenti «nessun risultato» più visibili, prima resi come riga di testo nuda: **ricerca globale** (Panoramica) e **glossario** (filtro senza corrispondenze). I messaggi sono stati separati in **titolo + suggerimento guidato** («cosa provare dopo», non solo «è vuoto»): nuove chiavi i18n `search.emptyHint` e `glossary.emptyHint` (IT/EN con parità), con `search.empty`/`glossary.empty` ridotti al titolo. Gli stati di caricamento/errore già presenti (`role="status"`/`aria-busy` nei motori, `role="alert"` negli output) restano invariati e coerenti. Verifiche: `tsc -b` pulito, **401** unit/component test verdi (+5: 4 `EmptyState` — status+titolo, hint presente/assente, icona decorativa; +1 Panoramica stato vuoto della ricerca; +1 asserzione hint nel glossario), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` kit v2.0.0 intatto (9 file), **E2E Chromium** verdi (nuovo test `navigation.spec.ts`: ricerca glossario senza match mostra `.wf-empty` con titolo e hint e nessuna card residua; a11y axe e gate layout invariati; **0 richieste esterne** in cattura). Baseline visive non toccate (lo stato vuoto compare solo su input, le rotte di baseline restano invariate). Nessun dato reale, nessun segreto, nessuna rete.

**Tranche EV-05 — progressione intra-modulo (2026-12-16).** Chiusa la lacuna «progressione intra-modulo» lasciata aperta da QA-FORM-05 (la cella C7 della matrice restava PARZ): la mappa a 4 stadi (`src/content/progression.ts`) ordina i contenuti *fra* argomenti, ma dentro un singolo modulo non c'era alcun ordine guidato. Aggiunta la fonte pura `src/content/module-path.ts`: `moduleSteps(module)` deriva deterministicamente la sequenza didattica di un modulo — **teoria base → teoria avanzata → simulazione → laboratori (nell'ordine del modulo) → verifica (solo se esistono esercizi)** — numerando i passi e portando con sé l'id del laboratorio; teoria e simulazione sono sempre presenti (ogni modulo ha due livelli e un `simulationId`), i passi di laboratorio/verifica compaiono solo quando i contenuti esistono, così la sequenza non promette mai pratica inesistente. Nella **Guida allo Studio** (`StudyGuide`) un pannello «Percorso del modulo» mostra i passi ordinati con **numero d'ordine**, evidenzia il **passo corrente** (`aria-current="step"`, indicatore «Passo N di M») e offre un pulsante **«Prossimo passo»**; ogni passo compie l'azione collegata (cambio livello, apertura simulazione/laboratorio/verifica) riusando i callback esistenti. Il controllo del livello Base/Avanzato resta sincronizzato col puntatore del percorso. La posizione è **solo stato di sessione in memoria**: cambiando modulo torna a zero, **nessun progresso è registrato** (coerente col vincolo «niente persistenza» e col divieto di falsare completamenti — il passo corrente è «dove sei», non una prova di completamento). Nessuna stringa nuda: etichette i18n `study.path.*` (IT/EN con parità). Verifiche: `tsc -b` pulito, **394** unit/component test verdi (+10: 6 motore — ordine base/avanzato/simulazione, numerazione, un passo per laboratorio con id, nessun passo lab se assenti, verifica solo se esercizi e sempre ultima, nessun passo con contenuto mancante; +4 `StudyGuide` — percorso ordinato con passo corrente, «Prossimo passo» avanza alla teoria avanzata, un passo apre la pratica collegata), lint 0, `prettier --check .` verde, **build PWA+single-file** verde, `ds:check` kit v2.0.0 intatto, **E2E Chromium** verdi (`functional.spec.ts` «study guide» esteso: il percorso è visibile, il passo corrente è `theory-base`, «Prossimo passo» porta a `theory-advanced` rivelandone il contenuto e il livello resta sincronizzato; `navigation.spec.ts` invariato). Matrice QA-FORM-05 → cella progressione intra-modulo **FEATURE_DONE**. Nessun dato reale, nessun segreto, nessuna rete.

**Riconciliazione mandato 2026-12-06 (verificata nel codice).** P0 già coperti: parità chiavi/segnaposto IT-EN automatizzata (`i18n/index.test.ts`); link ricetta senza input né segreti, con limiti all'ingresso (`recipes.test.ts`: serializzazione, allowlist, decompression bomb); HMAC fuori dal catalogo ricette. Da verificare ancora: preview isolata e timeout regex con test dedicati, stato HASH-01 (FEATURE_DONE in tabella operativa, PARTIAL nel testo storico: vale la tabella).

**Nuovi requisiti registrati sotto EV-04 (ID stabili, tutti TODO salvo indicato).**

| ID | Stato | Pri. | Requisito | Note |
|---|---|---|---|---|
| EV-04-API | PARTIAL | P1 | API Lab: BAC/IDOR (fatto, laboratorio `access`), CORS vs autorizzazione, schema/auth/error handling | riuso `cors.ts` |
| EV-04-NET | PARTIAL | P1 | Browser Inspector esteso (Security, Storage sintetico, confronto prima/dopo policy) e HTTP Lab con WAF simulato | estende i mockup DevTools. **Nota (2026-12-15):** il **confronto prima/dopo policy** è già realizzato nel laboratorio `flow` (tab «Confronto»: diff di stato, header e osservazioni) e l'**HTTP Lab con WAF** è coperto da `flow` + dalla nuova console `proxy` (EV-04-CON). Restano solo i pannelli **Security** e **Storage** sintetici: deliberatamente **non** costruiti come inspector separato per non duplicare la shell DevTools di `flow` (vincolo AGENTS.md contro scope ridondante); eventuale aggiunta come schede dentro `flow` quando porterà valore didattico netto. |
| EV-04-CON | FEATURE_DONE | P1 | Console proxy HTTP + server/WAF simulata (solo registrata: nessun traffico reale) | richiede ADR sui confini. **Fatto (2026-12-15):** laboratorio `proxy` sopra il motore puro `src/lib/proxy-waf.ts` — proxy intercettante su mondo chiuso: l’utente modifica una richiesta sintetica (metodo/percorso/token/parametro), un WAF con **firme reali a parole chiave** la ispeziona in modalità **grezzo** o **normalizzante** (percent-decode reale, anche doppio), poi un server simulato instrada (`403` WAF / `401` auth / `200`). **Verità strutturale** (regex su query decodificata) distinta dalle firme: così emergono **evasione** (payload reale percent-encoded che elude il match grezzo ma viene colto dopo decodifica) e **falso positivo** (testo benigno con parola chiave bloccato da firma grossolana). Flag `sinkReached`: lasciare passare non corregge il sink. **Caso-gemma:** un WAF a firme confronta stringhe — normalizza prima di confrontare; un 200 non è sicurezza, un blocco non è prova d’attacco. Distinto da `flow` (che modella policy CSP/CORS end-to-end su richieste preimpostate; qui si edita la richiesta grezza e si valuta la firma). Test: motore (12, tabella di verità off/naive/normalizing + routing), componente (3), E2E (`e2e/proxy.spec.ts` con evasione e «nessuna richiesta esterna»); gate layout e a11y su `labs/proxy`. Stadio `vulnerabilities`; glossario esistente (`sqli`, `percent-encoding`, `double-encoding`, `canonicalization`). |
| EV-04-TRF | FEATURE_DONE | P1 | Traffic Inspector (DNS/TLS/HTTP sintetici, timeline) | dati sintetici, nessuna cattura. **Fatto (2026-12-15):** laboratorio `traffic` sopra il motore puro `src/lib/traffic.ts` — cattura sintetica di due flussi (A: HTTPS verso `portal.example`; B: HTTP in chiaro verso `status.example`) con **dissettori reali** su byte sintetici: parser di messaggi DNS (RFC 1035, incl. puntatori di compressione), estrazione SNI dall’estensione `server_name` del TLS ClientHello (RFC 6066), parser delle intestazioni HTTP (RFC 9110/9112). Timeline dei frame, pannello di dettaglio con marcatura **calcolato-dai-byte vs metadato**, record TLS Application Data mostrato come **opaco** (nessuna dissezione), analisi per flusso (schema, host, dove trapela il nome, payload osservabile sì/no). **Caso-gemma didattico:** il nome host di un flusso HTTPS trapela in chiaro da DNS e SNI, ma il payload resta cifrato; un host in cattura non prova una visita intenzionale. Indirizzi RFC 5737, host `.example`, nessuna cattura, nessuna rete, nessuna persistenza. Test: motore (14, parser verificati contro fixture byte-accurate generate), componente (3), E2E (`e2e/traffic.spec.ts` con «nessuna richiesta esterna», gate layout e a11y su `labs/traffic`). Stadio `protocols`; glossario esistente (`dns`, `a-record`, `sni`, `tls`, `tls-handshake`, `http-host`). |
| EV-04-ART | FEATURE_DONE | P1 | Artifact Explorer (hex, MIME/firma/estensione, hash, IOC, redazione) | HS-G02; nessuna apertura automatica. **Fatto (2026-12-14):** GUI dedicata (laboratorio `artifact`) sopra il motore reale `src/lib/artifact.ts` — byte magici, tipo da firma, **verdetto estensione vs firma**, hash MD5/SHA-1/SHA-256, stringhe e **indicatori** (URL/IPv4/dominio) estratti dai soli dati sintetici; debrief «osservato / non puoi concludere». Test: motore (hash vs `node:crypto`, mismatch, IOC), componente, E2E (axe, layout, nessuna richiesta esterna). **Fatto anche:** MIME-sniffing (MIME atteso dall’estensione vs dedotto dalla firma, con nota su `X-Content-Type-Options: nosniff`). **Fatto (2026-12-15):** **redazione degli indicatori** per la condivisione sicura — due trasformazioni reali su dati sintetici: `defang` (neutralizza l’indicatore: `http`→`hxxp`, `.`→`[.]`, convenzione threat-intel) e `mask` (rimuove il valore, tiene il tipo: `[redacted:url]`); selettore nella GUI, lista redatta e blocco copiabile; funzioni pure `defangValue`/`redactIoc`/`redactedIocReport` con test, test di componente ed E2E (defang scoped alla lista IOC). **EV-04-ART sostanzialmente completo**; i termini di glossario dedicati sono ora nella categoria `vuln` (magic-bytes/IOC specifici restano un’aggiunta facoltativa). |
| EV-04-WEB | PARTIAL | P1 | Web Security Lab: XSS, SQLi, CSRF con modello chiuso vulnerabile/sicuro | nessuna esecuzione offensiva. **Fatto (2026-12-14):** laboratorio `websec` XSS riflesso context-aware sopra il motore puro `src/lib/websec-xss.ts` — valore sintetico riflesso in 4 contesti (corpo HTML, attributo, stringa JS, URL `href`) × 5 difese reali (nessuna, codifica entità HTML, escape stringa JS `\xHH`, validazione schema URL, sanitizer allowlist a modello) × 5 payload inerti; eseguibilità calcolata sul risultato reale per contesto, predizione, verdetto eseguibile/inerte, motivazione e adeguatezza della difesa, sorgente interpretata, debrief «osservato / non puoi concludere». Caso-gemma didattico: la codifica entità HTML **non** neutralizza un URL `javascript:`. Nessuna esecuzione/rete/persistenza. Test: motore (13, tabella di verità), componente (3), E2E (`e2e/websec.spec.ts` con axe, gate layout e «nessuna richiesta esterna»). **Fatto anche (2026-12-14):** laboratorio `sqli` (SQL injection) sopra `src/lib/websec-sqli.ts` — valore sintetico in 2 contesti (letterale stringa, posizione numerica) × 3 difese reali (nessuna/concat, escape apici, query parametrica) con un **tokenizer SQL reale** (`stripStringLiterals`) che decide se la *struttura* della query cambia rispetto al baseline benigno; effetti classificati (tautologia, commento, UNION, stacked); query parametrica con placeholder non quotato e parametro associato. Caso-gemma: l’escape degli apici è **inutile in contesto numerico**. Test: motore (9), componente (3), E2E (`e2e/sqli.spec.ts`). **Fatto anche (2026-12-14):** laboratorio `csrf` sopra `src/lib/websec-csrf.ts` — richiesta di stato da stesso-sito/attaccante × vettore POST-form/GET-link × 5 difese (nessuna, token CSRF, verifica Origin, SameSite=Lax/Strict); decisione da regole reali dei cookie (Lax invia su GET top-level ma non su POST cross-site; Strict mai cross-site) + controllo anti-CSRF del server; verdetto vulnerabile/protetta/legittima con cookie allegato e accettazione server mostrati. Caso-gemma: **SameSite=Lax lascia scoperta una GET top-level che cambia stato**. Test: motore (8), componente (3), E2E (`e2e/csrf.spec.ts`). **Resta:** termini di glossario dedicati (XSS, SQLi, CSRF, output encoding, query parametrica, token sincronizzatore) e revisione umana. |
| EV-04-GLO | PARTIAL | P1 | Glossario verso ~180 voci IT/EN (oggi **117**, da 28; 11 categorie), categorie, popover | qualità prima della quantità; collegamenti bidirezionali a moduli/laboratori attivi. **2026-12-15:** +7 voci agganciate ai nuovi tool — `waf`, `signature-detection`, `defense-in-depth`, `false-positive` → lab `proxy`; `dns-cache`, `tls-record`, `application-data` → lab `traffic`. |
| EV-04-G01..G03 | TODO | P1 | Casi golden HS-G01 (browser virtuale), HS-G02 (artefatto), HS-G03 (ricetta) con e2e | HS-G03 in parte coperto da unit test |

**Verifica di aderenza alla progettazione (chat «Brainstorming Repo Cybersecurity», 2026-12-06).** Il mandato `HEXSMITH-CHECKLIST` ne è la trascrizione: nessun requisito della chat risulta omesso, ma il codice ne realizza solo una parte. Confronto verificato con ricerche nel codice (nessuna occorrenza = assente).

| Elemento progettato | Stato nel codice | ID roadmap |
|---|---|---|
| Browser Inspector (Network/Cookies) | PARTIAL: mockup DevTools Headers e Cookies + confronto prima/dopo nel laboratorio `flow`; mancano Security e Storage | EV-04-NET |
| Data Workbench, JWT, hashing/HMAC, encoding | DONE-FEATURE (esistenti) | — |
| HTTP Request Laboratory (browser → server → WAF → response) | FEATURE_DONE: laboratorio `flow` (policy CSP/CORS end-to-end, HS-G01) e console proxy `proxy` (edit richiesta grezza + firme WAF reali con normalizzazione/evasione, EV-04-CON 2026-12-15) | EV-04-CON |
| API Laboratory (BAC, IDOR, API security, CORS) | PARTIAL: IDOR/BAC (nuovo), CORS in simulazione | EV-04-API |
| Traffic Inspector (DNS, TLS) | PARTIAL: `dig` e `openssl s_client` su mondo sintetico nel laboratorio `terminal`; manca l'ispettore di pacchetti | EV-04-TRF |
| Artifact Explorer (file, metadati, IOC) | FEATURE_DONE: GUI dedicata (laboratorio `artifact`) con firma vs estensione, MIME-sniffing, hash, stringhe, IOC e **redazione (defang/mask)** su dati sintetici; oltre agli strumenti reali (`file`, `xxd`, `strings`, hash) del laboratorio `terminal` | EV-04-ART |
| Web Security Lab (XSS, SQLi, CSRF, secure coding) | PARTIAL: laboratori `websec` (XSS riflesso context-aware), `sqli` (SQL injection, tokenizer reale) e `csrf` (autorità ambientale, regole cookie reali) a modello chiuso; le 3 classi principali presenti, restano glossario dedicato e secure-coding esteso | EV-04-WEB |
| Log analysis, data leakage | assenti | EV-04-WEB/CON |
| Scenario Engine ramificato con conseguenze | PARTIAL: simulazioni a 3 casi (30 id), non ramificate | EV-05 |
| Evidence Notebook, Timeline, Decision Replay, Explain My Mistake | PARTIAL: Notebook (fatti/ipotesi/confidenza) e log UTC nel laboratorio `flow`; **Explain My Mistake fatto (2026-12-15)** nella Verifica (callout mirato dopo una risposta errata che contrappone l'opzione scelta e la corretta, con metodo di ragionamento + opzione scelta evidenziata); Decision Replay ancora assente; niente ancora come servizio condiviso | EV-05 |
| Threat/Defense Explorer, Virtual Desktop | assenti | EV-05 |
| Report Builder | PARTIAL: report Markdown del taccuino nel laboratorio `flow` (anteprima, copia, escaping) **+ export JSON strutturato** (`buildFlowReportJson`, schema `hexsmith.flow-report/1`, selettore Markdown/JSON, copia; fatto 2026-12-15); `ReportView` per le operazioni; manca stampa/salvataggio file | EV-05 |
| Skill Matrix, Daily Challenge, Instructor Mode, Workshop Kit, Portfolio Mode | assenti | EV-05 |
| Glossario ~180 voci | 117 voci su 11 categorie (verificate in `glossary.ts`); backlink a moduli/laboratori | EV-04-GLO |
| Persistenza progressi (IndexedDB) | non necessaria finora: solo preferenze e progressi minimi | EV-05 (ADR) |
| Livelli Awareness/Foundation/Practitioner/Analyst, ricerca globale, filtri | **ricerca globale fatta (2026-12-15)** nella Panoramica (indice su moduli/laboratori/glossario/strumenti, match AND insensibile ai diacritici, navigazione diretta ai risultati); deep-link al termine di glossario con **scroll automatico** al termine messo a fuoco (completa la ricerca→glossario); **progressione intra-modulo fatta (2026-12-16)** (percorso ordinato teoria→simulazione→lab→verifica nella Guida allo Studio, passo corrente e «Prossimo passo», solo stato di sessione); livelli e filtri avanzati ancora assenti | EV-05 |
| Case study interoperabile CE-001 | assente (P2) | EV-06 |

Priorità P0 residua: preview isolata e timeout regex (test), controlli sicurezza ricetta già verificati in unit test.

**Punto di ripresa.** Estendere lo stesso standard di mockup-finestra agli altri strumenti/laboratori (proxy HTTP per i casi web, console server/WAF, ticketing SOC; CSP/CORS possono riusare il pannello DevTools «Rete → Intestazioni/risposta») riusando i motori esistenti; poi guida HMAC autonoma e gli altri moduli EV-04 (input validation, XSS/injection, security assessment).

### Criteri di chiusura della fase 0–1

| ID | Stato | Priorità | Dipendenze | Criterio di chiusura | Evidenza |
|---|---|---|---|---|---|
| EV-00 | FEATURE_DONE | P0 | — | Assessment, baseline e matrice AS-IS → TO-BE senza rimozioni silenziose | [COVERAGE_MATRIX.md](COVERAGE_MATRIX.md); unit test rieseguiti il 2026-12-05 |
| EV-01 | FEATURE_DONE | P0 | EV-00 | Standard didattico e di scenario condiviso, riferimenti consultati in sola lettura | [LEARNING_MODEL.md](LEARNING_MODEL.md), [SCENARIO_STANDARD.md](SCENARIO_STANDARD.md) |
| EV-02 | FEATURE_DONE | P0 | EV-01 | Navigazione a sette macrosezioni con alias `ROUTE_ALIASES`, deep link, Back/Forward e offline invariati | `src/navigation.test.ts`; e2e `navigation.spec.ts` + regressione (40 verdi) |
| EV-03 | FEATURE_DONE | P0 | EV-02 | Fetta verticale completa (guida, strumento, laboratorio, simulazione, glossario, verifica) | `catalog.test.ts`, parità IT/EN (`i18n/index.test.ts`), e2e privacy; revisione umana dei contenuti ancora da svolgere |
| EV-04 | PARTIAL | P1 | EV-03 | Espansione ai moduli, ai laboratori e ai casi del mandato | matrice di copertura aggiornata |
| EV-05 | TODO | P1 | EV-04 | Consolidamento: ricerca globale, percorsi, feedback, progressi non sensibili, accessibilità | axe + prova tastiera |
| EV-06 | TODO | P2 | EV-05 | Collegamenti tra applicazioni facoltativi (dataset fittizio CyberLab Enterprise) | nessuna dipendenza obbligatoria |
| EV-07 | TODO | P0 | EV-06 | Audit finale e rilascio | tutte le verifiche applicabili |

Verifiche differite (nessuna dichiarata superata): revisione tecnica e didattica umana dei contenuti, revisione linguistica IT/EN, prova con tecnologie assistive reali, prova su dispositivi reali.

## ✅ Stato di avanzamento (implementazione) — aggiornato 2026-11-28

Riferimento pre-intervento: `main` al commit `8304b5e`, con [CI verde](https://github.com/chiaraberti13/hexsmith/actions/runs/46153483426) per lint, tipi, formattazione, unit test, build PWA e HTML autonomo ed E2E Chromium con axe e controlli di rete. Il prodotto è funzionante e in consolidamento. Le competenze applicate sono definite in [COMPETENZE.md](COMPETENZE.md).

Sessione di potenziamento 2026-11-28 (branch `claude/ecstatic-feynman-68o2j8`): chiuse SEC-01, I18N-01, HTTP-01, DESIGN-01 e il bump di sicurezza DOMPurify; HASH-01 portata a PARTIAL (MD5). Verifiche locali sul branch: lint, typecheck, formattazione, **133 unit/component test**, **16 E2E Chromium** (axe WCAG AA su tema scuro e chiaro e a 320 px, più il controllo "nessuna rete inattesa"), coverage logica oltre soglia (lib 93,86% righe), build PWA e HTML autonomo. Commit chiave: `18579ff` (SEC-01), `0373212` (DOMPurify), `93a9f43` (I18N-01), `0bfddbd` (HTTP-01), `ad9dbef` (MD5), `af02d96` (DESIGN-01).

Sessione 2026-11-30 (dopo il merge in `main` della PR #3): **riconciliato un merge rotto** che aveva lasciato `main` non compilabile (due implementazioni parallele di HMAC e di import CyberChef, import pendenti, modulo `encoding-hints` duplicato). Scelta una sola implementazione coerente — HMAC solo nel Workbench, fuori dal catalogo ricette (chiave segreta mai condivisibile); `recipes/cyberchef.ts` come unico importer; auto-detect reso **proattivo** (suggerimenti mentre si scrive, con focus sul selettore). Obiettivo didattica/portfolio: aggiunta un'**intro in linguaggio semplice** al primo sguardo (DID-01) e **screenshot reali** dell'app nei README IT/EN (DID-02). Verde: typecheck, lint, formato, **157 unit test**, **21 E2E Chromium**, build PWA+single-file, 0 vulnerabilità di produzione. Commit chiave: `eb0d041` (riconciliazione), `b737ee0` (intro DID-01).

| Area / Fase | Stato | Evidenza (commit) |
| --- | --- | --- |
| Fase 0 — contratto testo/byte, worker inline da `file://`, PWA, scaffolding, CI | FEATURE_DONE | scaffold iniziale |
| Fase 1 — vertical slice (OperationCard + DefensePanel) | FEATURE_DONE | `71865b9` |
| Fase 2 · flusso 1 — "capire una stringa" (Base64/URL/HTML/Hex/SHA-256) | FEATURE_DONE | `0aa9622` |
| Fase 2 · flusso 2 — "comporre" (motore ricetta, undo/redo, share URL, import/export) | FEATURE_DONE | `063467a`, `c5e0648` |
| Fase 2 · flusso 3 — "contesto XSS" (payload inerti + difesa) | FEATURE_DONE | `fb47794` |
| Fase 2 — usabilità non esperti (wizard, onboarding, modalità guidata/esperto) | FEATURE_DONE | `44945d1` |
| Qualità — gate a11y (axe) + e2e Playwright + "no rete inattesa" | FEATURE_DONE | `eee5345` |
| Fase 4 — JWT Workbench (decode ≠ verify, `alg:none`) | FEATURE_DONE | `75a35bb` |
| Fase 4 — payload pack (SQLi/SSTI/LFI/cmd/SSRF/open-redirect) | FEATURE_DONE | `07882d2` |
| Fase 4 — remediation copy-paste multi-linguaggio | FEATURE_DONE | `43cc675` |
| Fase 4 — Defense Playground (DOMPurify) | FEATURE_DONE | `3fe25e5` |
| Fase 4 — hashing esteso SHA-1/384/512 | FEATURE_DONE | `0cb976d` |
| Fase 4 — Regex tester anti-ReDoS (Web Worker) | FEATURE_DONE | `bc0db68` |
| Toolkit HTTP — Set-Cookie inspector | FEATURE_DONE | `63d2df0` |
| Toolkit HTTP — CSP analyzer | FEATURE_DONE | `41592e8` |
| Trasformazioni Unicode escape/unescape | FEATURE_DONE | `df7c0de`, catalogo operazioni e test dedicati |

### Ripresa da main

Baseline `22847db`, [CI del merge #2 verde](https://github.com/chiaraberti13/hexsmith/actions/runs/46181498314). Nessuna voce READY_TO_CLOSE nella tabella operativa. Chiuse UX-01 e DEP-02 con 133 test unitari e di componente, 17 E2E Chromium, lint, typecheck, formattazione, entrambe le build e smoke offline da `file://`. Verifica qualitativa della guida inclusa nelle prove con utenti di QA-01.

Avanzamento operativo: 13 voci FEATURE_DONE su 18 ID unici nella tabella, rispetto a 11 su 18 in partenza. Percentuale riferita alla chiusura funzionale, con verifiche finali ancora aperte.

Tranche UX-02: 136 test unitari e di componente e 18 E2E Chromium. Corretto anche il decoder esadecimale, che ora rifiuta coppie con un carattere non valido. Avanzamento operativo aggiornato: 14 attività FEATURE_DONE su 18 ID unici.

Tranche RECIPE-01: import locale per tre trasformazioni generiche con opzioni documentate nei due README. Avanzamento operativo: 15 attività FEATURE_DONE su 18 ID unici.

Tranche HASH-01: HMAC-SHA-256 disponibile nel workbench. Avanzamento operativo: 16 attività FEATURE_DONE su 18 ID unici. Restano QA-01 e REL-01.

Tranche SIM-01 (2026-12-03): nuova area **Simulazioni pratiche guidate** (tab "Simulazioni"). 4 scenari × 3 casi (corretto/pericoloso/ambiguo) su dati solo sintetici; ogni caso esegue l'operazione reale del catalogo e apre la nota "cosa osservi / cosa significa / cosa NON puoi concludere / azione", con filtri per difficoltà ed esito. `Modal` esteso con chiusura su clic fuori (oltre a Esc). Verde: **166** unit/componente, **23** E2E Chromium (axe del tab, flusso simulazione, gate privacy), build PWA e single-file. Avanzamento operativo: 17 attività FEATURE_DONE su 19 ID unici (aggiunto SIM-01). Restano QA-01 e REL-01.

Punto di ripresa: Eseguire Firefox e WebKit su un runner che possa installare i browser Playwright, poi Lighthouse e prove d'uso, inclusa la comprensione della guida HTTP. REL-01 richiede l'identificazione del deployment Vercel associato al commit candidato e una prova di rollback.

### Valutazione evolutiva

| Area | Evidenza | Decisione e compromesso |
| --- | --- | --- |
| Architettura e stack | Motore testo/byte, catalogo e ricette separati dalla UI React. Vite genera PWA e HTML autonomo. | Evolvere i contratti esistenti. Un backend introdurrebbe trasferimento dati, gestione infrastrutturale e perdita di portabilità offline. |
| Funzionalità e prodotto | Il catalogo raccoglie trasformazioni, ispezioni locali e spiegazioni contestuali. | Dare priorità all'ispezione HTTP locale e alla chiarezza dei report. Posticipare auto-detect e import di terze parti finché accuratezza e compatibilità sono misurabili. |
| Sicurezza e privacy | Le ricette da URL vengono decompresse prima della validazione. L'input di lavoro non appartiene al modello serializzato. | Limitare import e decompressione all'ingresso, preservando i link emessi da Hexsmith. Verificare offline, assenza di rete inattesa e configurazione distribuita. |
| Prestazioni e scalabilità | Le regex hanno un worker. Il workbench e le ricette sono eseguiti nel browser. | Misurare latenza e reattività con più dimensioni d'input prima di assegnare altre operazioni a worker. Verificare anche memoria e peso dell'HTML autonomo. |
| Design, UX e accessibilità | Identità cromatica condivisa, modalità guidata, temi e baseline axe. Review delle schede e finestre in `App.tsx`, `Wizard.tsx` e `Onboarding.tsx`. | Correggere navigazione e perdita di lavoro. Provare i flussi su viewport stretta, zoom e tastiera prima di decidere ritocchi a densità e gerarchia. |
| Bilinguismo, codice e documentazione | Catalogo IT/EN centralizzato, report con alcune etichette bilingui combinate e link alla demo nei README. | Rendere i report coerenti con la lingua selezionata, automatizzare il controllo di parità delle chiavi e mantenere un solo backlog operativo. |

Verifiche della tranche: lint, typecheck, formattazione, 116 test unitari e di componente, 14 E2E Chromium incluse accessibilità e privacy, build PWA e HTML autonomo.

La tabella seguente governa il lavoro corrente. Le fasi W1–W12 e le stime originali nelle sezioni successive documentano l'impostazione storica.

### Attività residue e criteri di chiusura

| ID | Stato | Priorità / stima | Dipendenze | Criterio ed evidenza |
| --- | --- | --- | --- | --- |
| DOC-01 | FEATURE_DONE | P1 / bassa | — | README IT/EN allineati al catalogo e all'architettura in `src/`, con link reciproci e licenza GPL-3.0. |
| CSP-01 | FEATURE_DONE | P1 / bassa | — | La prima direttiva CSP resta effettiva, le copie sono segnalate come ignorate e la capitalizzazione delle parole chiave non cambia l'esito. Regressioni in `src/lib/csp.test.ts` superate sul commit `2ad6576` ([CI](https://github.com/chiaraberti13/hexsmith/actions/runs/46153142301)). |
| A11Y-01 | FEATURE_DONE | P1 / bassa | — | Navigazione schede con frecce, Home/End, focus e pannelli associati. Verifica Playwright del percorso da tastiera. |
| UX-03 | FEATURE_DONE | P1 / bassa | A11Y-01 | Trasformazioni e ricetta conservate in memoria tra schede. Test di continuità e reset dell'input al ricaricamento. |
| REGEX-01 | FEATURE_DONE | P1 / bassa | — | Segnalare il troncamento solo se un risultato è omesso. Test al limite esatto e oltre il limite. |
| A11Y-02 | FEATURE_DONE | P1 / media | — | Onboarding e wizard condividono un dialogo nativo. Verificati in Chromium il focus iniziale, la chiusura con Escape e il ritorno al pulsante di apertura. |
| SEC-01 | FEATURE_DONE | P1 / media | — | Limiti di risorse all'ingresso dell'import ricette: tetto sulla stringa compressa prima di decomprimere (`MAX_ENCODED_RECIPE_CHARS`), tetto sul JSON decompresso/importato prima di `JSON.parse`/validazione (`MAX_RECIPE_JSON_CHARS`, blocca la "decompression bomb"), e limiti di schema su lunghezza parametro (`MAX_PARAM_STRING_CHARS`) e numero di parametri per passo (`MAX_PARAMS_PER_STEP`). Nuovo esito `too-large` con messaggio IT/EN. Test in `src/recipes/recipes.test.ts` (link legittimo, hash sovradimensionato, bomba di decompressione, import gigante, parametro troppo lungo, troppi parametri). |
| I18N-01 | FEATURE_DONE | P2 / media | — | Parità chiavi/segnaposto IT-EN verificata (`src/i18n/index.test.ts`). Le frasi dei report (CSP/cookie/JWT) non mescolano più IT ed EN: i token tecnici e i valori dinamici restano letterali, mentre le frasi (presente/assente, ignorata, scaduto, firma non verificata, nessuna sorgente) usano chiavi i18n risolte in `ReportView` secondo la lingua. `ReportField` estesa con `labelKey`/`valueKey`/`valueParams`. Test di risoluzione IT/EN in `src/lib/csp.test.ts` e `src/lib/jwt.test.ts`. |
| DESIGN-01 | FEATURE_DONE | P2 / media | A11Y-01, A11Y-02 | Gate axe WCAG 2 AA esteso a viewport 320 px e al tema chiaro sui flussi principali (`e2e/a11y-responsive.spec.ts`), oltre al tema scuro già coperto da `a11y.spec.ts`. Risolto un difetto reale di contrasto: l'ambra/bronzo del tema chiaro usati come colore di testo (link, brand, output, pulsanti attivi, etichette) scendevano a 3.07–3.38:1; scuriti a `#8a5212`/`#7e4a12` (≥4.5:1 su tutte le superfici chiare, verifica di contrasto calcolata). Focus da tastiera coperto da A11Y-01/02 ed e2e funzionali. Verifica manuale di zoom 200% e screen reader tracciata tra le verifiche finali (QA-01). |
| DESIGN-02 | FEATURE_DONE | P2 / media | DESIGN-01 | Revisione completa del design system verso un'identità **professionale e tecnologica** ("cyber-slate", `src/index.css`): nuova palette su neutrali slate freddi con accento primario azzurro (il "Fang") e secondario violetto, token di tipografia (stack di sistema, **nessun web-font** a runtime per rispettare la promessa di privacy/CSP e il gate "no network"), spazi, raggi, ombre e transizioni. Gerarchia e coerenza unificate su pulsanti (varianti primario/icona), schede, segmented control, tab (stile underline con scroll orizzontale su viewport stretta), chip e badge. Controlli header rivisti: lingua come **segmented IT/EN** (`role=group`), tema con **icone SVG sole (chiaro) / luna (notte)**, logomark "fang" inline. Contrasto di tutti i colori-testo **verificato ≥ 4.5:1** (min 4.83:1) su entrambi i temi; asset di brand riallineati (banner EN/IT, favicon, screenshot EN/IT). Verde: 166 unit/componente, 23 E2E Chromium (gate axe WCAG AA a 320 px tema chiaro/scuro e gate privacy inclusi), lint/typecheck/formato, build PWA e single-file. |
| HTTP-01 | FEATURE_DONE | P2 / media | — | Operazione analyze `http-inspect` (`src/lib/http.ts`): scompone request-line (metodo, risorsa, versione) e header di una richiesta HTTP testuale, senza inviare traffico, ed evidenzia ambiguità di sicurezza (Host assente/duplicato, `Content-Length` + `Transfer-Encoding` insieme → request smuggling, CWE-444). Frasi del report localizzate IT/EN. Registrata nel catalogo e nella UI (nessuna UI nuova). Test in `src/lib/http.test.ts` (CRLF/LF, porta nell'Host, separazione corpo, note di sicurezza, request-line e header malformati). README IT/EN aggiornati. |
| UX-01 | FEATURE_DONE | P2 / bassa | — | Diagramma "interpretazione della richiesta" integrato nell'app come **SVG inline accessibile e bilingue** (`src/components/RequestInterpretation.tsx`), senza dipendenze né asset di terze parti, mostrato accanto allo strumento di ispezione HTTP. `role="img"` con titolo+descrizione, nodi e didascalia dai cataloghi IT/EN, colori su token del tema. Verifica axe WCAG AA del diagramma nei due temi e a 320 px (`e2e/a11y-responsive.spec.ts`); presenza condizionale testata in `Workbench.test.tsx`. |
| HASH-01 | FEATURE_DONE | P2 / media | — | **MD5** (`src/lib/md5.ts`, vettori RFC 1321) come hash di sola compatibilità (CWE-327) e **HMAC-SHA1/256/384/512** (`src/lib/hmac.ts`, RFC 2104 via WebCrypto, vettore noto verificato). La **chiave HMAC è un parametro segreto**: introdotto il meccanismo dei parametri segreti (`secretParams` in `OperationMeta`, UI chiave come campo password nel Workbench) e lo **strip in serializzazione** (`recipes/serialize.ts`) con test che provano che la chiave non compare mai in URL/JSON esportato; chiave vuota → errore gentile `MISSING_KEY`. **Worker per hashing: non necessario** (decisione tecnica) — `crypto.subtle.digest`/`sign` sono già asincroni e l'input è limitato da SEC-01/engine; da rivalutare solo con misure su input molto grandi. |
| RECIPE-01 | FEATURE_DONE | P3 / media | — | Import di ricette CyberChef (formato JSON `[{op,args}]`) verso il modello ricetta (`src/recipes/cyberchef.ts`): mappate le trasformazioni generiche supportate (To/From Base64 con rilevamento alfabeto URL-safe, URL/HTML/Hex encode-decode, MD5, SHA1, SHA2→256/384/512, JWT Decode); le operazioni non supportate vengono **segnalate** e quelle disattivate ignorate. Integrato nell'import del RecipeBoard (riconoscimento automatico del formato, avviso bilingue delle operazioni saltate). Test in `src/recipes/cyberchef.test.ts` (7) e flusso UI in `RecipeBoard.test.tsx`. |
| UX-02 | FEATURE_DONE | P3 / media | — | Auto-detect "Magic" (`src/content/detect.ts`): rilevatore puro che propone le operazioni di decodifica probabili (JWT, percent-encoding, entità HTML, Unicode escape, hex, Base64) con confidenza e spiegazione bilingue dell'ipotesi; **applica solo su conferma manuale** dal Workbench. Euristiche conservative con controllo dei falsi positivi (testo semplice → nessun suggerimento) e casi ambigui ordinati (es. `deadbeef` → hex + Base64). Test in `src/content/detect.test.ts` (9) e flusso UI in `Workbench.test.tsx`. |
| SIM-01 | FEATURE_DONE | P2 / media | — | Simulazioni pratiche guidate (nuovo tab, `src/content/simulations.ts` + `src/components/SimulationExplorer.tsx`): 4 scenari (JWT, Cookie, CSP, Encoding) × 3 casi (corretto/pericoloso/ambiguo) con dati **solo sintetici** (domini `.example`, token JWT sintetici). Ogni caso **esegue l'operazione reale** del catalogo sull'input e apre una nota (cosa si osserva / cosa significa / cosa NON si può concludere / azione), chiudibile con Esc o clic fuori (`Modal` esteso con `closeOnBackdrop`); filtri per difficoltà ed esito, selettore di scenario. Nessun payload eseguito, nessuna rete, output reso come testo. i18n IT/EN con parità delle chiavi. Test: `src/content/simulations.test.ts` (parità, dati sintetici, conteggi, opId del catalogo) e `SimulationExplorer.test.tsx`; a11y axe del tab, flusso e2e e gate privacy estesi. Verde: 166 unit/componente, 23 E2E Chromium, lint/typecheck/formato, build PWA e single-file. |
| STUDY-01 | FEATURE_DONE | P2 / media | SIM-01 | Guida allo Studio multi-livello collegata alle simulazioni. **Dati e UI pubblicati.** Modello dati (`src/content/study.ts`, 4 moduli JWT/Cookie/CSP/Encoding con livelli Base/Avanzato, checklist e riferimenti ai termini) + glossario (`src/content/glossary.ts`, 18 termini) + catalogo bilingue dedicato (`src/i18n/study.ts`, unito ai cataloghi in `index.ts`). UI (`src/components/StudyGuide.tsx`, nuovo tab `Studio`): switch **Base/Avanzato**, sezioni per livello (obiettivi, come funziona, errori comuni / meccanismi interni, standard, edge, correlazione, limiti), checklist pre/durante/post + "cosa NON inferire", **glossario a pannello inline** che si chiude con **Esc o clic fuori**. Collegamento **bidirezionale** modulo ↔ scenario (`STUDY_BY_SIMULATION`): la guida apre la simulazione collegata e viceversa; stato di navigazione in `App.tsx`. Contenuti con riferimenti reali verificati (RFC 7519/7515/2104/6265(bis)/4648/3986, CSP Level 3, CWE/OWASP), nessun URL inventato, solo dati sintetici. Test `src/content/study.test.ts` (7) + `src/components/StudyGuide.test.tsx` (3: switch livello, glossario apri/chiudi con Esc, link alla simulazione) + e2e (`study guide: switches level, uses the glossary and links to practice`) e gate axe del tab `Studio`. |
| MOCK-01 | FEATURE_DONE | P2 / media | SIM-01, STUDY-01 | Simulazioni evolute in **mockup interattivi fedeli** allo strumento (`src/components/SimulationExplorer.tsx`): selettore di **casi preimpostati** (chip con badge verdetto, filtrabili per difficoltà/esito), **editor di input** modificabile, **parametri regolabili** derivati dai metadati dell'operazione (flag booleani, select — gli encoder espongono i flag, gli inspector solo l'input), **riga di comando simulata inerte** in monospace (`hexsmith <op> [flag] <<< 'input'`) con avviso esplicito, e **esecuzione simulata** su richiesta («Esegui»): l'operazione reale del catalogo gira sul dato locale e produce output strutturato. Distinzione **draft modificabile ↔ snapshot eseguito** (avviso "modifiche non eseguite") e nota guidata legata al caso preimpostato (avvisa quando si eseguono dati modificati). Nessun comando sul sistema, nessuna rete, nessun file, nessun link apribile. Test: unit del flusso modifica→Esegui (`SimulationExplorer.test.tsx`) + e2e (`the simulation mockup runs edited synthetic input on demand`); a11y axe 390/1280 px nei due temi, build pulita. |
| QA-01 | PARTIAL | P1 / alta | Funzionalità previste per v1.0 | Coverage logica oltre soglia (lib 93,86% righe, complessivo 93,87% stmts / 86,21% branch via `pnpm test:coverage`, soglie 80% superate). Parità chiavi/segnaposto IT-EN automatizzata. **Lighthouse** sul preview di produzione (Chromium headless, singola esecuzione): Performance **99**, Accessibilità **100**, Best Practices **96** — KPI ≥ 90 soddisfatto. `pnpm audit --prod`: **nessuna vulnerabilità nota**. **Cross-browser: cablato in CI.** `playwright.config.ts` aggiunge Firefox e WebKit alla matrice sotto `CI`, il job e2e installa i tre browser con `--with-deps`; matrice confermata in locale con `--list` (17 test × 3 browser = 51 run). L'**esecuzione reale** avviene al primo run CI su `main` (push/PR): non innescabile dalla sandbox (dispatch API negato `actions:write`, download browser bloccato dalla rete). **Restano a verifica umana/CI:** esito del primo run cross-browser, usabilità con utenti, screen reader/zoom 200% manuali, configurazione di produzione e rollback sul commit candidato. |
| DEP-01 | FEATURE_DONE | P1 / bassa | — | `dompurify` aggiornata da 3.2.6 a 3.5.0: chiusi tutti gli advisory XSS moderati che toccavano la dipendenza di produzione cardine del Defense Playground. `pnpm audit --prod` non riporta più alcuna segnalazione su DOMPurify; `src/lib/sanitize.test.ts` e `DefensePlayground.test.tsx` superati. |
| DEP-02 | FEATURE_DONE | P2 / media | — | Migrazione `zod` 3.24.1 → 4.6.7 completata: `z.record(z.string(), …)`, tipo `ZodType<P, unknown>` in `core/types.ts`. `pnpm audit --prod` ora riporta **"No known vulnerabilities found"** (chiuso l'advisory DoS da memoria). 133 unit test e 16 E2E verdi, typecheck/lint/build (PWA + single-file) ok. Costo: bundle JS ~407 → ~457 kB (gzip ~122 → ~141 kB), accettabile per uno strumento cache/offline a fronte di zero vulnerabilità note. |
| REL-01 | TODO | P1 / media | QA-01 | Verificare deployment e rollback, protezioni finali di main e versione nel changelog. Pubblicare il tag stabile e verificarne il commit. |

La licenza effettiva è GPL-3.0. I riferimenti ad Apache-2.0 nelle sezioni storiche riportano una proposta iniziale. **Demo pubblica (verificata in rete 2026-12-17):** l'URL corretto è **`https://hexsmith-eta.vercel.app/`** — HTTP 200, `<title>Hexsmith — Offensive Web Toolkit</title>`, build Vite + PWA single-file (`<div id="root">`, `assets/index-*.js`, `registerSW.js`, `ds-theme-init.js`) coerente con questo repository; è il link già presente in `README.md`/`README.it.md`. **Attenzione:** `https://hexsmith.vercel.app/` (ipotizzato in una nota precedente) è un **progetto estraneo e non correlato** (app Next.js/Turbopack con autenticazione Clerk, descrizione «Build anything with AI») e **non va usato** come demo. Restano da verificare la corrispondenza della demo con il commit candidato alla release e il rollback (REL-01, richiede accesso al deploy).

Il dettaglio tecnico e i criteri di ciascuna fase restano nelle sezioni sottostanti.

---

## ⏱️ Stima di sviluppo (sintesi)

| Traguardo | Durata (team piccolo dedicato) | Effort |
| --- | --- | --- |
| Prova di fattibilità + vertical slice | ~2 settimane | ~12 gg/uomo |
| MVP ristretto pubblicabile | ~4–5 settimane | ~28 gg/uomo |
| **v1.0 "da colloquio"** | **~9–12 settimane (2–3 mesi)** | **~65–80 gg/uomo** |
| Fase crescita | continua | — |

> ⚠️ **I tempi sono un'ipotesi da ricalibrare dopo il primo incremento, non una promessa.** L'effort dipende dalla reale disponibilità delle persone e dalla profondità dei contenuti didattici. *Ipotesi: team piccolo dedicato (vedi [appendice ruoli](#-appendice-il-team-ideale-per-disciplina)). Persona sola part-time → ×2–3.*

---

## 📑 Indice

1. [TL;DR](#-tldr)
2. [Ricerca di settore](#-ricerca-di-settore)
3. [Pubblico, personas e casi d'uso](#-pubblico-personas-e-casi-duso)
4. [Proposta di valore unica](#-proposta-di-valore-unica)
5. [Modello dati: il contratto testo/byte](#-modello-dati-il-contratto-testobyte)
6. [Funzionalità in dettaglio (MVP ristretto)](#-funzionalità-in-dettaglio-mvp-ristretto)
7. [Il cuore del prodotto: Attacco ⇄ Difesa](#-il-cuore-del-prodotto-attacco--difesa)
8. [Architettura tecnica e stack](#-architettura-tecnica-e-stack)
9. [Nodi tecnici da risolvere subito](#-nodi-tecnici-da-risolvere-subito)
10. [Design, UI/UX e identità visiva](#-design-uiux-e-identità-visiva)
11. [Usabilità per utenti non esperti](#-usabilità-per-utenti-non-esperti)
12. [Accessibilità](#-accessibilità)
13. [Privacy: promessa precisa e verificabile](#-privacy-promessa-precisa-e-verificabile)
14. [Threat model e sicurezza come test concreti](#-threat-model-e-sicurezza-come-test-concreti)
15. [Etica, aspetti legali e licenza](#-etica-aspetti-legali-e-licenza)
16. [Modello di sviluppo, governance e pubblicazione](#-modello-di-sviluppo-governance-e-pubblicazione)
17. [Hosting e deploy (Vercel)](#-hosting-e-deploy-vercel)
18. [Comunicazione, crescita e SEO](#-comunicazione-crescita-e-seo)
19. [KPI: utilità e comprensione, non solo traffico](#-kpi-utilità-e-comprensione-non-solo-traffico)
20. [Il team: 3 cappelli realistici](#-il-team-3-cappelli-realistici)
21. [Roadmap a fasi (feasibility-first)](#-roadmap-a-fasi-feasibility-first)
22. [Rischi e mitigazioni](#-rischi-e-mitigazioni)
23. [Appendice: il team ideale per disciplina](#-appendice-il-team-ideale-per-disciplina)

---

## 🎯 TL;DR

Hexsmith è un **coltellino svizzero per la sicurezza offensiva del web**, con elaborazione **client-side** (gira nel browser; input, token e chiavi non vengono trasmessi a servizi remoti). Un bug bounty hunter o un pentester costruisce una **catena di trasformazioni** (encode/decode, hashing, generazione di payload didattici), **la salva in un URL condivisibile** e la riusa ogni giorno. Rispetto a tutto ciò che esiste oggi, l'identità sta in **un** punto, non in venti:

> **Ogni trasformazione è legata al suo contesto d'uso e alla sua contromisura difensiva.** Non "fa tante cose": fa *capire* cosa cambia in una stringa e *come ci si difende* nel contesto giusto.

Questo significa, concretamente, che per ogni passaggio Hexsmith mostra sempre **quattro cose**:

1. **Cosa fa** la trasformazione.
2. **Dove è pertinente** e quali prerequisiti richiede.
3. **Cosa *non* dimostra** (un payload generato non prova una vulnerabilità).
4. **Come difendersi**, con esempio sicuro e riferimento CWE/OWASP.

Il secondo tratto distintivo: è pensato per essere **usato anche da non esperti** (modalità guidata, linguaggio semplice, esempi precaricati, wizard "non so cosa mi serve").

- **Formato:** Single Page Application statica, deployabile anche come **singolo file HTML** e installabile come **PWA offline** (uso in VM isolate durante i pentest on-premises).
- **Perché porta traffico:** strumento d'uso *quotidiano* → ritorno costante; condivisione di "ricette" via URL; SEO su centinaia di query tecniche.

---

## 🔍 Ricerca di settore

Dati raccolti il 2026-10-30:

- **Gli strumenti client-side "da browser" sono quelli che fanno più numeri e fidelizzano.** CyberChef (GCHQ) è intorno alle **~35k stelle** ed è arrivato **#1 in GitHub Trending**. I motivi citati sono i tre pilastri su cui Hexsmith si innesta: **elaborazione locale** (nulla inviato al server), **ampiezza** (300+ operazioni componibili), **zero installazione** (compilabile in un unico file HTML, condivisibile e usabile offline). Fonti: [CyberChef su GitHub](https://github.com/gchq/CyberChef), [i-programmer](https://www.i-programmer.info/news/90/13117.html), [ossinsight](https://ossinsight.io/analyze/gchq/CyberChef).
- **Spazio di posizionamento libero.** CyberChef è *generalista*. Un toolkit **focalizzato sull'offensive web security** con payload contestuali, cheat-sheet interattivi **e una modalità per non esperti** è una nicchia scoperta e molto cercata.
- **Cosa premia la community:** progetti che mostrano **ragionamento, non solo uso di tool**, con **finding → impatto → remediation**, documentazione e condivisione pubblica. Fonti: [TryHackMe – building a portfolio](https://tryhackme.com/resources/blog/how-to-build-a-cyber-security-portfolio-that-gets-you-hired-in-2027), [Pentest portfolio projects](https://codelabsacademy.com/en/blog/pentest-portfolio-ethical-hacking-projects-2026).

---

## 👥 Pubblico, personas e casi d'uso

**Persona A — "Marco, bug bounty hunter".** Vuole velocità: costruisce varianti di payload, le prova, salva la ricetta. Usa Hexsmith in modalità esperto, da tastiera.

**Persona B — "Sara, studentessa di web security".** Sta imparando: le serve capire *perché* un payload funziona, *in quale contesto* e *come* ci si difende. Usa la modalità guidata, il wizard e i pannelli "Difesa".

**Persona C — "Luca, sviluppatore back-end non esperto di security".** Deve solo decodificare un JWT o capire un encoding strano in una risposta API — e magari copiare la fix corretta nel suo stack. Vuole un'interfaccia che non lo faccia sentire perso.

**Casi d'uso tipici**
1. "Input riflesso: fammi capire quali payload XSS sono pertinenti per i diversi contesti (attributo, tag, JS, URL), con i prerequisiti e la difesa contestuale di ciascuno."
2. "Decodifica questo JWT, mostrami header/claim; se fornisco anche una chiave, verifica la firma e separa chiaramente la validità della firma dalla validazione di scadenza/issuer/audience."
3. "Trasforma il payload passando per URL-encode → doppio URL-encode → base64 → unicode escape, mostrando ogni passaggio e il tipo (testo/byte) a ogni stadio."
4. "Spiegami in parole semplici in quale contesto questo payload è pertinente e come un sito si difende, con uno snippet copy-paste nel mio linguaggio."

---

## 💎 Proposta di valore unica

1. **Contesto → trasformazione → difesa** come esperienza principale, non come scheda accessoria. È qui l'identità del prodotto.
2. **Elaborazione locale.** Input, token e chiavi vengono elaborati nel browser e **non** trasmessi a servizi remoti (vedi [Privacy](#-privacy-promessa-precisa-e-verificabile) per la formulazione precisa e i suoi limiti).
3. **Ricette componibili e condivisibili** via URL (`#recipe=…`), con condivisione **sicura per default** (solo operazioni e parametri non sensibili; input e segreti mai serializzati senza consenso esplicito).
4. **Doppio livello: esperto e principiante** → lo stesso strumento serve il bug hunter e il novizio, grazie a modalità guidata, wizard e glossario.
5. **Remediation azionabile:** per ogni attacco didattico, una fix **copy-paste** nel linguaggio dell'utente, non solo teoria.
6. **Bilingue IT/EN**, bello, accessibile, usabile **offline** (PWA / single-file).

---

## 🧱 Modello dati: il contratto testo/byte

> **Prima di ampliare la UI, si definisce il contratto dei dati.** Base64, hashing e compressione lavorano sui **byte**: trattare tutto come stringhe produce risultati ambigui o errati (es. un Base64 di dati binari, o un hash di un input non-UTF-8). Questo capitolo è un **prerequisito della Fase 0** e non va rimandato.

### Tipi di valore

Ogni valore che scorre nella ricetta è esplicitamente **testo** o **byte**:

```ts
// valore che attraversa la catena
type WfValue =
  | { kind: 'text'; value: string; encoding: 'utf-8' }   // encoding dichiarato, default UTF-8
  | { kind: 'bytes'; value: Uint8Array };

// metadati di un'operazione
interface Operation<P = Record<string, unknown>> {
  id: string;                       // es. 'base64-encode'
  category: 'transform' | 'analyze' | 'generate';
  accepts: ('text' | 'bytes')[];    // tipi di input ammessi
  produces: 'text' | 'bytes' | 'report';
  paramsSchema: ZodSchema<P>;        // schema validato dei parametri
  run(input: WfValue, params: P, ctx: RunContext): Promise<WfResult>;
}
```

### Tre famiglie, tre contratti distinti

Decodificare Base64, ispezionare un JWT e produrre esempi XSS **non hanno lo stesso contratto** di input/output. Si distinguono quindi:

| Famiglia | Input → Output | Esempi |
| --- | --- | --- |
| **Transform** | `WfValue → WfValue` | Base64, URL-encode, Hex, Gzip |
| **Analyze** | `WfValue → report` (struttura, non muta la catena) | JWT inspector, CSP analyzer, Set-Cookie parser |
| **Generate** | `params → WfValue` (nessun input obbligatorio) | esempi XSS/SQLi didattici |

### Requisiti del contratto (tutti verificabili con test)

- **Tipi espliciti** per testo e byte; conversione solo esplicita e dichiarata.
- **Encoding dichiarato**, UTF-8 come default; errori di decodifica gestiti, mai silenziosi.
- **Schema parametri validato** (Zod) per ogni operazione; input fuori schema → errore strutturato.
- **Versione del formato ricetta** + **migrazioni** (`recipeFormat: 2`) per non rompere i link salvati.
- **Limiti** di dimensione input, tempo di esecuzione e dimensione output (vedi [nodi tecnici](#-nodi-tecnici-da-risolvere-subito)).
- **Annullamento** delle elaborazioni in corso (`AbortSignal`), con garanzia che un risultato vecchio non sovrascriva uno nuovo.
- **Errori strutturati e traducibili** (`{ code, params }` → testo IT/EN), mai stack trace in UI.

Documentazione di riferimento: [Zod](https://zod.dev/), [`Uint8Array`/`TextEncoder` (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder), [`AbortController` (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/AbortController).

---

## 🧰 Funzionalità in dettaglio (MVP ristretto)

> **Principio guida:** *meglio otto operazioni impeccabili che trenta con casi limite poco gestiti.* L'MVP si concentra su **tre flussi completi**. Tutto il resto è rimandato a incrementi successivi, a partire dal JWT Workbench.

### MVP — i tre flussi (v0.1)

| Flusso | Operazioni / funzioni | Nota |
| --- | --- | --- |
| **1. Capire una stringa** | Base64 / Base64URL, URL-encode (singolo/doppio), HTML entities, Hex, **SHA-256** | SHA-256 è la prima operazione crittografica, sul contratto a byte |
| **2. Comporre trasformazioni** | Catena di operazioni, riordino **accessibile** (non solo drag & drop), risultati intermedi per step, **undo/redo** | Il motore "ricetta" vero e proprio |
| **3. Capire un contesto XSS** | Esempi didattici per contesto (HTML body, attributo, JS string, URL, SVG), **prerequisiti** e **difesa contestuale** | Qui il pannello Difesa è protagonista |

Più le funzioni trasversali indispensabili: **ricetta condivisibile via URL** (condivisione sicura per default), **export/import JSON** con validazione, **copia output**, **i18n IT/EN**, **tema chiaro/scuro**, **onboarding** (3 schermate) e **wizard "non so cosa mi serve"** per i principianti.

### 🔜 Rimandato (primo incremento dopo l'MVP)

- **JWT Workbench** — primo incremento, utile anche agli sviluppatori non specialisti e facilmente riconoscibile come funzione autonoma (vedi precisazioni nei [nodi tecnici](#-nodi-tecnici-da-risolvere-subito)).

### 🔜 Rimandato (fasi successive)

- Hashing esteso (MD5, SHA-1/384/512, HMAC), compressione (Gzip/Deflate), ROT/charcode, Unicode escape.
- **Payload pack estesi**: SQLi (per DB), SSTI (Jinja2/Twig/Freemarker…), LFI/Path traversal, command injection, SSRF, open redirect — ciascuno con payload **inerti** + difesa + OWASP/CWE.
- **Toolkit HTTP** (builder/parser request, cookie inspector, CSP analyzer, Set-Cookie parser).
- **Regex builder/tester** (anti-ReDoS, in worker) e **diff** output.
- **"Magic" / auto-detect** dell'operazione probabile.
- **Importer ricette CyberChef** e **Defense Playground** (vedi sotto).

---

## 🛡️ Il cuore del prodotto: Attacco ⇄ Difesa

Il binomio attacco/difesa è l'elemento che stacca Hexsmith da CyberChef. Va reso **concreto e interattivo**, non teorico. Il pannello Difesa è parte dell'esperienza principale: compare accanto a ogni trasformazione/payload, non in una scheda nascosta.

### A. Snippet di remediation multi-linguaggio ("Copy-Paste Fix")

Per ogni payload generato, il tab "Difesa" mostra **codice pronto da incollare**, non solo il principio:

- **SQLi** → Node.js (Prisma / `pg`), Python (SQLAlchemy / psycopg3), PHP (PDO prepared), Go (`database/sql`).
- **XSS** → contextual encoding in React (JSX nativo), Blade/Twig, Go templates. Nota didattica esplicita: **la CSP è una difesa *aggiuntiva*, non un sostituto dell'output encoding contestuale.**
- **SSRF** → allowlist IP corretta + disabilitazione dei redirect HTTP nel client standard.

### B. Interpretazione della richiesta / Request interpretation

```mermaid
flowchart TD
    request["Richiesta ricevuta / Incoming request"] --> proxy["Proxy: interpreta e inoltra / Parses and forwards"]
    proxy --> app["App: ricava metodo e percorso / Reads method and path"]
    app --> route{"Percorso previsto? / Expected path?"}
    route -->|"/guida"| allow["Mostra la guida / Show the guide"]
    route -->|"/help"| missing["Cerca la rotta / Look up the route"]
```

**IT.** In questo esempio, il proxy inoltra `/help` come `/guida` per una regola di riscrittura. L'applicazione riceve `/guida` e usa quel percorso per scegliere la pagina. Un test d'integrazione può verificare quale percorso vede ciascun componente e che i controlli di accesso si applichino alla risorsa effettivamente servita.

**EN.** In this example, a rewrite rule forwards `/help` as `/guida`. The application receives `/guida` and uses that path to select the page. An integration test can verify which path each component sees and whether access checks apply to the resource actually served.

### C. "Defense Playground" (sanitizer in-browser)

Una tab in cui l'utente inserisce il payload generato dentro una simulazione di [`DOMPurify`](https://github.com/cure53/DOMPurify) (con configurazioni permissive/restrittive) o dentro funzioni di escape, per vedere **in tempo reale** se il payload sopravvive. Chiude il cerchio: dall'attacco alla verifica della difesa.

### Cosa un payload *non* dimostra

Regola didattica presente ovunque nel prodotto: **un payload generato non prova una vulnerabilità**. Hexsmith genera esempi inerti per capire contesto e difesa, non conferme di exploit.

---

## 🏗️ Architettura tecnica e stack

Tutto **client-side**.

| Area | Scelta | Documentazione |
| --- | --- | --- |
| Linguaggio | **TypeScript** | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) |
| UI | **React 19** | [react.dev](https://react.dev) |
| Build | **Vite** | [vite.dev](https://vite.dev) |
| Single-file | **vite-plugin-singlefile** | [github.com/richardtallent/vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) |
| PWA | **@vite-pwa/plugin** | [vite-pwa-org.netlify.app](https://vite-pwa-org.netlify.app/) |
| Stile | **Tailwind CSS** | [tailwindcss.com/docs](https://tailwindcss.com/docs) |
| Stato | **Zustand** (`persist`) | [zustand.docs.pmnd.rs](https://zustand.docs.pmnd.rs/) |
| Validazione schema | **Zod** | [zod.dev](https://zod.dev/) |
| Compressione URL | **lz-string** (o Deflate nativo) | [github.com/pieroxy/lz-string](https://github.com/pieroxy/lz-string) |
| Virtualizzazione | **@tanstack/react-virtual** | [tanstack.com/virtual](https://tanstack.com/virtual/latest) |
| JWT | **`jose`** | [github.com/panva/jose](https://github.com/panva/jose) |
| Hashing | **WebCrypto** + `hash-wasm` | [MDN WebCrypto](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API), [hash-wasm](https://github.com/Daninet/hash-wasm) |
| Calcolo pesante | **Web Workers** | [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) |
| Rendering sicuro | **DOMPurify** | [github.com/cure53/DOMPurify](https://github.com/cure53/DOMPurify) |
| Test | **Vitest** + **Playwright** | [vitest.dev](https://vitest.dev), [playwright.dev](https://playwright.dev) |
| Hosting | **Vercel** | [vercel.com/docs](https://vercel.com/docs) |

**Principi architetturali:**
- **Logica pura separata dalla UI:** ogni operazione è una funzione testata singolarmente, conforme al [contratto testo/byte](#-modello-dati-il-contratto-testobyte). Aggiungere un payload = aggiungere **dati**, non codice.
- **Operazioni pesanti nei Web Worker**, con terminazione al timeout.
- **Determinismo:** stesso input + stessa ricetta = stesso output.
- **Nessun backend, nessuna telemetria invasiva, nessun asset di terze parti a runtime.**

```
src/
├─ core/       # contratto WfValue, tipi testo/byte, errori strutturati, abort
├─ lib/        # operazioni pure testabili (encode, hash, jwt, payloads…) + test
├─ recipes/    # definizione dichiarativa di operazioni e payload pack (dati)
│  ├─ serialize.ts   # pipeline URL: JSON → compress → Base64URL + fallback
│  └─ migrate.ts     # migrazioni del formato ricetta
├─ content/    # testi didattici "Attacco/Difesa" + snippet remediation (dati)
├─ components/ # UI: RecipeBoard, OperationCard, DefensePanel, Wizard, JwtWorkbench…
├─ workers/    # calcolo pesante (hash, regex) — inlinabili via Blob nel single-file
├─ store.ts    # stato (ricetta, tema, lingua) con persist
├─ i18n/       # cataloghi IT/EN
└─ App.tsx
```

---

## 🔧 Nodi tecnici da risolvere subito

Questi punti vanno affrontati **in Fase 0 come prova di fattibilità**, non lasciati come sorpresa alla fine.

### 1. Serializzazione dello stato nell'URL (`#recipe=…`)
Una ricetta a più passaggi genera URL enormi; browser, proxy e chat (Slack/Discord) troncano o rompono i link lunghi.
- **Pipeline di compressione:** `Recipe JSON → (MessagePack/CBOR opzionale) → Deflate/lz-string → Base64URL`.
- **Fallback locale:** se l'URL supera **~1.800 caratteri**, Hexsmith non genera un link rotto: avvisa l'utente e propone **export JSON** o **copia negli appunti**.
- **Nota privacy:** il fragment `#recipe=` normalmente non viaggia nella richiesta HTTP, ma finisce in cronologia, clipboard, screenshot, messaggi. Vedi [Privacy](#-privacy-promessa-precisa-e-verificabile): per default si serializzano **solo operazioni e parametri non sensibili**.

### 2. Web Workers + build single-file HTML
Con `vite-plugin-singlefile`, un `new Worker(new URL('./worker.ts', import.meta.url))` **fallisce**: non esiste un file JS separato da caricare via HTTP.
- **Soluzione:** inlining del worker via `Blob` + `URL.createObjectURL`.

```ts
// porzione che fallisce nel single-file
const worker = new Worker(new URL('./hash.worker.ts', import.meta.url), { type: 'module' });
```

```ts
// porzione corretta: worker inline da stringa (funziona anche in file:// monolitico)
const workerBlob = new Blob([workerCodeString], { type: 'application/javascript' });
const worker = new Worker(URL.createObjectURL(workerBlob));
```

Va configurato uno step di build che trasforma i file dei worker in stringhe inline per la variante single-file.

### 3. Esecuzione da `file://` (single-file reale)
Prima di promettere il single-file, **verificare in Fase 0** che funzionino sotto `file://`, sui browser supportati: **Web Worker inline**, **WebCrypto**, **WASM** (hash-wasm) e la **CSP**. È un test di fattibilità, non un dettaglio di rifinitura.

### 4. Input pesanti (no crash di memoria/DOM)
I pentester incollano dump esadecimali da 10 MB o liste enormi; React va in crisi a renderizzare stringhe giganti.
- **Virtualizzazione** input/output ([@tanstack/react-virtual](https://tanstack.com/virtual/latest)) oltre ~1 MB o ~10.000 righe.
- **Preview troncata** con avviso: *"Output troncato a 500 KB per la visualizzazione (il pulsante Copia include l'intero output)."*

### 5. Precisazioni su JWT, regex, compressione, sanitizzazione

| Punto | Precisazione da implementare |
| --- | --- |
| **JWT: "segreti deboli"** | Non si deduce la robustezza del segreto dal solo token. **Distinguere** l'analisi del token (header/claim/scadenze) dalla **valutazione di una chiave fornita dall'utente**. |
| **Verifica JWT** | Separare **firma valida** da **validazione** di scadenza, issuer, audience e algoritmo consentito. Evidenziare `alg:none` come caso a parte. |
| **Regex anti-ReDoS** | Il worker mantiene reattiva la UI, ma va **terminato al timeout** e vanno **limitati input e output**. |
| **Gzip/Deflate** | Limitare anche la **dimensione decompressa** (zip-bomb), non solo quella in ingresso. |
| **DOMPurify** | Per *mostrare* payload usare **testo** (`textContent`/`<pre>`); sanitizzare HTML **solo** quando il rendering HTML è davvero necessario (es. Defense Playground). |

---

## 🎨 Design, UI/UX e identità visiva

- **Metafora "officina/forgia":** tavolo a 3 colonne (Input · Ricetta · Output), operazioni come "attrezzi". Il **pannello Difesa è sempre visibile** accanto al passaggio selezionato. Tema scuro di default, accenti caldi (ambra/bronzo).
- **Design system condiviso** (token colore/spaziatura/tipografia). Tipografia UI grottesca + monospace per input/output.
- **Icone e micro-diagrammi SVG** per ogni famiglia di payload, per i pannelli Difesa e per il diagramma "Parsing Mismatch".
- **Share card** (SVG→PNG) per le ricette condivise, generata client-side.
- **Micro-interazioni sobrie**, rispetto di `prefers-reduced-motion`.

---

## 🧑‍🎓 Usabilità per utenti non esperti

Requisito esplicito: Hexsmith deve essere **utilizzabile anche da chi non è esperto**.

- **Due modalità.** *Guidata* (default al primo accesso) e *Esperto* (toggle persistente). In guidata ogni operazione mostra "cosa fa" in linguaggio semplice.
- **Wizard "Non so cosa mi serve"** (decision tree per principianti). Esempio di flusso:
  1. *"Dove viene riflesso il tuo dato?"* → [body HTML] / [attributo `href`] / [script JS inline].
  2. *"Ci sono filtri evidenti?"* → [blocca le virgolette `"`] / [rimuove `<script>`].
  3. *Risultato:* Hexsmith compone la ricetta corretta, mostra il payload didattico pertinente **e spiega il perché** — con la difesa accanto.
- **Onboarding** di 3 schermate + tour contestuale richiamabile.
- **Esempi precaricati** ("Prova: decodifica una stringa", "Prova: costruisci una catena") → risultato in un clic.
- **Spiegazioni a scomparsa:** ogni passaggio ha un "ℹ️ Perché?"; i dettagli tecnici si espandono su richiesta.
- **Errori gentili:** "cosa è successo → perché → cosa fare", mai stack trace.
- **Glossario inline** (hover/tap su "payload", "encoding", "JWT") e **ricerca comandi** (`Ctrl/⌘+K`).

**Criterio:** chi non sa cos'è un payload riesce comunque a decodificare una stringa, capire in quale contesto un esempio è pertinente e vedere la difesa, **senza leggere documentazione**.

---

## ♿ Accessibilità

Target **WCAG 2.1 AA**: contrasto verificato, **navigazione da tastiera completa anche per il riordino della ricetta** (non solo drag & drop), `aria-*`, focus visibile, significati mai affidati al solo colore (icone + etichette), `prefers-reduced-motion`, layout responsive a 390 px e 768 px. Test automatici (axe) in CI + verifica manuale (tastiera, screen reader) prima di ogni release.

---

## 🔐 Privacy: promessa precisa e verificabile

> **Client-side è un'ottima scelta, ma non equivale automaticamente a "privacy totale".** Hosting, script esterni, estensioni del browser e link condivisi restano superfici di esposizione. La promessa va formulata in modo preciso e **verificabile con test**.

**Promessa pubblica:**

> **Input, token e chiavi vengono elaborati localmente. L'app non li trasmette a servizi remoti.**

**Specifiche concrete (tutte verificabili):**
- **Nessun font, script o asset caricato da terze parti** durante l'uso (self-hosting totale).
- **Nessuna persistenza** di input, JWT o chiavi per impostazione predefinita.
- Persistenza limitata a **preferenze** e **ricette salvate esplicitamente**.
- Pulsante **"Cancella dati locali"** sempre raggiungibile.
- **Test automatici** che rilevino richieste di rete inattese (fail della CI se l'app tenta una connessione non prevista).

### ⚠️ Attenzione ai link condivisi
Il fragment `#recipe=` normalmente non viene inviato al server nella richiesta HTTP, ma il link può comunque finire in **cronologia, clipboard, screenshot o messaggi**.
- **Per default si serializzano solo operazioni e parametri non sensibili.**
- L'inclusione dell'**input** richiede un **consenso esplicito con anteprima** di ciò che verrà condiviso.
- **Chiavi e segreti non vengono mai serializzati** nell'URL.

---

## 🧪 Threat model e sicurezza come test concreti

Prima dei test, un piccolo **threat model**: *cosa proteggiamo, da chi, attraverso quali ingressi.*

- **Cosa proteggiamo:** l'utente (che il suo input/segreti non escano dal browser) e l'app stessa (che non venga usata contro chi la apre).
- **Ingressi critici:** input dell'utente, **ricette importate** (JSON), **fragment URL** (`#recipe=`), **contenuti community** (fase crescita).
- **Da chi:** ricette/URL ostili costruiti da terzi, contenuti community malevoli, self-XSS.

**AppSec (misure):**
- La UI **non esegue mai** i payload: rendering come testo; dove serve mostrare HTML (Defense Playground), si passa da **DOMPurify**.
- **CSP** stringente, nessuno script inline non hashato, **no `eval`**.
- Regex tester con **timeout/limiti** anti-ReDoS (eseguito in worker e terminato).
- Dipendenze pinnate, **SBOM** e audit in CI.

**I test di sicurezza devono verificare almeno che:**
- Il **testo ostile non venga mai eseguito**.
- Una **ricetta importata non possa attivare operazioni sconosciute** (allowlist di operazioni note).
- Le **ricette malformate** vengano **rifiutate senza bloccare** l'app.
- Gli **output eccessivi** vengano interrotti (limiti di dimensione/tempo).
- I **risultati vecchi non sovrascrivano** quelli di un'elaborazione nuova (coerenza con l'abort).
- I **segreti non compaiano** in storage, URL o log.

> La **copertura all'80%** su `lib/` è utile, ma **non sostituisce** questi scenari: vanno scritti come test espliciti e bloccanti.

---

## ⚖️ Etica, aspetti legali e licenza

**Etica:**
- **Disclaimer** sempre visibile: payload per **test autorizzati, CTF e studio**; l'uso non autorizzato è illegale e a responsabilità dell'utente.
- **Nessun exploit "armato"** (no C2, no shell pronte, no tecniche pensate solo per evadere i controlli a fini malevoli): payload **didattici e inerti** (es. `alert(document.domain)`, `' OR 1=1--`), **ogni attacco accompagnato dalla difesa**.

**Licenza — consigliata: [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).**
- La v2.1 proponeva GPL-3.0. **Molte aziende e team interni di security vietano ai dipendenti di contribuire a repo GPL-3** o di includere tool GPL nei propri toolkit interni, per policy legali.
- **Apache-2.0** (la stessa di CyberChef) tutela da responsabilità (`AS IS`), **incoraggia l'adozione enterprise** e non spaventa i contributori, pur mantenendo il progetto libero. (Alternativa semplice: **MIT**.)
- *Trade-off:* la GPL-3.0 offre più copyleft (le derivate restano aperte). Se l'obiettivo prioritario è l'adozione e il portfolio, Apache-2.0 è la scelta migliore; resta una decisione modificabile.

**Protezione contro takedown (GitHub Acceptable Use Policy):**
- GitHub monitora attivamente i repo con "payloads" ed exploit. Per evitare segnalazioni o blocchi algoritmici, dal giorno 1:
  - File **`SECURITY.md`** esplicito + policy nel README: i payload inclusi sono **esclusivamente didattici e non distruttivi** (`alert(document.domain)`, `' OR 1=1--`), **non** zero-day né shell reversibili.
  - Taglio editoriale coerente: ogni attacco è presentato **con la sua difesa**.

---

## 🛠️ Modello di sviluppo, governance e pubblicazione

> Requisito: **il team ha totale libertà di sviluppo coerente col progetto**, e **ogni modifica va pubblicata sul `main` del repo**.

**Libertà del team (entro paletti chiari).** Il team è autonomo nelle scelte tecniche *purché* rispetti quattro vincoli non negoziabili: **sicurezza/etica** (AppSec + "ogni attacco con la sua difesa", no exploit armati), **privacy** (elaborazione locale, nessun segreto fuori dal browser), **modello dati** (contratto testo/byte) e **design system** (coerenza visiva e accessibilità AA). Dentro questi paletti, decide liberamente *come* realizzare ogni incremento.

**Workflow Git — ogni modifica arriva su `main` (GitHub Flow):**
1. `main` è sempre **deployabile** e **protetto** (no push diretto; PR obbligatoria; CI verde + 1 review).
2. Ogni lavoro su un **feature branch** (`feat/…`, `fix/…`).
3. **Pull Request** → la CI esegue lint, type-check, test, build e pubblica un **preview deploy**.
4. Review con checklist → **merge su `main`** (squash) → **deploy in produzione automatico**.
5. **Conventional Commits** ([spec](https://www.conventionalcommits.org/)) + **SemVer** + changelog + tag di release.

**Qualità (gate bloccanti in CI):** ESLint, TypeScript strict, Vitest con soglia di copertura su `lib/`, **test di sicurezza del threat model**, build (anche variante single-file), **test "nessuna richiesta di rete inattesa"**, axe (a11y), audit dipendenze, Lighthouse CI. Nessun merge su `main` senza gate verdi.

---

## ▲ Hosting e deploy (Vercel)

**Scelta consigliata: [Vercel](https://vercel.com/docs)** — ideale per una SPA statica come Hexsmith:

- **Production su `main`:** ogni merge fa un deploy atomico (rollback immediato).
- **Preview deploy per ogni PR:** URL di anteprima → si valida UX/design/accessibilità *prima* del merge.
- **Zero-config** per Vite, HTTPS automatico, CDN/edge globale, dominio custom.
- **Costo:** Hobby gratuito adatto a un progetto open-source.
- **Header di sicurezza:** CSP e affini configurati via `vercel.json` (coerenti con la variante `file://`).

**Alternative valide:** **Cloudflare Pages** e **GitHub Pages**. La build **single-file HTML** e la **PWA offline** restano disponibili a prescindere dall'hosting.

---

## 📣 Comunicazione, crescita e SEO

**Loop virale:** ricerca ("decode JWT online"…) → uso → **ricetta condivisibile** + **share card** → altri utenti → in fondo a ogni pagina "costruito da **Chiara Berti** → portfolio + GitHub".

- **Ponte da CyberChef:** l'**importer di ricette CyberChef** (es. `To_Base64('A-Za-z0-9+/=')|URL_Decode()`) azzera l'attrito di migrazione per chi già usa tool simili.
- **SEO programmatico** su decine di intenti ("XSS cheat sheet interattivo", "JWT debugger", "SSTI payloads").
- **Lancio:** Show HN, r/netsec, r/bugbounty, X/Mastodon infosec, Dev.to.
- **Contenuti journal** sul tuo sito (2–3 articoli) + README con GIF/asciinema.

---

## 📊 KPI: utilità e comprensione, non solo traffico

Stelle e visite sono obiettivi di **crescita**, non prove del **valore** del prodotto. Si misurano entrambe.

### Crescita

| Metrica | 3 mesi | 12 mesi | Fonte |
| --- | --- | --- | --- |
| Visitatori unici / mese | 2.000 | 20.000+ | analytics privacy-friendly |
| Stelle GitHub | 150 | 1.000+ | GitHub |
| Query SEO in top-10 | 5 | 40+ | Search Console |
| Backlink verso il tuo sito | 10 | 100+ | Search Console |

### Qualità tecnica

| Metrica | 3 mesi | 12 mesi | Fonte |
| --- | --- | --- | --- |
| Copertura test logica (`lib`) | ≥ 80% | ≥ 90% | Vitest |
| Scenari threat model coperti | 100% | 100% | Vitest/Playwright |
| Lighthouse (Perf/A11y) | ≥ 90 | ≥ 95 | Lighthouse CI |

### Utilità e comprensione (test di usabilità con compiti osservabili)

In sessioni **volontarie**, senza raccogliere gli input degli utenti:

- Un principiante completa una **decodifica senza aiuto**?
- Sa spiegare la **differenza tra encoding e cifratura**?
- Capisce che **decodificare un JWT non significa verificarlo**?
- Un esperto riesce a **ricostruire e riusare una ricetta** rapidamente?

---

## 🧑‍🤝‍🧑 Il team: 3 cappelli realistici

Se a realizzare Hexsmith è una persona sola o un piccolo team (2–3 persone), i ~20 ruoli "ideali" diventano dispersivi. Nel lavoro reale sono **tre cappelli** che si indossano a rotazione. L'elenco completo per disciplina resta in [appendice](#-appendice-il-team-ideale-per-disciplina) come checklist "per non dimenticare nessuna dimensione".

```
┌───────────────────────────────────────────────────────────────┐
│                      CORE TEAM LEAN                           │
├──────────────────────────┬────────────────────────────────────┤
│ 1. Product & AppSec       │ Offensive security, remediation,  │
│    (Security + Content)   │ contenuti didattici, conformità,  │
│                           │ correttezza/liceità dei payload   │
├──────────────────────────┼────────────────────────────────────┤
│ 2. Frontend & DX          │ React, Zustand, UI/UX, A11y,      │
│    (Engineering)          │ Web Workers, Vite single-file,    │
│                           │ contratto testo/byte, PWA         │
├──────────────────────────┼────────────────────────────────────┤
│ 3. Growth & Delivery      │ CI/CD, deploy Vercel, SEO, docs,  │
│    (DevOps + Marketing)   │ community engagement              │
└──────────────────────────┴────────────────────────────────────┘
```

---

## 🗺️ Roadmap a fasi (feasibility-first)

> La roadmap non dipende dal "team ideale": ogni fase indica **responsabile (cappello)**, **dipendenze** e **criterio di completamento (exit gate)**. Le settimane (W1, W2…) sono indicative per il team piccolo dedicato e **vanno ricalibrate dopo il primo incremento**.

### 🟥 Fase 0 — Prova di fattibilità + impalcatura (W1 · P0)
**Obiettivo:** dimostrare che i nodi rischiosi funzionano *prima* di costruirci sopra.
- [ ] **Contratto testo/byte** (`core/`): tipi, encoding dichiarato, errori strutturati, abort.
- [ ] **Worker inline via Blob** funzionante nella build **single-file**.
- [ ] **Esecuzione da `file://`**: verifica Worker + WebCrypto + WASM + CSP sui browser supportati.
- [ ] **PWA installabile** (setup service worker con `@vite-pwa/plugin`) e **offline** base.
- [ ] Scaffolding Vite + React 19 + TS strict + Tailwind + Zustand + Zod.
- [ ] CI (lint, type-check, test, build single-file, axe) + **branch protection** su `main` + Vercel (prod + preview-per-PR).

**Responsabile:** Frontend & DX (con Product & AppSec per la CSP). **Dipendenze:** nessuna.
**Exit gate:** una PR apre un preview deploy; il single-file gira da `file://` con worker/WebCrypto/WASM/CSP ok; l'app è installabile come PWA e funziona offline su un'operazione campione (Base64) testata.

### 🟧 Fase 1 — Vertical slice (W2 · P0)
**Obiettivo:** **una** trasformazione completa end-to-end, come modello per tutte le altre.
- [ ] Base64/Base64URL sul contratto a byte, con test unitari.
- [ ] `OperationCard` + `DefensePanel` accanto al passaggio (anche su Base64: "cosa fa / dove è pertinente / cosa non dimostra / difesa").
- [ ] Accessibile (tastiera completa), testata (unit + 1 e2e), distribuibile (prod + single-file).

**Responsabile:** Frontend & DX + Product & AppSec (contenuto difesa). **Dipendenze:** Fase 0.
**Exit gate:** la slice è accessibile AA, testata e live; è il template replicabile per le altre operazioni.

### 🟨 Fase 2 — MVP ristretto (W3–W5 · P0/P1)
**Obiettivo:** i **tre flussi** utili e condivisibili, usabili anche da non esperti.
- [ ] Flusso 1 (capire una stringa): URL-encode singolo/doppio, HTML entities, Hex, **SHA-256**.
- [ ] Flusso 2 (comporre): motore ricetta, riordino **accessibile**, step intermedi, **undo/redo**, serializzazione URL **compressa + fallback**, export/import JSON **validato**.
- [ ] Flusso 3 (contesto XSS): esempi per contesto con prerequisiti e **difesa contestuale**.
- [ ] **Wizard "non so cosa mi serve"**, onboarding, modalità guidata/esperto, i18n IT/EN, tema, errori gentili.
- [ ] **Condivisione sicura per default** (input/segreti non serializzati senza consenso).
- [ ] Copertura `lib` ≥ 80% + **scenari threat model** + e2e principali + axe.

**Responsabile:** tutti e tre i cappelli. **Dipendenze:** Fase 1.
**Exit gate:** un utente non esperto, da un esempio, ottiene un risultato e capisce "cosa/perché/difesa"; a11y AA; scenari di sicurezza verdi; coverage `lib` ≥ 80%.

### 🟩 Fase 3 — Validazione con utenti (W6 · P1)
**Obiettivo:** correggere comprensione e attriti **prima** di espandere.
- [ ] Test di usabilità con i compiti osservabili dei [KPI](#-kpi-utilità-e-comprensione-non-solo-traffico).
- [ ] Fix di microcopy, flussi e wizard in base ai risultati.

**Responsabile:** Product & AppSec + Frontend & DX. **Dipendenze:** Fase 2.
**Exit gate:** i compiti chiave superati dalla maggioranza dei tester senza aiuto.

### 🟦 Fase 4 — Espansione verso v1.0 (W7–W12 · P1/P2)
**Obiettivo:** gli incrementi che rendono Hexsmith uno strumento quotidiano serio.
- [ ] **JWT Workbench** (primo incremento), con le distinzioni firma/validazione e token/chiave.
- [ ] Hashing esteso, compressione (con limite decompresso), Toolkit HTTP, Regex tester anti-ReDoS, diff.
- [ ] **Payload pack estesi** (SQLi/SSTI/LFI/cmd-injection/SSRF/open-redirect), inerti, con difesa e OWASP/CWE.
- [ ] **Remediation copy-paste multi-linguaggio**, diagramma **Parsing Mismatch**, **Defense Playground**.
- [ ] **Importer ricette CyberChef**, share card, "Magic"/auto-detect.

**Responsabile:** tutti. **Dipendenze:** Fase 3.
**Exit gate:** v1.0 taggata (SemVer), changelog, pagina sul sito, materiali di lancio; Lighthouse ≥ 90; nessun blocker di sicurezza.

### 🟪 Fase crescita (continua · P2/P3)
- [ ] Libreria ricette community (file statici versionati, con revisione e allowlist operazioni).
- [ ] **Defense Mode** (da stringa sospetta → classificazione CWE/OWASP → difesa), SEO programmatico, iterazioni da metriche.

**Totale a v1.0: ~9 settimane calendario (realistico 9–12 con buffer), ~65–80 gg/uomo — ipotesi da ricalibrare dopo la Fase 1.**

---

## ⚠️ Rischi e mitigazioni

| Rischio | Prob. | Impatto | Mitigazione |
| --- | --- | --- | --- |
| Percepito come "tool per attaccare" | Media | Alto | ogni attacco → difesa, `SECURITY.md`, payload inerti, disclaimer, Apache-2.0 |
| Takedown GitHub (policy payload/exploit) | Bassa | Alto | `SECURITY.md` + policy README, solo payload didattici non distruttivi |
| Single-file/worker non funziona da `file://` | Media | Alto | **prova di fattibilità in Fase 0**, worker inline via Blob |
| URL ricetta troppo lunghi / rotti | Media | Medio | compressione + fallback export/copia a ~1.800 caratteri |
| Ambiguità testo/byte | Media | Alto | contratto dati esplicito **prima** della UI |
| Segreti serializzati in URL per errore | Bassa | Alto | chiavi/segreti mai serializzati; input solo con consenso + anteprima |
| Self-XSS nella UI | Media | Alto | DOMPurify, `textContent`, CSP, no-eval, test di sicurezza |
| Sovrapposizione con CyberChef | Media | Medio | focus contesto→difesa + modalità non esperti + importer CyberChef |
| Dispersione (troppe feature) | Alta | Medio | MVP ristretto a 3 flussi, espansione per incrementi, SemVer |
| ReDoS nel regex tester | Bassa | Medio | timeout/limiti, worker isolato e terminato |

---

## 📎 Appendice: il team ideale per disciplina

Checklist completa per **non dimenticare nessuna dimensione del lavoro**. Se lavori da sola, sono "cappelli" che indossi a rotazione e che confluiscono nei [3 cappelli realistici](#-il-team-3-cappelli-realistici).

### 🧭 Prodotto & gestione
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **Product Owner / Manager** | visione, priorità, backlog, metriche, "definition of done" | discovery, user story, roadmap, analisi competitiva |
| **Tech Lead / Architect** | architettura, scelte tecniche, qualità, debito tecnico | TS avanzato, design client-side, pattern, performance |
| **Project Manager / Scrum Master** | pianificazione, sprint, rischi, coordinamento | Agile/Kanban, stima, gestione dipendenze |

### 💻 Ingegneria
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **Frontend Engineer** | UI React, stato, performance, single-file build | React 19, Zustand, Vite, Web Workers, bundle optimization |
| **Core/Logic Engineer** | operazioni pure, contratto testo/byte, motore ricetta | algoritmi, strutture dati, crittografia applicata, test-first |
| **Platform/Build Engineer** | tooling, build, PWA, inlining worker | Vite/ESBuild, Node, tree-shaking, service worker |
| **Automation Engineer** | generatori di payload pack, script di contenuto | scripting, parsing, data pipeline, qualità dei dati |

### 🎨 Design & UX
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **UX Designer / Researcher** | flussi, usabilità, test con utenti, wizard | user research, IA, usability testing |
| **UI Designer** | layout, gerarchia visiva, stati, componenti | visual design, tipografia, Figma, responsive |
| **Interaction / Motion Designer** | micro-interazioni, transizioni, feedback | animazione UI, `prefers-reduced-motion` |
| **Design System / Brand Designer** | token, componenti, identità, logo, banner SVG | design tokens, SVG, branding |
| **Accessibility Specialist (a11y)** | conformità WCAG, tastiera, screen reader | WCAG 2.1 AA, ARIA, audit axe |

### 🔐 Sicurezza, privacy & conformità
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **Offensive Security SME** | correttezza/liceità dei payload, mapping OWASP/CWE | web app security, bug bounty, OWASP Top 10, CWE |
| **AppSec Engineer** | sicurezza dell'app (CSP, DOMPurify, no-eval, anti-ReDoS, threat model) | secure coding, threat modeling, supply-chain (SBOM) |
| **Privacy Engineer / DPO** | elaborazione locale, disclaimer, conformità | privacy by design, GDPR, data minimization |
| **Legal / Licensing advisor** | licenza (Apache-2.0), note terze parti, termini | open-source licensing, compliance |

### ✅ Qualità & delivery
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **QA / Test Automation** | unit/e2e, regressioni, scenari threat model | Vitest, Playwright, test design |
| **DevOps / Release Engineer** | CI/CD, branch protection, deploy Vercel, SemVer | GitHub Actions, Vercel, release management |
| **SRE / Performance Engineer** | performance, Core Web Vitals, affidabilità | Lighthouse, profiling, caching/CDN |

### ✍️ Contenuti & localizzazione
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **Content Designer / UX Writer** | microcopy, errori gentili, testi guidati | UX writing, linguaggio semplice |
| **Technical Writer** | README, docs, note Attacco/Difesa, snippet remediation | documentazione tecnica, information design |
| **Localization / i18n Specialist** | cataloghi IT/EN, parità traduzioni | i18n, traduzione tecnica, QA linguistico |

### 📣 Crescita, community & dati
| Ruolo | Responsabilità | Competenze chiave |
| --- | --- | --- |
| **SEO Specialist** | SEO tecnico e di contenuto, pagine-intento | keyword research, on-page, Search Console |
| **Growth / Marketing** | lancio, campagne, posizionamento | content marketing, launch strategy |
| **Developer Relations / Community** | r/netsec, Discord, issue, contributi | engagement tecnico, community open-source |
| **Social / Visual content** | clip, GIF, share card, post | video/motion brevi, grafica social |
| **Data Analyst** | KPI, funnel, metriche privacy-friendly | analytics, dashboard, interpretazione dati |

---

<p align="center"><sub>Documento di impostazione — base di sviluppo. Nomi, priorità e tempi sono adattabili.</sub></p>

## Uniformazione Design System, UI/UX e Visual Identity (DS)

Standard canonico: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md); kit condiviso v2.0.0 (`src/ds/`,
`public/ds-theme-init.js`, `src/ds/MANIFEST.json`) copiato verbatim dal repository
canonico COMPTIA-SECURITY-SY0-701 con `npm run ds:sync -- <percorso>` e verificato con
`npm run ds:check`. Competenze: [COMPETENZE.md](COMPETENZE.md) (Design System Specialist,
Accessibility Specialist, Frontend Engineer, Localization Engineer, QA Lead).
Storico: una prima tranche DS-01 (allineamento della presentazione, scheda precedente)
era già su `main` il 2026-12-04; la sessione del 2026-12-04 la ha ri-adeguata per intero
al kit v2.0.0 (header unico con drawer hamburger sempre a destra, selettore IT|EN e
sole|luna identico, chiave `ds-theme` con migrazione del tema precedente, icone Lucide).

| ID | Stato | Priorità | Dipendenze | Criteri di chiusura | Evidenza reale |
| -- | ----- | -------- | ---------- | ------------------- | -------------- |
| DS-01 | FEATURE_DONE | P0 | — | Kit v2.0.0 adottato; Light e Dark completi; header/hamburger/selettore tema identici agli altri repository; nessuna modifica a contenuti, logica, sicurezza o dati; IT/EN invariati | `ds:check` (8 file integri); `ds:contrast` 110/110 coppie; typecheck, eslint, prettier verdi; unit 178/178; e2e 28/28 (Chromium, axe WCAG 2.2 AA incluso) |
| DS-02 | BLOCKED | P1 | push su `main` | Le URL pubbliche Vercel servono il nuovo header/tema e superano uno smoke test | Le URL `*.vercel.app` non sono raggiungibili da questo ambiente (proxy in uscita); sblocco: smoke da una rete con accesso o verifica dalla dashboard Vercel dopo il push |
| DS-03 | PARTIAL | P1 | DS-01 | Matrice responsive estesa (320/375/390/430/768/1024/1440/1920, landscape, zoom 200%, text scaling) senza overflow e con target ≥ 44 px | Coperti dagli e2e e dall'audit axe i viewport del repository (almeno 320 e 1280/1440 in Light e Dark); mancano 375/430, landscape, zoom e text scaling su tutte le viste |
| DS-04 | TODO | P2 | DS-03 | Regressione visiva con baseline Light/Dark × IT/EN | Non eseguita: nessuna baseline di screenshot nel repository |
| DS-05 | TODO | P2 | DS-03 | Cross-browser (Firefox/WebKit), Lighthouse su build di produzione, revisione madrelingua dei nuovi `aria-label`, prova con tecnologie assistive reali, stampa e `forced-colors` | Non eseguita: in questo ambiente solo Chromium; servono revisori umani |
| DS-06 | FEATURE_DONE | P0 | DS-03 | Tutti i controlli di azione sono `ds-btn` (varianti default/primary/ghost/danger/success/link, `--sm`, `--icon`, `--block`) con stessa geometria computata (44 px, raggio 8 px, 14 px/600 o 12 px/600 per `--sm`, bordo 1 px) in Light e Dark; stili di pulsante propri delle app rimossi; eccezioni documentate | Audit su 213 pulsanti × Light/Dark: `wf-button*`, `wf-icon-button`, `wf-chip--button` sostituiti da `ds-btn`; vitest 178/178; e2e 28/28 |
| DS-07 | FEATURE_DONE | P0       | DS-06          | Stessa impostazione grafica in ogni sezione di ogni app (card, titoli, campi, tabelle, codice, link, scala tipografica) adattata al contenuto, senza testo tagliato né elementi compromessi; header con controlli e logo alla stessa altezza | Audit computato a 393 px Light/Dark su tutte le viste delle app (stili di titoli, card, campi, label, tabelle, codice, badge, link; clipping/overflow/ellissi): card 12 px/1 px/20 px senza ombra in tutte; campi 44 px/16 px/bordo marcato; titoli peso 700 su scala 12–30 px; testo corrente ≥ 14 px; testo troncato ora a capo; header 36 px (logo incluso, seg 32 px interni). Test: typecheck, lint, vitest e prettier verdi; e2e 28/28 (vitest 178/178). Verificato a 393 px; 320 px solo per l'header (header.spec). Residuo: padding delle card annidate OSI (20/16/12/8 per livello, voluto) |
| DS-10 | FEATURE_DONE | P0       | DS-07          | Stato selezionato sempre pieno (nessun grigio su touch), pulsanti d'azione a parola singola, blocchi impilati mai attaccati in tutte le app | Kit aggiornato (selezionato = primario pieno, hover solo con puntatore: «Esperto» non diventa più grigio); etichette: Suggerisci, Guida, Aggiungi, Link, Esporta, Importa, Copia, Simula, Ripristina, Studio, Prova (testi guida aggiornati IT/EN); pannelli con ritmo verticale di 20 px (intro e Workbench non più attaccati). Test: audit hover e sezioni adiacenti a 393/768 px Light/Dark = 0 problemi; vitest 178/178; e2e 28/28. |
| DS-11 | Header: collasso misurato sull'ingombro reale, altezze uniformi, brand mai troncato | FEATURE_DONE | P0 | DS-10 | Nessuna voce di menu fuori formato a nessuna larghezza; header alto 57 px e pill da 28 px in tutte le app; titolo/sottotitolo del brand senza ellissi | Causa: soglie fisse (768/1024/1280) che non conoscevano numero e lunghezza delle voci; i tab andavano a capo e il titolo veniva troncato. Fix nel kit: misura dell'ingombro prima del paint (`data-fit`), tab su una riga a 36 px, brand che manda a capo il titolo. Test: audit a 40 larghezze (340–1900 px) × IT/EN × 5 app = 0 overflow, 0 troncamenti, altezze uniformi; `e2e/header.spec.ts` reso indipendente dal breakpoint. |

Pubblicazione: vedi il registro dei commit su `main`; l'esito del deploy Vercel non è verificato (DS-02).

## Identità di prodotto ed ecosistema — 2026-12-12
Allineamento d'identità dell'ecosistema (richiesta utente: «personalità per prodotto + wow scenico», con app allineate; le «interazioni» includono le animazioni). HEXSMITH condivide lo Studio Design System canonico (fonte: COMPTIA-SECURITY-SY0-701): i file `src/ds/*` restano invariati — `ds:check` kit v2.0.0 intatto, `ds:contrast` 110/110 PASS. L'identità di prodotto vive in `src/identity.css` (importato dopo `index.css` in `main.tsx`), solo sui token canonici.

Fatto: palette cyan condivisa (allineamento) + motivo «Data & Protocol Workbench»; glow interno sui callout, chip di stato/severità `.sev` sulle coppie semantiche canoniche, e il livello **animazioni di interazione** di famiglia: focus glow additivo, hover-lift su pulsanti/chip/tab, feedback di pressione (scale .97), pulse accent sul CTA primario, transizioni tab/seg. Tutto il motion dentro `@media (prefers-reduced-motion: no-preference)`; nessuna animazione di comparsa sui nodi React (evita flicker al re-render).

Verifiche reali: `ds:check` PASS, `ds:contrast` 110/110 PASS, `pnpm build` (tsc + vite) PASS, `vitest` 273/273 (baseline verde, invariata). Screenshot Chromium 1280/390 chiaro/scuro senza regressioni né errori pagina (focus glow e glow callout attivi). Solo `src/identity.css` + una riga di import; nessun cambio a DS, contenuti, logica o storage. Residuo: hook semantici a livello componente per animazioni di superficie più ricche (hero/pannelli) e framing console delle simulazioni con hook propri; Firefox/WebKit; lettore di schermo.


### Pratica a catalogo (riconciliazione sul main) — 2026-12-18
Riconciliazione dell'IA richiesta dall'utente sopra il main a 5 voci esistente, **mantenendo tutti i miglioramenti già presenti** (header condivisi, ricerca globale, referenze OWASP 2025, progression stages dei laboratori, e2e e baseline visive). La «Pratica» passa dallo *switch d'area* a un **catalogo a schede** (scelta dell'utente): nuova sezione hub `practice` (`#/practice`) che mostra i gruppi Strumenti · Laboratori · Simulazioni come schede (`PracticeHub.tsx` su `.ds-card--interactive`); ogni scheda apre la rotta storica invariata (`#/tools/…`, `#/labs/…`, `#/simulations/…`). Nel dettaglio, lo switch d'area è sostituito da un **breadcrumb + «← Torna alla Pratica»**. Menu canonico a 5 voci con stesse icone/ordine/etichette dell'ecosistema (Panoramica · Guida · Pratica · Glossario · Verifica → `LayoutGrid · BookOpen · FlaskConical · Library · ClipboardCheck`).

Nessuna rotta storica cambiata (deep link intatti). e2e aggiornati alla nav a 5 voci (functional, privacy, helper); baseline visive dei pannelli di dettaglio rigenerate per il breadcrumb.

Verifiche reali: `tsc + vite build` PASS, `vitest` **404/404**, `ds:check` kit intatto, `ds:contrast` 110/110, `eslint` pulito; **Playwright e2e 99/99 su Chromium** (incluse le viste visive con baseline aggiornate). Screenshot 1280/390 chiaro/scuro: nav a 5 voci, catalogo raggruppato (Strumenti 5 · Laboratori 14 · Simulazioni) e breadcrumb/ritorno, senza errori pagina. Residuo: replica su CRACKLAB e BITERADAR, Firefox/WebKit, lettore di schermo.

## Menu unificato ecosistema: Manuale e hub Laboratori — 2026-12-18

Secondo allineamento all'architettura informativa condivisa (richiesta utente, riferimento [OSI-CYBER-EXPLORER](https://github.com/chiaraberti13/osi-cyber-explorer) per l'organizzazione interna e le sotto-sezioni). Menu a cinque voci, stesso ordine e icone degli altri prodotti: **Panoramica · Manuale · Laboratori · Verifica · Glossario** (icone `LayoutGrid · BookOpen · FlaskConical · ClipboardCheck · Library`).

- Rinomina etichette: `Guida → Manuale` (voce di menu, `intro.cta` e i collegamenti verso la guida `lab.openGuide` · `assess.openGuide` · `glossary.openModule` · `overview.col.guide`); `Pratica → Laboratori` (hub); l'area labs `Laboratori → Esperimenti` per non collidere con la nuova voce di menu. Nessuna rotta storica cambiata: deep link, ricarica e Indietro/Avanti intatti.
- Hub **Laboratori** in stile OSI: tre sotto-sezioni con intestazione, descrizione e conteggio — **Strumenti (5) · Esperimenti (14) · Simulazioni (7)** — con una scheda per singola attività («Apri →») e breadcrumb «← Torna ai Laboratori» sulle aree aperte. Ordine da tastiera (frecce · Home · End) coerente col nuovo ordine (ultima scheda = Glossario).
- Verifiche reali (Chromium): `tsc + vite build` PASS, `vitest` **404/404**, `e2e` 63/63 non-visuali + **36/36 visive** (baseline invariate: clippano il contenuto del pannello, non le etichette d'intestazione), `ds:check` kit v2.0.0 intatto, `ds:contrast` 110/110. Screenshot hub IT/desktop con le tre sotto-sezioni e i conteggi.
- Residuo: stesso schema su BITERADAR; OSI solo icone + ordine; Firefox/WebKit, lettore di schermo, deploy Vercel.

## Banner e card allineati all'ecosistema — 2026-12-18
Su richiesta dell'utente (riferimento: dashboard BITERADAR): hero/banner con barra di colore laterale e card singole piatte, animazione conservata.
- `.wf-hero`: allineato al banner condiviso dell'ecosistema (stile BITERADAR) — wash accent + rail sinistro 4 px accent→primary con glow + griglia puntinata mascherata; la base `.wf-panel` fornisce bordo/raggio/padding (prima: bordo sinistro 3 px + puntinato).
- `.wf-feature` (card «Come funziona»): rimosso il `border-top: 2px` accent → card piatta con bordo neutro 1 px; animazione hover (lift + bordo accent) conservata.
Solo `src/index.css`; `ds/*` invariati. Verifiche: typecheck PASS, `vitest` 404/404, `ds:check` kit v2.0.0 intatto, `ds:contrast` 110/110, `build` PASS, baseline visiva rigenerata (36/36, overview). Chromium: hero rail 4 px + wash, card con bordo neutro 1 px (rail superiore rimosso). Residuo: Firefox/WebKit (CI advisory), lettore di schermo.

## Allineamento evolutivo a OSI-CYBER-EXPLORER — 2026-12-18 (HX-OSI)

Nuovo assessment a fronte della richiesta di coerenza di suite, gerarchia, navigabilità, leggibilità mobile e animazioni significative. Vedi [Audit UI/UX — revisione evolutiva comparativa](AUDIT_UI_UX.md#revisione-evolutiva-comparativa--2026-12-18--osi-cyber-explorer). Competenze: [COMPETENZE.md](COMPETENZE.md). Baseline **statica** di HEXSMITH `3e0cae5b8feb605772c05b5d00655782deabd50a`; riferimento OSI `b73fa72380ee30122b0d702ea6222066f2da524b`. Il manifest DS coincide con OSI; il kit COMPTIA rimane il canonico e non si modifica qui. Nuova tranche documentale, nessuna modifica funzionale, build/E2E/layout non rieseguiti. Restano valide come storico le evidenze del 18/12 sopra, non come nuove verifiche.

| ID | Stato | Priorità | Dipendenze / stima relativa | Criteri di chiusura | Test / evidenza attuale |
| --- | --- | --- | --- | --- | --- |
| HX-OSI-00 | FEATURE_DONE (analisi) | P0 | — / S | Audit statico comparativo e piano repo-specifico registrati, verificare commit remoto; no nuove claim di validazione | Audit conservativo e manifesto DS, codice App/PracticeHub/HttpFlowLab/Workbench/SimulationExplorer/StudyGuide/Assessment, riferimenti OSI; sola documentazione |
| HX-OSI-01 | PARTIAL | P0 | HX-OSI-00 / M | Mantenere menu 5 voci, hub a tre gruppi, deep link e alias; eliminare duplicazione visiva del ritorno dove opportuno, contestualizzare toolbar, gerarchizzare card e titolo, preservare stato consentito; correggere LEARNING_MODEL/commenti superati | App/PracticeHub: breadcrumb unico, ricerca catalogo e stato sessione, toolbar contestuale; E2E navigation/layout/catalog-byte; altri viewport e browser differiti |
| HX-OSI-02 | FEATURE_DONE | P0 | HX-OSI-01 / L | Slice Flusso HTTP: diagramma interattivo Browser/WAF/Server/Risposta con tap/step/avvia-pausa/reset derivati da motore, alternative statiche e mobile card log; navigazione tab ARIA coerente; prima/dopo policy invariato | FlowPlayback su evaluateFlow con nodi selezionabili e velocità, log responsive/tab keyboard, FlowComparison da diffFlow; E2E HTTP Chromium/Firefox/WebKit. Verifica globale → HX-OSI-06 |
| HX-OSI-03 | PARTIAL | P1 | HX-OSI-02 (riuso componenti), DS-01 / M | Workbench e RecipeBoard con pipeline leggibile input→trasformazione→esito, feedback visivo di stato (nessuna latenza al calcolo), undo/move/copy, output sempre completo e focus stabile; forme/tipografia DS e mobile | Workbench/Ricette: stati del motore e confronto posizionale byte; test motori/componente e build single-file; verifica visuale non chiusa |
| HX-OSI-04 | PARTIAL | P1 | HX-OSI-02 / L | Missioni con stato, evidenze, decisione e debrief nello stesso spazio; preservare terminale e strumenti locali; distinguere preset dimostrativo da verifica (niente verdetto anticipato), zero richieste esterne, fixture sole | SimulationExplorer: modalità Missione con debrief post-scelta e nessun giudizio per input modificato; E2E missione; restano scenari verticali complessi e qualità dei distrattori |
| HX-OSI-05 | PARTIAL | P1 | HX-OSI-01, compatibilità EV-04/EV-05 / M | Manuale con diagrammi locali/alternativa testuale, percorso e link bidirezionali alla pratica; intermedio e guida famiglia vulnerabilities solo sui gap dell'audit formativo; feedback ragionato su evidenze senza aumentare quantità indiscriminatamente | StudyGuide: diagrammi interattivi per 7/7 moduli attuali, test bilingui, AUDIT_FORMATIVO aggiornato; restano livello intermedio e guida vulnerabilities |
| HX-OSI-06 | PARTIAL | P1 | HX-OSI-02..05, DS-03/04/05 / M | Prima/dopo misurato su viewport 320/360/390/430/768/1024/1440/1920 (anche 3840 già previsto), IT/EN Light/Dark, reduced motion; no overflow/troncamento, target ordinari 44px, keyboard/focus e axe, no rete, PWA/single-file, perf e regressioni visive; revisione human/AT e CI differite e tracciate | Vitest, build/DS/lint/typecheck, 65/65 E2E Chromium (tranche 4), 26/26 E2E mirati Firefox/WebKit nativi (tranche 4), HTTP 3/3 cross-browser (tranche 5); restano baseline visuale, suite Firefox/WebKit completa, zoom/AT, performance; riutilizzare VIS-CI-01 e REL-01 |

Percorso critico: HX-OSI-01 → HX-OSI-02 (prototipo causale Flusso HTTP, non nuovo lab) → HX-OSI-03/04/05 raggruppati per componenti → HX-OSI-06. Le attività indipendenti di contenuto possono avanzare parallelamente. Criteri di design/motion e misurazioni dettagliate nell'audit. Nessun cambiamento a runtime in questa tranche; la produzione non è dichiarata validata. Dimensioni relative: S contenuta, M più superfici, L fetta verticale; nessun impegno temporale implicito.

### HX-OSI — tranche 1: percorso HTTP causale e stato strumenti

- **HX-OSI-01: PARTIAL.** Il breadcrumb ha un solo ritorno al catalogo, con contesto della sezione corrente e wrap mobile; rotte e menu a cinque voci invariati. Aggiornato LEARNING_MODEL al contratto effettivo. Restano miglioramenti di ricerca, catalogo/detail e toolbar.
- **HX-OSI-02: PARTIAL.** Implementato `FlowPlayback`: eventi reali del motore sintetico `evaluateFlow`, Avvia/Pausa, Passo, Ripristina, stato attivo annunciato, server non raggiunto in caso di blocco (non crea eventi fittizi), cambio configurazione/richiesta azzera il playback; risultati completi immediatamente consultabili anche senza riprodurre. Griglia quattro nodi desktop, sequenza verticale mobile, log etichettato responsive, inspector con tab keyboard/focus. Nessuna rete o modifica ai motori. Restano confronto dashboard affiancato e verifica estesa tema/viewport; non dichiarato chiuso il criterio completo.
- **HX-OSI-03: PARTIAL.** Workbench e ricette rendono visibili stato reale di calcolo/esito/errore/step non raggiunto, con transizione discreta del bordo quando consentita e testo localizzato. Nessun ritardo artificiale o modifica alle operazioni. Restano diff byte semantiche e pipeline completa.
- **HX-OSI-04/05/06:** ancora aperti. Prossimo: obiettivi e feedback nelle simulazioni, diagrammi del Manuale, verifica visiva completa.

Evidenze locali: installazione frozen lockfile riuscita con Corepack pnpm 10.28.0 (pnpm globale 11 incompatibile); typecheck, lint, `ds:check` (9 file kit invariati), `ds:contrast` 110/110, Vitest 407/407 su 72 file, build PWA e single-file PASS. E2E Chromium mirato HTTP 1/1 PASS, include sequenza bloccata al WAF, reduced motion a 390px senza overflow, zero richieste esterne. Build con warning chunk >500kB e minificazione CSS del selettore :visible; non bloccanti, da verificare nella fase performance. Baseline screenshot preesistente da rigenerare e ispezionare per le modifiche intenzionali; Firefox/WebKit e tecnologie assistive reali differiti.

### HX-OSI — tranche 2: missioni da evidenze e diagrammi del Manuale

- **HX-OSI-04: PARTIAL.** Nuova modalità Missione accanto alla Dimostrazione: titoli e filtri del verdetto non sono esposti prima della scelta; l'utente esegue esplicitamente l'operazione locale, osserva l'output, classifica e riceve debrief inline con osservazione/significato/limiti/azione. La valutazione del preset non si applica al dato modificato; reset riporta allo stato iniziale. Il terminale reale su fixture resta disponibile. Restano missioni verticali più articolate e verifica indipendente dei distrattori.
- **HX-OSI-05: PARTIAL.** Manuale con tre diagrammi didattici selezionabili (HTTP, rappresentazione dati, JWT); selezione testuale, spiegazione associata con stato annunciato, orientamento verticale mobile. Restano gli altri moduli, livello intermedio e guida famiglia vulnerabilities già registrati.
- **HX-OSI-01: PARTIAL.** Onboarding automatico limitato alla prima Panoramica: accesso a link diretti senza dialog bloccante; onboarding manuale preservato.
- **HX-OSI-06: PARTIAL.** Dopo tranche 1: Chromium navigation/a11y/layout/privacy 34/34. Dopo tranche 2: Vitest 410/410 (72 file), typecheck, lint, ds:check 9 file, ds:contrast 110/110, build PWA e single-file, Chromium 35/35 su navigation/a11y/layout/privacy + nuova missione a 390px (deep link, real output, decisione, debrief e diagramma; zero rete). Nessun cambiamento a motori/dipendenze/lockfile/kit. Restano screenshot baseline da ispezionare e rigenerare, cross-browser reali, zoom/AT, performance e revisione formativa indipendente. I test React emettono warning `act` in alcuni scenari preesistenti (test verdi). Build ancora con warning chunk/CSS registrati sopra.

### HX-OSI — tranche 3: catalogo e confronto dei byte

- **HX-OSI-01: PARTIAL.** Catalogo con descrizioni localizzate derivate dai metadati esistenti, ricerca su titoli/descrizioni, conteggio risultati e stato vuoto; query mantenuta al ritorno nella stessa sessione (non in storage). Modalità Guidata/Esperto resa contestuale allo strumento Trasformazioni; Aiuto e Suggerisci restano disponibili. Il catalogo mantiene i tre gruppi e gli stessi deep link.
- **HX-OSI-03: PARTIAL.** Workbench e RecipeBoard includono un confronto progressivo espandibile dei byte, basato su input UTF-8 e risultato effettivo (testo UTF-8 o byte grezzi). Mostra lunghezze esatte e le prime 16 posizioni, uguaglianza, variazione e byte mancante senza affidarsi al solo colore. Non è un diff semantico, non modifica il risultato integrale e non si applica ai report, errori o step incompleti. Nessun movimento decorativo né operazione aggiuntiva sui dati.
- **HX-OSI-06: PARTIAL.** Vitest 414/414 (74 file), typecheck/lint, ds:check 9 file invariati, ds:contrast 110/110, build PWA e single-file, suite funzionale Chromium 53/53 (inclusi privacy, axe, layout, navigazione e nuovo percorso mobile 390px catalogo → trasformazione → confronto byte → ritorno con query). Corretto il test tema per rispettare onboarding alla prima Panoramica. Restano baseline screenshot da rigenerare/ispezionare, browser Firefox/WebKit e tecnologie assistive reali, zoom, performance e revisione formativa indipendente. Warning preesistenti di React `act`, Rollup/minificazione CSS e dimensione chunk non bloccanti; nessuna modifica a kit, dipendenze, lockfile o motori.

### HX-OSI — tranche 4: confronto HTTP e diagrammi completi del Manuale corrente

- **HX-OSI-02: PARTIAL.** Il pannello Confronto rende affiancate le risposte HTTP della configurazione debole e di quella corrente per la medesima richiesta (stack verticale su mobile), stato server raggiunto/non raggiunto, aggiunte/rimozioni/modifiche degli header, osservazioni mutate e assenze esplicite; i dati provengono esclusivamente da `evaluateFlow` e `diffFlow`. Il conteggio resta coerente con l'inspector. Restano selezione diretta degli eventi e validazione estesa.
- **HX-OSI-05: PARTIAL.** Diagrammi del Manuale oggi presenti in 7/7 moduli (HTTP, JWT, Cookie, CSP, CORS, Encoding, Hashing). Tre passi selezionabili per modulo con spiegazione localizzata, stato annunciato e alternativa testuale, test 14/14 combinazioni di modulo/lingua. Restano livello intermedio e guida vulnerabilities secondo l'audit formativo.
- **HX-OSI-06: PARTIAL.** Vitest 430/430 (76 file), typecheck/lint, DS 9 file intatti e 110/110 contrasti, build PWA e single-file, E2E Chromium 65/65 (36 test screenshot opt-in saltati). Smoke su Firefox rev. 1555 e WebKit rev. 2370, harness Playwright esterno al repo perché le revisioni richieste dal lockfile HEXSMITH sono differenti: 4/4 combinazioni 390/1440, reduced motion, blocco HTTP 403 confrontato con HTTP 200, diagramma CORS interattivo, nessun overflow o eccezione pagina. Non equivalente a suite E2E nativa su altri browser. Restano baseline screenshot, verifica estesa IT/EN Dark/Light/viewport, suite cross-browser nativa, zoom/AT reali, performance. Nessun cambiamento a dati o motori, dipendenze/lockfile/kit DS.

### HX-OSI — tranche 5: selezione causale e velocità

- **HX-OSI-02: FEATURE_DONE.** Ogni nodo effettivamente raggiunto è selezionabile con touch, mouse e tastiera e sposta il cursore al proprio evento sintetico, sospendendo la riproduzione. Il server non raggiunto resta statico e non crea azioni fittizie. La velocità 0,5×/1×/2× riguarda esclusivamente la riproduzione didattica, non il motore; conservati avvio/pausa/passo/ripristino, stato annunciato e alternativa statica. Target 44px secondo kit DS, focus nativo, risultato immediato. Criteri funzionali della fetta HTTP verificati; consolidamento globale resta aperto in HX-OSI-06.
- **HX-OSI-06: PARTIAL.** Tranche 4: eseguito anche E2E nativo del repo con Firefox 1543 e WebKit 2359, 26/26 test mirati HTTP, missione, catalogo, navigazione e layout. Dopo nuovo controllo riproduzione della tranche 5: 431/431 Vitest (76 file), typecheck/lint, DS 9 file e 110/110 contrasti, build PWA e single-file, E2E HTTP 3/3 Chromium/Firefox/WebKit (comprende speed, tap, selezione via tastiera e confronto senza overflow/rete a 390px). In WebKit headless è stata saltata la validazione automatica delle librerie host tramite variabile Playwright; il browser reale ha eseguito i test. Restano suite completa sugli altri browser, regressione screenshot, zoom/AT reali, performance, revisione formativa e controlli globali.

### UI — standard di pagina del kit v2.1.0 — 2026-12-20
Su richiesta dell'utente, kit canonico v2.1.0 sincronizzato (COMPTIA `65145f6`) e difetti strutturali corretti: colonna allineata all'header, azioni globali nell'header, banner come intestazione unica della Panoramica, intestazioni di pagina canoniche, titolo «Manuale», ricerca con icona, riga azioni del Manuale ordinata, card del percorso piatte. Dettaglio in [AUDIT_UI_UX.md](AUDIT_UI_UX.md#standard-di-pagina-del-kit-v210--2026-12-20). typecheck, lint, ds:check, ds:contrast, vitest 431/431, e2e Chromium 65 passati, visual 36/36 rigenerati. Residuo: Firefox/WebKit, lettore di schermo, dispositivi reali.

Integrazione 2026-12-20 (audit finale fra le cinque app): la pagina non aveva alcun `h1` (titoli di pagina resi come `h2` con classe `ds-h1`). Ora Panoramica, Manuale, Laboratori e le pagine con `PageHeader` usano `h1`, come SOC, CRACKLAB, BITERADAR e OSI; aspetto invariato (baseline visiva 36/36 senza aggiornamenti). Verifiche: typecheck, lint, vitest 431/431, e2e Chromium 65 passati (36 visivi esclusi dal run normale), visivo 36/36.

### Dock di scorrimento su/giù uniforme (ecosistema) — 2026-12-20
Richiesta dell'utente: pulsanti «torna su» e «vai in fondo» ovunque, **uguali in tutte le app**. Riferimento: BiteRadar. Hexsmith scorre la finestra, quindi il dock usa lo scroll del documento.

`src/components/ScrollDock.tsx` (nuovo, **fuori** dal kit vendorizzato `src/ds/`, non toccato): dock fisso in basso a destra con due pulsanti tondi da 44 px (`ds-btn-primary`); ↑ dopo ~600 px, ↓ finché resta almeno uno schermo sotto; su pagina corta nessuno. Scroll fluido che rispetta `prefers-reduced-motion`; `ResizeObserver` per i cambi di altezza senza scroll. Etichette dal catalogo i18n dell'app (`translate(lang, 'scroll.top'|'scroll.bottom')`, chiavi aggiunte in IT ed EN in `src/i18n/index.ts`). CSS `.scroll-dock`/`.scroll-dock-btn` in `identity.css` (solo layout, token DS), `env(safe-area-inset-bottom)`, nascosto in stampa. Montato una volta in `App.tsx`.

Verifiche reali: `typecheck` pulito, `ds:check` kit v2.1.0 intatto (kit non toccato), `vitest` 431/431, `npm run build` PASS. Render Chromium (service worker bloccato): in cima solo ↓, a metà entrambi, in fondo solo ↑, etichette IT corrette, nessun errore di pagina. Residuo: Firefox/WebKit, lettore di schermo.

### Uplift pratica — reveal del verdetto nella Verifica — 2026-12-21
Direttiva trasversale (pratica, interattività, animazioni). In `AssessmentView` il feedback per opzione (`.wf-assess__why`) ha già il colore corretto/errato (bordo sinistro `--wf-ok`/`--wf-danger`) e il testo «Corretto/Errato», ma compariva con uno scambio silenzioso dopo la risposta. Aggiunto un reveal una-tantum `wf-assess-reveal` (200 ms, `opacity`+`translateY(4px)→0`) **dentro** `@media (prefers-reduced-motion: no-preference)`; la regola base non porta opacità, quindi sotto reduced-motion il feedback è mostrato subito nello stato finale. Solo `src/index.css` (nessun componente toccato), sui soli token DS; nessun cambio di logica, punteggi o storage.

Verifiche reali: `typecheck` pulito, `ds:check` kit v2.1.0 intatto, `vitest` 431/431, `npm run build` PASS. Residuo: render Chromium, Firefox/WebKit, lettore di schermo.

### Header: soglia uniforme dell'ecosistema a 1024px — 2026-12-21
Su richiesta dell'utente (menu inline uguale in tutte le app: inline da ≥1024px, hamburger sotto 1024). L'AppHeader del kit decide con una misura di ingombro, quindi ogni app collassava a larghezze diverse; HEXSMITH, con due pulsanti utility a testo ("Suggerisci"/"Aiuto"), sforava di ~90px a 1024. Correzione in `src/identity.css` (nessun file del kit): soglia dura `@media (max-width:1023.98px)` (nav nascosta, hamburger mostrato) e compattazione `@media (min-width:1024px) and (max-width:1279.98px)` con padding header/tab ridotti e label utility a sola icona, così la navigazione completa entra a 1024. Verifiche Chromium: 1023 hamburger, 1024/1152/1280 inline senza overflow; typecheck pulito, ds:check kit v2.1.0 intatto, test 431/431, build OK. Residuo: Firefox/WebKit, lettore di schermo.


### DS-ALIGN-2026-12-22 — Allineamento al layout comune

**READY_TO_CLOSE** · Priorità alta · dipendenze: Studio DS 2.1.1. Coerenza del flusso animato e tema Light iniziale; navigazione a cinque voci, manuale, utility e simulazioni esistenti conservati.

Criteri: nessun dataset o motore modificato, mantenere deep link e preferenze, kit integro e test. Typecheck PASS, 432/432 Vitest, build PASS. Verifica visuale completa e deployment live da confermare; nessuna migrazione distruttiva.


### DS-ALIGN-2026-12-22-FINAL — Consolidamento della Verifica

**READY_TO_CLOSE — priorità alta.** Verifica a esercizio singolo con filtro modulo, indice completo e risposte conservate. Rimossa intestazione duplicata del Glossario. Test mirati PASS (7).
- Build Vite e typecheck PASS. Nessuna modifica agli archivi didattici, identificativi o schema dei progressi.
- Criterio di chiusura: pubblicazione su main, deploy confermato e audit responsive visuale; quest’ultimo resta da verificare su tutte le larghezze.

### DS-ALIGN-2026-12-29 — Dashboard, Manuale consultabile, Pratica

**FEATURE_DONE per la tranche funzionale; priorità alta.** Dipendenze: kit DS v2.1.1 e rotte storiche (invariate). Ripresa dal main `cac2eed` senza riscrivere il lavoro precedente.

- Dashboard: quattro porte canoniche Manuale/Pratica/Verifica/Glossario, ricerca globale e collegamenti diretti agli strumenti, percorso formativo e flusso interattivo preservati. La scheda progressi deriva dai soli ID effettivi della Verifica persistiti nello store: tentativi, ultimo esito corretto e prossimo modulo da verificare. Nessuna percentuale inventata per i laboratori non tracciati.
- Manuale: separati catalogo e lettore mediante le rotte esistenti, ricerca normalizzata su titoli, sintesi, testo Base/Avanzato e termini del glossario; conteggio, reset e stato vuoto. Nel lettore indice contestuale sticky su desktop e in flusso su mobile, focus sulle sezioni, ritorno esplicito, precedente/successivo. Tutti i 7 moduli, i diagrammi, i livelli, il glossario contestuale, gli strumenti, le checklist e i collegamenti pratica/verifica conservati.
- Pratica: conteggi reali per le tre categorie (strumenti, laboratori, simulazioni); attività iniziale consigliata apre direttamente Trasformazioni; reset di ricerca/categoria/tappa e risultati esistenti. Ritorno al catalogo con categoria del workspace. Nessuna modifica ai motori, ai dataset, allo schema dello store o alle dipendenze.
- Stile: classi canoniche condivise `eco-dashboard-grid`, `eco-card eco-dashboard-card`, `eco-manual-grid`, `eco-manual-card`, `eco-stat` e `eco-controls`; sole regole locali di disposizione del lettore e focus/scroll. Nessuna modifica a kit, ecosystem-layout.css o studio.css in questa tranche.

Evidenze: installazione frozen lockfile riuscita; typecheck, lint mirato, ds:check (9 file kit), Vitest 435/435 su 77 file, test aggiuntivo mirato Dashboard 8/8 (progressi reali), build Vite PASS (warning preesistenti di chunk e CSS). Suite E2E persistente `e2e/ecosystem-journey.spec.ts`: 8/8 combinazioni Chromium PASS 390/1440, IT/EN, Light/Dark, percorso dashboard → manuale → pratica, focus del lettore, reset filtri, apertura strumento, ritorno categoria, controllo overflow e errori JS. Restano verifica CSS cross-repo centralizzata, screenshot sulle altre larghezze e Firefox/WebKit, accessibilità con tecnologie assistive reali, deploy live e consolidamento formativo.


### 2026-12-29 — contratto condiviso Dashboard (DONE, Chromium)
- Griglia canonica delle quattro destinazioni (Manuale, Pratica, Glossario, Verifica): 4/2/1 colonne; conservate le griglie a tre schede. Flusso a quattro passi su una riga, anche mobile. Aggiornata guardia SHA del CSS comune.
- Build e guardia Vitest superate. Fixture Playwright di griglia e flusso a 320/390/768/1024/1440; fixture shared hover normale e reduced-motion (11 test Chromium cumulativi superati). Eliminato translateY(-3px) dallo Studio hover: prova negativa 8/8 con vecchio foglio, positiva 8/8 con nuovo. SHA Studio sincronizzato. Dashboard reale verificata a cinque larghezze con stile canonico. Firefox/WebKit e deploy pubblico non certificati da questa tranche.

## DS-CANON-2026 — Allineamento al prototipo approvato
- [ ] **DS-CANON-01 — P0, PARTIAL:** riferimento HTML e mandato in docs; sincronizzare le primitive comuni con gli altri cinque repository, Inter, palette, gerarchia, icone, hover e reduced motion. Chiusura: hash canonico e computed-style equivalenti, test e build verificati, main remoto.
- [ ] **DS-CANON-02 — P0, TODO** (dipende da 01): migrare ogni superficie reale (Dashboard, Manuale, Pratica, Glossario, Verifica e sezioni specifiche) senza perdere contenuti, rotte, dati o motori; inventario e confronto funzionale prima/dopo.
- [ ] **DS-CANON-03 — P0, TODO** (dipende da 02): collaudo iterativo visivo e funzionale cross-repo/cross-browser, IT/EN e due temi, 320–1920 px, accessibilità, hover/focus/touch/reduced motion; test regressioni e build. Risolvere le discrepanze, aggiornare le evidenze e pubblicare su main. Criteri completi in [DESIGN_SYSTEM_CANONICO.md](DESIGN_SYSTEM_CANONICO.md).

**Evidenza tranche 30/12/2026 — DS-CANON-01 PARTIAL:** foglio condiviso SHA256 `e8b5ea83be2eebd0bd88a30d1e6038381c99518ec37010e3a3a1b63be9a3c319`; guard SHA256 del prototipo approvato nel test standard; schede radius 14, padding 22/17, titolo Inter e hover -4px/240ms (senza movimento con reduced motion), ombre e icone comuni. Test hash PASS; 12 test Playwright computed-style/hover PASS su Chromium; build PASS. Ordine destinazioni, 8 test unitari Overview e smoke Chromium 8 combinazioni PASS (dipendenze locali; lock diverso dal checkout precedente). Nessun contenuto o motore sostituito. Restano migrazione degli override locali e delle superfici specifiche, confronto integrale screenshot/computed-style, Firefox/WebKit e test complessivi: non dichiarare DONE.


**Tranche 30/12/2026 — DS-CANON-01 PARTIAL:** anteprima Pratica della Dashboard centralizzata in `ecosystem-layout.css` (SHA256 `b29e9c05968f42c9db19ddbc861652968cd4bce4e0c7624977d767cd66e63d8e`); eliminato il duplicato locale; ordine canonico Dashboard → Manuale → Pratica → Glossario → Verifica. 437 test unitari PASS; catalogo Pratica migrato alle schede canoniche; ds:check, test integrità, build, typecheck PASS. Confronto Chromium reale 8/8 per questa app, 48/48 cross-repo (390/1440, IT/EN, due temi; padding, dimensioni, colori, pesi, spazi, nessun overflow). Restano E2E completi, confronto integrale di tutte le superfici, Firefox/WebKit e verifica deploy. Nessuna rimozione di contenuti.


**Tranche 30/12/2026 — DS-CANON-01/02 PARTIAL:** aggiunto contratto condiviso del lettore (indice destro/sinistro/tre colonne, pannelli 22/17px senza movimento, link focus visibile, rail responsive) e alias titolo card. CSS SHA256 `619410c4b4dde0ef136684a819555a2fb7ab515a2e1d558d693e7aed0c690243`; ds:check e guard integrità PASS. Test ripetibile `node scripts/eco-reader-contract.cjs chromium firefox webkit` (fixture CSS, 24 controlli per browser; eseguito Chromium su SOC e HEX con esito PASS). Lettore con indice contestuale, pannelli statici, rimozione duplicazioni CSS. Typecheck e 4/4 test Chromium (320/768/1024/1440, IT/EN, entrambi i temi) PASS; ricerca e preferiti verificati. Nessun dataset o motore sostituito. Restano test completi, confronto cross-browser delle app reali, sezioni Pratica/Verifica, contenuti/simulazioni e verifica deploy.

### DS-CANON-02 — colonna, titoli e header allineati al prototipo (2026-12-30)
Misure di riferimento del prototipo approvato a 1440 px: colonna 80–1360 px, titoli h2 24 px / peso 680 / spaziatura -0,028em. Interventi in tutte e sei le app, per via condivisa: kit DS canonico v2.1.2 (`--ds-content-max: 1328px`, cioè 1280 px di contenuto più i margini di 24 px; sincronizzato da CompTIA con `ds-sync`, copiato in SOC con manifest aggiornato); `.eco-subhead` nel foglio condiviso e `.sectionhead/.panelhead h2` in `studio.css` alla stessa scala (`clamp(19px, 2vw, 24px)`); OSI: `main` alla larghezza del token invece di `max-w-7xl`; SOC: utilità dell'header nello stesso ordine delle altre app (Roadmap, Backup, Aiuto, lingua, tema) e titolo «Anteprima pratica» non più ingrandito dalla regola del banner. Esito misurato in Chromium a 1440: logo e schede da 80 px, prima scheda 80–387 come il prototipo, h2 di sezione 24 px / 680 in tutte e sei. Lint, test, build e baseline visive aggiornati. Residuo DS-CANON-02: icone nelle schede statistiche (prototipo `stat-top`), Firefox/WebKit.

### DS-CANON-02 — spazi e hover delle schede uniformi (2026-12-30)
Segnalazione della proprietaria con due screenshot (app studio e SOC). Misure in Chromium a 1440 px, con hover reale sulla prima scheda di «Scegli cosa fare»: lo spazio fra la griglia e il blocco successivo valeva BITERADAR 0, CRACKLAB 20, HEXSMITH 20, CompTIA 24, SOC 24, OSI 32 px; in SOC l'hover cambiava lo sfondo (`rgb(227,233,241)`) perché la shell aggiungeva `.ds-btn` alle schede; la freccia «Apri» valeva 14, 16 o 24 px. Correzioni: `studio.css` condiviso con 24 px dopo `.eco-dashboard-grid` e 16 px fra `.eco-stats` e la riga dell'attività consigliata; OSI sezioni a 24 px; HEXSMITH `.wf-overview` a 24 px; SOC schede escluse dalla normalizzazione in pulsanti; foglio condiviso con icone d'azione a 18 px (prototipo). Esito: 24 px e hover identico (sfondo bianco, -4 px, bordo e ombra accent, 240 ms) in tutte e sei, frecce a 18 px. Baseline visive rigenerate con server dedicato (`CI=1`) e controllate a vista; CRACKLAB e BITERADAR non fotografano più il dialogo di benvenuto. Le suite di test non si fidano più del tema di sistema, perché il kit parte in chiaro.

### Mandato aggiornato — il prototipo prevale sulla composizione delle pagine (2026-12-31)
Decisione della proprietaria: le sezioni che il prototipo approvato sostituisce sono superate e possono essere rimosse insieme ai test che le descrivono; i contenuti formativi, i motori e i dati reali restano raggiungibili nelle sezioni del prototipo che li ospitano. `docs/DESIGN_SYSTEM_CANONICO.md` aggiornato, identico nei sei repository.

### DS-CANON-02 — schede statistiche con icona, come nel prototipo (2026-12-31)
Le quattro statistiche principali di ogni Dashboard hanno ora la riga `stat-top` del prototipo: numero e icona lineare da 18 px in colore accento (opacità 0,85) sulla stessa riga, etichetta sotto. Classi condivise `.eco-stat-top` / `.eco-stat-icon` nel foglio comune; misure della scheda allineate al prototipo in `ecosystem-layout.css` e `studio.css` (padding 19/21 px, altezza minima 108 px, numero 32 px / 710, etichetta 12 px, raggio 14 px; sotto 768 px padding 14, altezza 94, numero 27, spazio 10). Misurato in Chromium nelle sei app a 1440 chiaro e 390 scuro: icona 18 px centrata sul numero, stesso margine destro e stessa altezza ovunque, nessun overflow. Lint, test unitari e build verdi; baseline visive rigenerate con `CI=1` e controllate a vista.

### Pulizia del codice non più usato (2026-12-31)
Rimosso `src/components/PageHeader.tsx`, che nessuna pagina importava più dopo l'adozione dell'intestazione condivisa. Nessun contenuto toccato. Lint, 437 test unitari e build verdi.

### Ripresa dopo la tranche ChatGPT «catalog, practice e assessment» (2026-12-31)
Integrati da `main` i tre commit di allineamento visivo (schede di catalogo, ritmo della Dashboard, Pratica e feedback della Verifica); foglio condiviso `ecosystem-layout.css` identico nei sei repository. Verificati qui: lint, test unitari e build verdi. Le baseline visive non erano state rigenerate: confrontate a vista con le schermate nuove (differenze volute, coerenti fra le app) e poi aggiornate con `CI=1`.

### Audit degli spazi su tutte le sezioni (2026-12-31)
Su segnalazione della proprietaria («gli elementi sono troppo attaccati»), audit degli spazi esteso a tutte le sezioni delle sei app. Strumento: misura in Chromium, rotta per rotta a 1280 e 390 px, della distanza fra blocchi vicini quando almeno uno ha bordo o sfondo (soglie: 12 px in verticale, 8 px in orizzontale) e dell'allineamento del testo accanto ai pulsanti; ogni segnalazione controllata a vista prima di correggere, scartando le convenzioni volute (selettore a segmenti, righe di un elenco incorniciato, barre di un istogramma, parti di una stessa finestra terminale, casella da 44 px con quadratino da 16 px). Correzioni comuni: nel foglio condiviso `ecosystem-layout.css` (identico nelle sei app, nuova impronta `8b6c3f2c…` aggiornata in tutti i controlli) la legenda della Verifica non partecipava alla griglia e restava attaccata alla prima opzione, e il blocco delle opzioni toccava testo e pulsanti; ora 12 px dalla legenda e 16 px sopra e sotto. Ritmo di pagina allineato al prototipo (`.wrap`): il contenuto parte 32 px sotto l'intestazione su desktop e 20 px su telefono, con 48/32 px prima del piè di pagina, in tutte le app.

In HEXSMITH: chip dei riferimenti agli standard nel Glossario che si toccavano (0 px), ora 8 px; pulsanti dei moduli della Dashboard a 8 px (erano 4); suggerimento «Scegli una risposta» e nota accanto ad «Azzera» centrati sul pulsante (un margine inferiore li alzava di 4 px). Verifiche: lint, 437 test unitari, build, baseline visive aggiornate dopo controllo a vista.

### Dashboard — progressi e percorso allineati all'ecosistema (2026-12-31)
Segnalazione della proprietaria: la sezione «Percorso di apprendimento» della Dashboard era organizzata in modo diverso dagli altri repository (griglia di chip moduli/laboratori per stadio). Confronto renderizzato a 1440 px con CRACKLAB e BITERADAR, che condividono `studio.css`: entrambe chiudono la Dashboard con «I tuoi progressi» (statistiche e riga dell'attività consigliata) e due colonne, «Attività consigliata» e «Il tuo percorso» (righe numerate 01–03 con «Apri»). HEXSMITH ora usa la stessa composizione e gli stessi componenti condivisi (`eco-progress-panel`, `split`, `panel`, `panelhead`, `mission-row`, `module-row`), dentro il contenitore `studio`:
- «I tuoi progressi»: le tre statistiche restano (corrette espresse come n/totale); la barra `<progress>` non stilizzata e il pulsante sono sostituiti dalla riga con il prossimo modulo da verificare e «Apri».
- «Attività consigliata»: un laboratorio per stadio, nell'ordine del percorso, con lo stadio come sottotitolo.
- «Il tuo percorso»: i quattro stadi numerati 01–04 con nome e descrizione (testo didattico conservato) e «Apri» sul primo modulo dello stadio.
Moduli e laboratori di ogni stadio restano raggiungibili dal Manuale e dalla Pratica (filtro per stadio). Ricerca e accesso rapido agli strumenti restano invariati sotto.

Verifiche: lint (solo l'avviso preesistente in `EcosystemGlossary.tsx`), 437 test (test della Dashboard aggiornati: statistiche, apertura dello stadio, un laboratorio per stadio), build, baseline visiva 36/36 con le 8 schermate della Dashboard rigenerate e controllate a vista; Chromium a 1440 chiaro e 390 scuro: 0 overflow, 0 errori. Limiti: solo Chromium.

Seguito (2026-12-31, richiesta della proprietaria): tolte dalle righe del «Tuo percorso» le descrizioni delle tappe. Ora ogni riga mostra numero, titolo e «Apri», come in CrackLab e BiteRadar. Le chiavi `progression.stage.*.desc` restano nel catalogo i18n. Verifiche: tsc, lint (0 errori), 437 test, build, 36/36 schermate di confronto (8 della Dashboard rigenerate e controllate a vista).

### Icone delle schede statistiche più grandi (ecosistema, 2026-12-31)
Su richiesta della proprietaria («le icone delle statistiche sono troppo piccole, riproporziona ma non farle troppo grandi»): nel foglio condiviso `ecosystem-layout.css`, identico nei sei repository, `.eco-stat-icon` passa da 18 a 24 px, e sotto 355 px da 15 a 20 px. Così l'icona sta in rapporto 3 a 4 con il numero da 32 px e resta più piccola di lui. Nuova impronta `f0effea4…` aggiornata in tutti i controlli. Verificato in Chromium nelle sei app a 1440 e 340 px: icone a 24 e 20 px centrate sul numero, nessuno scorrimento orizzontale; test unitari e build superati in tutte e sei. Baseline visive aggiornate dove cambiate (OSI: 6 schermate del glossario; SOC: 3 schermate a 390 px); invariate in CRACKLAB, BITERADAR e HEXSMITH.

### 2027-01-01 — Allineamento puntuale UI/UX (componenti comuni)

Contratto comune: tile 23 × 23 px, azioni 18 × 18 px, icone di suggerimento 16 × 16 px, stroke 1.75; tipografia chip non sovrascritta dal glossario; titoli secondari Verifica gerarchizzati; hover solo su puntatore fine, selezione ferma, rispetto di prefers-reduced-motion. Le metriche mantengono 24/20 px. Fixture CSS a 320/355/356/390/768/1024/1440/1920 px, due temi; assert DOM per icone e geometria (SOC nel proprio browser journey). Nessun cambiamento ai contenuti didattici o alle interfacce operative specifiche.

Intestazione Verifica ricondotta al componente canonico; regressione DOM responsiva nel journey.

Shared CSS SHA-256: `988ccbc03942b679f49a5f08bb50e5bdf5c0216ab4da6ca1c9e37b995690c25c`.

### Icone per argomento nelle schede del Manuale (ecosistema, 2027-01-01)
Su richiesta della proprietaria: le schede del Manuale mostravano tutte la stessa icona del libro. Ora ogni scheda ha un'icona lineare legata al suo argomento, nella stessa tessera da 23 px e con lo stesso tratto in tutte e sei le app:
- SOC, 6 tappe (log, terminale, attività, scudo, rete, lampadina);
- CompTIA, 5 domini, con la stessa icona usata dalle schede PBQ di abbinamento (mappa condivisa in `src/domainIcons.ts`), anche nei risultati della ricerca nel Manuale;
- OSI, 29 capitoli (`src/content/chapterIcons.ts`), anche nei risultati della ricerca;
- CrackLab, 7 moduli;
- BiteRadar, 32 guide;
- HEXSMITH, 7 moduli.

Un argomento senza voce nella mappa torna al libro. Verifiche: test e build verdi nelle sei app (i due test del glossario di CompTIA andati in timeout durante l'esecuzione in parallelo passano da soli); sonda in Chromium a 1280 chiaro e 390 scuro: 86 schede, un'icona diversa per scheda in ogni app, tessera 23×23, nessuno scorrimento orizzontale, 0 errori. Baseline visive del Manuale invariate e verdi (SOC, OSI, CrackLab). Nota: le baseline di glossario e dashboard di OSI falliscono anche senza questa modifica, per il commit `8ca0e70` dell'altra sessione; non le ho rigenerate.

### Icone per argomento nelle schede della Pratica (ecosistema, 2027-01-01)
Su richiesta della proprietaria: in tutte e sei le app le schede della Pratica mostravano la stessa icona per gruppo o per formato. Ora ogni scheda ha un’icona lineare legata al suo argomento, con lo stesso tratto e la stessa tessera da 23 px del Manuale; se un argomento non ha una voce nella mappa torna l’icona del gruppo. Misura in Chromium a 1280 px, icone distinte sul totale delle schede: SOC 36/36, CompTIA 33/33, OSI 39/39, CrackLab 23/23, BiteRadar 19 su 22, HEXSMITH 23 su 26. Le ripetizioni rimaste sono volute. In BiteRadar le tre schede «Da dove iniziare» riaprono scene già nel catalogo. In HEXSMITH un laboratorio e una simulazione sullo stesso argomento (HTTP, cookie, hashing) stanno in sezioni diverse e usano la stessa icona. Test e build verdi in tutte le app, nessuno scorrimento orizzontale.

### Pulsanti meno ingombranti e uniformi (ecosistema, 2027-01-01)
Su richiesta della proprietaria tutti i pulsanti erano troppo grandi (44 px di altezza). Il kit canonico passa alla versione 2.1.3: il token `--ds-control-min` vale 36 px con il mouse, la stessa altezza dei controlli dell’\intestazione, e 44 px sugli schermi touch (`pointer: coarse`), sopra il minimo di 24 px di WCAG 2.5.8. Il pulsante del kit ha ora padding 6/14 px, i campi e le tendine 6/12 px. Nel foglio condiviso `ecosystem-layout.css`, in `studio.css` e nei fogli delle singole app i 44 px e 40 px scritti a mano sono diventati il token, comprese le classi Tailwind `min-h-11`/`h-11`. Misura in Chromium a 1280 px sulle cinque sezioni, tutti i controlli visibili: SOC 78/78, OSI 46/46, CrackLab 51/51, BiteRadar 50/50, HEXSMITH 55/55 a 36 px, CompTIA 184 a 36 px. Fanno eccezione le lettere A–Z (34 px) e le righe di elenco dell’\indice di CompTIA, che vanno a capo. Con il touch emulato i pulsanti tornano a 44 px. Test unitari, e2e SOC (71 passi) e build verdi; baseline visive aggiornate in SOC, OSI, CrackLab, BiteRadar e HEXSMITH. I test e2e che verificano i target su telefono ora emulano il touch. Restano da sistemare alcuni test e2e di OSI (`app-shell`, `host-audit-lab`, `manual-*`) che fallivano già prima di questa modifica perché descrivono la vecchia composizione delle pagine.

### Intestazione: controlli di destra come la barra delle sezioni (ecosistema, 2027-01-01)
Su richiesta della proprietaria gli elementi di destra dell’'intestazione dovevano avere la stessa altezza di quelli di sinistra e tutti uguali fra loro. Misurati in Chromium, logo, barra delle sezioni e controlli di destra erano già alti 36 px in tutte e sei le app. La differenza era visiva: a destra bordi scuri e parti attive di IT|EN e tema a 32 px, a sinistra bordo chiaro e scheda attiva a 28 px. Scelta della proprietaria: tutto come la sinistra. Kit 2.1.4: pulsanti e gruppi dell’'intestazione con lo stesso bordo chiaro, fondo e raggio della barra delle sezioni, parti attive a 28 px, altezza esterna 36 px invariata. Test e build verdi; le baseline visive restano entro la tolleranza (aggiornate solo in SOC).
