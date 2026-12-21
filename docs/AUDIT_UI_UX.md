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

---

## Revisione evolutiva comparativa — 2026-12-18 · OSI-CYBER-EXPLORER

**Stato: assessment statico, non collaudo di release.** Revisione di `main` HEXSMITH `3e0cae5b8feb605772c05b5d00655782deabd50a`; riferimento OSI-CYBER-EXPLORER `b73fa72380ee30122b0d702ea6222066f2da524b` (sola lettura). Le precedenti misure e verifiche restano storiche; non sono state rieseguite in questa tranche documentale. Fonti: codice, manifest, documentazione e test versionati. Il coordinamento suite ha osservato anche la demo OSI desktop, tema chiaro/IT: Panoramica con percorso consigliato, accesso alla Pila OSI, breadcrumb, simulazione avviabile e arrestabile con livello attivo e console aggiornata. Non equivale a prova runtime di Hexsmith. Competenze attivate come prospettive: Product/Technical Lead, UX/Interaction/Motion/Visual Designer, Design System Architect, instructional design, Web AppSec, frontend, accessibility, privacy, QA e localizzazione IT/EN. Nessuna approvazione umana indipendente.

### Obiettivo specifico

Hexsmith deve essere un **banco di analisi e trasformazione di dati web**, non uno strumento SOC generalista né una copia della Pila OSI. Il tratto identitario è contesto → trasformazione → difesa; il visitatore deve poter scegliere se consultare la teoria, fare un'operazione locale effettiva, sperimentare con parametri sintetici o risolvere una missione guidata. L'animazione fa capire *quale passaggio è cambiato e perché*, non dà un'apparenza di sicurezza né aggiunge latenza a strumenti professionali. Nessun ampliamento a rete, shell, bersagli o dati reali nelle simulazioni.

### Paragone diretto con OSI

| Dimensione | Riferimento OSI (sorgente) | Hexsmith (sorgente) | Decisione |
| --- | --- | --- | --- |
| Kit | `src/ds/MANIFEST.json` Studio DS 2.0.0, canonico COMPTIA; palette cyan, superfici navy/light, Inter e JetBrains Mono | Manifest identico come testo e hash dichiarati dei nove file; `src/ds/*` già vendorizzato | Preservare il canonico e verificare `pnpm ds:check` in implementazione; non fare di OSI una seconda fonte di token né dichiarare verificata l'integrità dei file dal solo manifest |
| Identità | `src/identity.css`: hero rail accent→primary 4 px, griglia puntinata mascherata, callout glow, severità testuale, hover/press | `src/index.css` .wf-hero ha lo stesso schema; `src/identity.css` riprende callout/chip/micro-feedback | Mantenere logo e motivo Data & Protocol Workbench; armonizzare superfici/gerarchia con OSI, non cambiare brand o ridipingere tutto |
| Navigazione | Panoramica → percorsi/attività → dettaglio; header DS | `src/App.tsx` ha già Panoramica, Manuale, Laboratori, Verifica, Glossario; hub `PracticeHub.tsx`, breadcrumb e deep link storici | Non ripristinare sette voci, non aggiungere passaggi obbligatori. Continuare con accesso diretto e ritorno riconoscibile |
| Interazione causale | `PacketSimulator.tsx`, `OsiStack.tsx`: stato attivo, simulazione start/pause/reset e livelli visivi; shell `app-view-enter` 180/200 ms | `HttpFlowLab.tsx` calcola il risultato e diff da motore, ma il diagramma è una lista di nodi testuali con frecce CSS; non ha riproduzione passo/pause | Riutilizzare il modello di visualizzazione causale su eventi HTTP già calcolati, non importare la simulazione OSI né aggiungere timer al calcolo |
| Manuale | `ManualConceptDiagram.tsx`: SVG inline, caption alternativa completa; percorso correlato alle attività | `StudyGuide.tsx`: selettore moduli, due livelli, percorso, checklist, glossary; contenuto articolato soprattutto in blocchi testuali | Diagrammi didattici locali e sequenze leggere collegate al singolo concetto; aggiungere l'intermedio solo con contenuto originale non duplicato |
| Lettura mobile | `ResponsiveTable.tsx`: tabella desktop → card/termini-etichetta su schermo stretto | `src/index.css`: griglie I/O a una colonna sotto 760px, tab DevTools 44px, liste header a colonna; tabella log .wf-devtools__table con celle nowrap | Applicare card con etichette ai log semantici, lasciare byte/codice in scroll focalizzabile. Collaudo mobile richiesto, nessun overflow attuale affermato |

### Evidenze e opportunità (sorgente, non screenshot del prodotto)

| ID | Priorità | Evidenza / interpretazione | Intervento |
| --- | --- | --- | --- |
| HX-OSI-01 | P0 | Il menu a cinque voci è già introdotto in `App.tsx`; hub con tre gruppi e card `PracticeHub.tsx`. Il ritorno è duplicato tra pulsante e breadcrumb (stessa destinazione); toolbar globale Wizard/Help e Guidato/Esperto rimane su tutte le viste. Commenti su switch d'area e contratto a sette macrosezioni in LEARNING_MODEL non riflettono più la topologia del 18/12. | Conservare cinque voci e alias; distinguere catalogo (scegli attività), pagina (agisci), dettagli (ispeziona); consolidare ritorno su mobile mantenendo breadcrumb utile; contestualizzare toolbar senza togliere accessi rapidi; aggiornare contratto e commenti quando si implementa. |
| HX-OSI-02 | P0 | `HttpFlowLab.tsx`: `evaluateFlow`, `diffFlow`, pannelli header/log/confronto/taccuino, configurazioni e radio funzionanti da sorgente. .wf-flow flex-wrap con frecce posizionate a destra; la tablist DevTools non mostra nel componente handler di frecce, roving tabindex né relazione id/aria-controls. Log con nowrap. | Trasformare il flusso in diagramma navigabile con step derivati dall'esito, focus e relazione pannello/tab; percorso verticale numerato su mobile, card log con etichetta. Rischi UX/a11y da validare, non difetti render confermati. |
| HX-OSI-03 | P1 | `Workbench.tsx` usa `useOperation` e output live; `RecipeBoard.tsx` ha reducer, annulla/ripristina, sposta/elimina, output per step. Identità e feedback sono soprattutto hover/press; il tool non necessita animazione perpetua. | Mostrare pipeline Input → operazione → risultato in modo sincrono allo stato; evidenziare per una sola transizione differenze reali, conteggi e step ricalcolati. Navigazione ricetta con pulsanti, drag facoltativo molto dopo. No animazione dei caratteri o copia ritardata. |
| HX-OSI-04 | P1 | `SimulationExplorer.tsx` distingue draft/run, rende terminale e output effettivo, preset e filtri; il verdetto di un preset è mostrato dalla classe wf-verdict prima di esecuzione. `VirtualTerminal.tsx` completa le missioni su eventi effettivi del tool e conclude con debrief. | Separare modalità dimostrativa (verdetto visibile) da missione (osservazione → scelta → verifica, verdetto dopo). Dare contesto della missione, obiettivi e ripresa nello stesso spazio, senza rendere la console una cornice di quiz; preservare modalità esperta e terminale reale sui soli fixture. |
| HX-OSI-05 | P1 | `Overview.tsx` ha ricerca, hero, progressione e accessi diretti; `StudyGuide.tsx` ha percorso ma strumenti rappresentati anche come chip, contenuto prevalentemente testuale. `AssessmentView.tsx` dà feedback dopo risposta. `AUDIT_FORMATIVO.md` traccia intermedio e guida famiglia vulnerabilities incompleti. | Card di ingresso che spiegano ciò che si impara, diagrammi con alternativa testuale, link pertinenti dal Manuale allo strumento. Verifiche su artefatto sintetico con evidenza, incertezza e feedback per alternativa; evitare aggiunta indiscriminata di quiz o duplicazione di tool. |
| HX-OSI-06 | P1 | Stili `wf-*`, otto file DS più init, tema/lingue condivisi, CSS reduced motion; `package.json` non include libreria Motion (diversamente da OSI). `App.tsx` dà import statici a molte attività e conserva montati gli strumenti per lo stato. | Preferire motion CSS leggero per shell e interazioni e uno state machine per playback, animare solo su cambio semantico; se il profiling segnala peso, chunk per attività senza perdere stato e mantenendo PWA/single-file. Non imporre una libreria solo per uniformità estetica. |

### Specifica di interazione e layout da realizzare

- **Panoramica:** hero canonico rail 4px + CTA principale per proseguire o iniziare il percorso; ricerca e accessi diretti visibili senza aprire wizard. Una sola azione primaria per contesto, link e azioni secondarie quiet. Progressione in quattro stadi esistente: dati → protocolli → controlli → vulnerabilità/artefatti; il completamento non è simulato né mostrato come badge decorativa.
- **Hub Laboratori:** gruppi stabili Strumenti (5) / Esperimenti (14) / Simulazioni (7) derivati dai cataloghi (non duplicare conteggi hardcoded); card con titolo breve, obiettivo in una riga e tipo, e dettaglio direttamente raggiungibile. Filtri di tipo/difficoltà solo se aiutano a trovare attività, stato selezionato testuale. Su mobile una colonna alle larghezze in cui leggibilità o tocco soffrono. Il ritorno non cancella configurazioni locali rilevanti e Back/Forward resta naturale; nessun input sensibile nello stato persistito.
- **Fetta verticale prioritaria — Flusso HTTP:** desktop, controlli a sinistra e percorso Browser → WAF simulato → Server → Risposta a destra, dettaglio/evidenze sotto. Mobile: obiettivo/parametri, riepilogo di stato, sequenza verticale e pannello selezionato. Due modalità: aggiornamento immediato per strumento, riproduzione didattica esplicita per scenario. Avvia/Pausa, Passo, Ripristina e velocità opzionale; ciascun evento viene dall'esito di `evaluateFlow`, il blocco mostra passaggi successivi come non eseguiti. Se cambia configurazione durante playback, invalidare la riproduzione precedente e aggiornare coerentemente il confronto. Non inventare grafici di tempi reali, traffic capture o HTTP status extra. Ispezione immediata del risultato completo anche senza animazione.
- **Workbench / Ricette:** desktop affiancare input e output, compressione visiva senza perdere l'etichetta dei controlli, mobile leggere dall'input all'output; output integrale accessibile, font mono appropriato. Animare il solo stato di step attivo, contornare token/byte cambiati quando meaningful, mostrare tipi ed errori, mai presentare un encoding come crittografia. La copia non diventa l'unico accesso al dato; pulsanti con stato di successo annunciato, focus e undo accessibili. Ricette esportabili senza input/chiavi come contratto già esistente.
- **Missioni e artefatti:** mostrare evidenze selezionabili (hash, firma, metadato, header, log) collegandole al motivo e al debrief. Per `ArtifactExplorer` separare osservazione/calcolo da classificazione/ipotesi, dare visualizzazione hex con alternativa testuale e mostrare chiaramente redazione. Per controlli accesso usare il laboratorio esistente `AccessLab.tsx`: previsione, configurazione, decisione calcolata e confronto; non aggiungere bersagli o funzioni di sfruttamento. Le simulazioni hanno etichetta inequivocabile «Simulazione», dati sintetici, output derivato dai motori, stato prima/dopo, reset e limiti. Nessun passo su un sistema reale.
- **Manuale / Verifica / Glossario:** diagrammi locali (es. rappresentazione dato→byte→testo; request→response; differenza fra autenticazione/autorizzazione) con caption equivalente, testo leggibile e link ai moduli. Integrare livello intermedio e casi per le lacune già censite in AUDIT_FORMATIVO, senza gonfiare il catalogo. La Verifica non rivela il verdetto prima della scelta; valutare motivazione, evidenze mancanti, limiti e mitigazione. Glossario raggiungibile dal termine pertinente, ritorno al contesto e riferimenti esistenti preservati.

### Regole visive e di accessibilità condivise

- Studio DS invariato: palette semantica cyan/navy e tema chiaro, Inter/JetBrains Mono, raggio card 12/control 8, scala 4px, padding a livelli 20/16/12/8, header canonico 56px, 44px controlli ordinari e compattezza del kit per header da verificare separatamente. Niente testo decorativo, header o bordo accent su ogni card. Titolo > obiettivo > azione primaria > evidenze > dettagli. Testo corrente ≥14px, input 16px, titoli leggibili, mono riservato ai dati. Stato sempre accompagnato da testo/icona; rosso non significa genericamente errore utente.
- Motion di stato, non scenografia infinita: microfeedback 100–160 ms, transizioni shell 140–200ms sul cambio vista (non sui re-render), passo animato esplicito, niente autoplay obbligatorio. `prefers-reduced-motion` elimina traslazioni/flash senza eliminare informazione o comandi; stato annunciato con aria-live solo al cambio significativo. Niente hover necessario all'uso; niente aggiornamento che sposti focus o scroll. 
- Software accessibile full-keyboard: ordine visibile, skip link, focus ring, ritorno da drawer e dialog, tablist con controllo/associazione corretta, un h1 per vista, label esplicite; tabelle semantiche su desktop e card etichettate su mobile, codice scrollabile indipendente e focalizzabile. Contrasti 4.5:1 testo, 3:1 controlli/indicatori, gate axe WCAG AA, test umano differito.
- Prestazioni: riusare i motori e cataloghi, CSS/SVG locali, nessun asset remoto, coalescenza degli annunci per output frequenti, nessun ritardo artificiale sui tool. Verificare che PWA e single-file continuino a funzionare e che non siano aggiunte richieste esterne. Dati di simulazione sintetici, niente storage di segreti o input, non trasformare il diagramma in scanner.

### Piano di verifica della futura tranche

| Test | Criterio di accettazione (non ancora eseguito) |
| --- | --- |
| A1 Navigazione reale | Panoramica → dettaglio → Manuale correlato → Verifica → ritorno; deep link, alias, ricarica e Back/Forward; ritorno al task senza perdere lo stato consentito. |
| A2 Layout + leggibilità | Viewport 320/360/390/430/768/1024/1440/1920; 320 e 390 essenziali, desktop/mobile IT/EN × Dark/Light, landscape e zoom 200%; nessun overflow documento, azione primaria visibile, testo/label non tagliati e target ordinari ≥44 px. Il gate precedente 3840 resta da coprire. |
| A3 Motion | Riproduzione coerente di almeno un caso permesso e uno bloccato; pause/step/reset, speed se introdotta, cambio configurazione durante playback e ripetizione deterministica; reduce motion e keyboard stessi risultati; screenshot stati stabile/attivo/bloccato, nessun movimento decorativo permanente. |
| A4 Strumenti reali locali | Confrontare input/risultato/step con le fixture dei motori e output già approvati; nessuna regressione su undo, copy, export, errori, accesso ai dettagli e navigazione senza input nel fragment. |
| A5 Formazione | Missione con evidenze e feedback post-scelta, nessun indizio anticipatore in modalità verifica; guida↔esperimento↔glossario↔verifica, parità IT/EN e revisione semantica. |
| A6 Privacy, performance, a11y | `pnpm ds:check`, `pnpm ds:contrast`, `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm build:singlefile`; E2E Chromium/Firefox/WebKit con axe, layout, navigazione, no richieste esterne e baseline `pnpm test:visual` stabile; profiling sul runner/telefono e verifica con AT reale differita. |

**Misure da raccogliere prima/dopo** (non sono risultati attuali): completamento percorso e numero azioni/ritorni nei tre casi core, numero di overflow/controlli fuori viewport/etichette troncate per matrice, tempi del motore e interazione p95 su stesso device, dimensione bundle rispetto alla baseline, test di comprensione (distinguere fatto da ipotesi e limite del risultato). Obiettivo: zero regressioni funzionali, zero richiesta di rete inattesa, zero perdita del contenuto e miglioramento verificabile del percorso. Valori numerici di baseline da acquisire con harness, non stimare da CSS.

**Punto di ripresa:** [ROADMAP.md](ROADMAP.md), tranche HX-OSI; correlare le attività a DS-03/04/05, EV-04-NET, EV-05 e QA-FORM, non sostituire i precedenti criteri né marcare completate le verifiche runtime.

### Tranche implementativa 1 — HX-OSI

Interventi: breadcrumb a unico ritorno; playback HTTP basato sui log deterministici del motore con passo/avvio/pausa/ripristino, stato testuale, risposta immediata anche senza animazione; server saltato se WAF blocca; inspector keyboard e log responsive; Workbench/Ricette con stato reale di calcolo e risultato testuale. Sorgente: `src/components/FlowPlayback.tsx`, `HttpFlowLab.tsx`, `Workbench.tsx`, `RecipeBoard.tsx`, `App.tsx`, `src/index.css`, cataloghi bilingui. Il kit DS e i motori restano invariati. Evidenze: Vitest 407/407, build normale/single-file, typecheck/lint, DS 9 file e 110/110 coppie, E2E Chromium HTTP 1/1 (390px, reduced-motion, zero rete). Restano le verifiche di regressione visiva estese, le altre tranche e la valutazione indipendente; non dichiarato collaudo di release.

### Tranche implementativa 2 — HX-OSI

La modalità Missione conserva le funzioni dimostrative ma non rivela il verdetto di un preset prima della classificazione. L'operazione locale viene avviata esplicitamente, l'evidenza precede la decisione e il debrief è inline; input modificati non ricevono la valutazione predefinita. Il Manuale include tre diagrammi locali selezionabili su HTTP, encoding e JWT, con dettaglio testuale e sequenza verticale su mobile. Prima apertura da deep link non bloccata dall'onboarding. Vitest 410/410, build PWA/single-file, typecheck/lint/DS e 35/35 E2E Chromium (inclusi privacy, navigazione, layout e axe); verifiche residue in ROADMAP HX-OSI.

### Tranche implementativa 3 — HX-OSI

Il catalogo dei Laboratori ora consente ricerca sui titoli e sulle descrizioni già localizzate, presenta il conteggio e lo stato vuoto, conserva la query nella sessione al ritorno dallo strumento e mantiene il deep link. La toolbar espone Guidata/Esperto solo dove la scelta incide sul flusso. Workbench e RecipeBoard mostrano un confronto espandibile delle prime 16 posizioni byte prima/dopo, lunghezze complete, indicatori testuali di variazione e byte mancanti: confronto posizionale (non diff semantico) del risultato reale, non applicato ai report o a calcolo incompleto; l'output integrale resta disponibile. Vitest 414/414, E2E Chromium 53/53, build PWA/single-file, typecheck/lint e DS (9 file, 110/110 coppie) verificati. Non costituisce audit visuale finale: i criteri residui sono in ROADMAP HX-OSI.

### Tranche implementativa 4 — HX-OSI

Confronto HTTP su medesima richiesta sintetica: due risposte e stato server affiancati, stack mobile, variazioni di header e osservazioni derivate dal motore, assenze esplicitate. Manuale: diagrammi selezionabili in tutti i sette moduli attuali, inclusi Cookie, CSP, CORS e Hashing, testo IT/EN e stato annunciato. Vitest 430/430, Chromium 65/65 E2E funzionali (36 screenshot opt-in non eseguiti), build PWA/single-file, typecheck/lint, DS 9 file/110 coppie. Smoke Firefox/WebKit 4/4 (390 e 1440 pixel, browser revisioni esterne al lockfile, HTTP/CORS, assenza overflow ed eccezioni); non sostituisce la suite nativa. Residui dettagliati nella ROADMAP.

### Tranche implementativa 5 — HX-OSI

La sequenza HTTP comprende selezione diretta dei nodi raggiunti (tap e tastiera), controllo velocità didattica 0,5×/1×/2×, pausa al cambio evento, server saltato statico. I risultati restano esclusivamente prodotti dal motore sintetico; nessuna rete. 431/431 Vitest, E2E HTTP 3/3 Chromium/Firefox/WebKit, build PWA/single-file, typecheck/lint e DS. Sul commit precedente della tranche 4 sono stati eseguiti anche 26/26 test nativi mirati Firefox/WebKit su layout, navigazione, HTTP, missione e catalogo. HX-OSI-02 funzionalmente completo; HX-OSI-06 resta aperto per consolidamento.

## Standard di pagina del kit v2.1.0 — 2026-12-20

Richiesta dell'utente: qualità visiva di fascia alta nelle cinque app dell'ecosistema. Prospettive applicate dallo stesso assistente (Visual/UI Designer, Design System Specialist, Accessibility, QA); nessuna revisione umana.

| Rilievo (schermate Chromium 1440 chiaro/scuro e 390 scuro) | Intervento |
|---|---|
| Capsula di navigazione allungata a tutta riga | Kit canonico v2.1.0 (`width: fit-content`), sincronizzato con `ds:sync` |
| Contenuto a 1032 px, non allineato all'header (1232 px) | `.wf-app` a `--ds-content-max`, `border-box`, padding 16/24 px come `.ds-header-inner` |
| «Suggerisci» e «Aiuto» orfani sopra ogni pagina | Spostati nelle azioni dell'header (`actions`, etichetta nascosta su schermi stretti, nome accessibile invariato); la barra resta solo per Guidata/Esperta in Trasforma |
| Panoramica con due titoli (intestazione «Panoramica» + banner) e saluto al femminile | Il banner `.ds-hero` è l'intestazione (un solo titolo, prefisso «Panoramica:» per i lettori di schermo); «Ti diamo il benvenuto in Hexsmith» |
| Numeri «01–04» nelle schede «Come funziona» | Rimossi (l'ordine delle schede numera già) |
| Intestazioni di pagina dentro card (Laboratori) o con spaziatura incoerente | `PageHeader`, Manuale e Laboratori su `.ds-page-head` (titolo 30/40 px, lead 18 px) |
| Titolo «Guida allo studio» diverso dalla navigazione «Manuale» | `study.pageTitle` = «Manuale» / «Manual» |
| Riga azioni del Manuale sparsa (space-between, misure miste) | Livello a sinistra, azioni del modulo raggruppate a destra, una sola altezza di controllo |
| Ricerche senza icona né segnaposto; selettori in monospazio | Icona dentro il campo, segnaposto IT/EN (`glossary.placeholder`), selettori nel carattere di testo |
| Collegamenti «Manuale» del glossario come pulsanti incorniciati fuori linea | Stile collegamento (`ds-btn-link`), bersaglio 44 px conservato |
| Schede del percorso con barra laterale | Card piatte (bordo neutro, raggio card) |

Verifiche: `typecheck`, `lint`, `ds:check` (v2.1.0), `ds:contrast` 110/110, vitest 431/431, Playwright Chromium 65 passati (visual saltati senza `VISUAL=1`), snapshot visivi rigenerati e riverificati 36/36. Limiti: solo Chromium locale, nessun lettore di schermo né dispositivo reale. L'avviso CSS di minificazione (`:visible:is()`) è preesistente: Tailwind legge un selettore dei test e2e.


## Tranche UX-NAV — 2026-12-21

Verifica della demo precedente e del codice: catalogo con tutte le attività nella stessa vista, sottomenu dei laboratori esteso prima dell'attività, ritorno al catalogo poco contextualizzato. Correzioni: accessi diretti Dashboard, categorie filtrabili e cercabili, dettaglio con titolo e ritorni, selettore lab per stadio, guida a espansione. Il test mobile ha inoltre rilevato che l'override di `identity.css` impediva la misura reale dell'header e richiudeva il drawer; eliminato l'override conflittuale, mantenendo il comportamento adattivo del kit. Nessuna variazione al DS canonico. **Validazione parziale:** 70 E2E Chromium superati (36 confronti pixel opt-in non eseguiti), layout a 320/390/768/1280, axe WCAG 2 A/AA senza violazioni serious/critical, privacy senza richieste esterne. Screenshot a 390 e 1280 px ispezionati, con rifinitura del padding delle statistiche e affiancamento obiettivi/terminale desktop; Firefox/WebKit, dispositivi e AT reali e baseline pixel su runner restano da verificare. Nessuna revisione umana indipendente.
