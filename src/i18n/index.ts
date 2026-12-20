/**
 * i18n IT/EN. Catalogo a chiavi piatte e puntate (es. `op.base64-encode.label`).
 * `translate` risolve la chiave e interpola i parametri `{nome}` — usato anche per
 * rendere gli errori strutturati ({ code, params }) in testo leggibile.
 */
import { studyIt, studyEn } from './study.ts';
import { learningIt, learningEn } from './learning.ts';

export type Lang = 'it' | 'en';

export type TranslateParams = Record<string, string | number>;

type Catalog = Record<string, string>;

const it: Catalog = {
  'sim.hashing.label': 'Integrità dei dati',
  'sim.hashing.intro': 'Confronta digest di documenti sintetici.',
  'sim.hashing.baseline.title': 'Riferimento attendibile',
  'sim.hashing.baseline.observe': 'SHA-256 produce un digest.',
  'sim.hashing.baseline.meaning':
    'Puoi confrontarlo con un riferimento autenticato.',
  'sim.hashing.baseline.cannot': 'Il digest da solo non prova origine.',
  'sim.hashing.baseline.action': 'Controlla la provenienza del riferimento.',
  'sim.hashing.legacy.title': 'Controllo legacy',
  'sim.hashing.legacy.observe': 'MD5 produce un digest più corto.',
  'sim.hashing.legacy.meaning':
    'MD5 non offre adeguata resistenza alle collisioni.',
  'sim.hashing.legacy.cannot': 'Non hai osservato una collisione.',
  'sim.hashing.legacy.action': 'Migra a un algoritmo appropriato.',
  'sim.hashing.untrusted.title': 'Riferimento non verificato',
  'sim.hashing.untrusted.observe': 'SHA-256 calcola il digest del documento.',
  'sim.hashing.untrusted.meaning':
    'Senza riferimento attendibile non puoi stabilire integrità.',
  'sim.hashing.untrusted.cannot':
    'Non puoi concludere che il documento sia alterato.',
  'sim.hashing.untrusted.action': 'Richiedi un manifest autenticato.',
  'sim.http.label': 'Richiesta HTTP',
  'sim.http.intro': 'Confronta tre richieste sintetiche.',
  'sim.http.normal.title': 'Host singolo',
  'sim.http.normal.observe': 'Un solo Host nel report.',
  'sim.http.normal.meaning': 'La destinazione dichiarata è univoca.',
  'sim.http.normal.cannot': 'Non dimostra autenticazione.',
  'sim.http.normal.action': 'Verifica la configurazione attesa.',
  'sim.http.duplicate.title': 'Host duplicato',
  'sim.http.duplicate.observe': 'Il report evidenzia Host duplicato.',
  'sim.http.duplicate.meaning': 'La richiesta HTTP/1.1 non è valida.',
  'sim.http.duplicate.cannot': 'Non dimostra un attacco riuscito.',
  'sim.http.duplicate.action': 'Rifiuta la richiesta ambigua.',
  'sim.http.missing.title': 'Host assente',
  'sim.http.missing.observe': 'Il report segnala Host mancante.',
  'sim.http.missing.meaning': 'La richiesta è incompleta per HTTP/1.1.',
  'sim.http.missing.cannot': 'Non conosci la causa della mancanza.',
  'sim.http.missing.action': 'Verifica la cattura originale.',
  'hmac.enterKey':
    'Inserisci una chiave per calcolare il codice di autenticazione.',
  // --- chrome ---
  'intro.lead':
    'Decodifica, trasforma e capisci le stringhe e i token del web — tutto nel tuo browser. Ogni tecnica è spiegata e accompagnata dalla sua difesa.',
  'intro.local.title': 'Tutto in locale',
  'intro.local.desc':
    'Input, token e chiavi restano nel browser: nulla viene inviato a un server.',
  'intro.defense.title': 'Attacco ⇄ Difesa',
  'intro.defense.desc':
    'Ogni trasformazione mostra a cosa serve, cosa non prova e come ci si difende.',
  'intro.beginner.title': 'Anche per chi inizia',
  'intro.beginner.desc':
    'Modalità guidata, esempi pronti e il wizard “Suggerisci”.',
  'intro.cta': 'Manuale',
  'app.inputLabel': 'Input',
  'app.inputPlaceholder': 'Incolla o scrivi qui il testo da trasformare…',
  'app.outputLabel': 'Output',
  'app.operationLabel': 'Operazione',
  'app.copy': 'Copia',
  'app.copied': 'Copiato',
  'app.clear': 'Pulisci',
  'app.emptyInput': 'Inserisci un input per vedere il risultato.',
  'byte.compare.title': 'Confronto dei byte',
  'byte.compare.count': '{before} → {after} byte',
  'byte.compare.hint':
    'Anteprima dei primi 16 byte in esadecimale: confronto per posizione, non delle modifiche semantiche. Il risultato completo resta sopra.',
  'byte.compare.changed': '≠ byte diversi',
  'byte.compare.missing': '— byte assente',
  'byte.compare.position': 'Posizione {n}: {before} → {after}',
  'byte.compare.raw': 'Byte grezzi',
  'manual.flow.http.title': 'Anatomia dello scambio HTTP',
  'manual.flow.http.request.label': 'Richiesta',
  'manual.flow.http.request.detail':
    'Metodo, destinazione e header sono evidenze della richiesta: non dimostrano da soli che il server abbia eseguito l’azione.',
  'manual.flow.http.policy.label': 'Controlli',
  'manual.flow.http.policy.detail':
    'Un controllo intermedio può consentire, registrare o bloccare. La decisione del server e l’autorizzazione rimangono verifiche distinte.',
  'manual.flow.http.response.label': 'Risposta',
  'manual.flow.http.response.detail':
    'Codice di stato e header descrivono l’esito HTTP. Non attestano da soli che i dati siano corretti, completi o autorizzati.',
  'manual.flow.encoding.title': 'Dal testo alla rappresentazione',
  'manual.flow.encoding.text.label': 'Testo',
  'manual.flow.encoding.text.detail':
    'I caratteri sono concetti testuali: prima di elaborare il contenuto occorre conoscere la codifica dei caratteri.',
  'manual.flow.encoding.bytes.label': 'Byte (UTF-8)',
  'manual.flow.encoding.bytes.detail':
    'UTF-8 rappresenta ciascun carattere con uno o più byte. Il numero di caratteri non coincide necessariamente con il numero di byte.',
  'manual.flow.encoding.format.label': 'Formato (Base64/hex)',
  'manual.flow.encoding.format.detail':
    'Base64 e rappresentazione esadecimale trasformano i byte in testo reversibile: non forniscono cifratura o autenticità.',
  'manual.flow.jwt.title': 'Leggere e validare un JWT',
  'manual.flow.jwt.decode.label': 'Decodifica',
  'manual.flow.jwt.decode.detail':
    'Header e payload decodificabili sono dati dichiarati; un contenuto leggibile non è prova di autenticità.',
  'manual.flow.jwt.verify.label': 'Firma',
  'manual.flow.jwt.verify.detail':
    'La firma va verificata in un ambiente autorizzato con algoritmi e chiavi attendibili; decodificare non equivale a verificarla.',
  'manual.flow.jwt.claims.label': 'Claim e policy',
  'manual.flow.jwt.claims.detail':
    'Anche una firma valida non basta: controlla emittente, destinatario, scadenza e autorizzazioni secondo la policy dell’applicazione.',
  'manual.flow.cookie.title': 'Il ciclo di vita di un cookie',
  'manual.flow.cookie.set.label': 'Set-Cookie',
  'manual.flow.cookie.set.detail':
    'Il server restituisce nome, valore e attributi. Il browser valuta dominio, percorso, scadenza e vincoli degli attributi prima di accettare il cookie.',
  'manual.flow.cookie.store.label': 'Conservazione',
  'manual.flow.cookie.store.detail':
    'HttpOnly limita la lettura da script; Secure limita l’invio in chiaro. Gli attributi non certificano la validità della sessione lato server.',
  'manual.flow.cookie.send.label': 'Richiesta successiva',
  'manual.flow.cookie.send.detail':
    'Il browser decide se allegare il cookie in base alle condizioni della richiesta e a SameSite; il server verifica comunque sessione e autorizzazioni.',
  'manual.flow.csp.title': 'La decisione del browser secondo CSP',
  'manual.flow.csp.policy.label': 'Policy CSP',
  'manual.flow.csp.policy.detail':
    'La risposta HTTP può dichiarare le origini ammesse e le regole per ciascuna categoria di risorse. Una policy Report-Only segnala violazioni senza bloccarle.',
  'manual.flow.csp.resource.label': 'Risorsa richiesta',
  'manual.flow.csp.resource.detail':
    'Il browser considera direttive pertinenti, tipo di risorsa e origine o autorizzazione esplicita, come nonce o hash per script.',
  'manual.flow.csp.decision.label': 'Applicazione',
  'manual.flow.csp.decision.detail':
    'Una policy applicata può bloccare una risorsa non autorizzata. Non sostituisce la corretta gestione dei dati e l’escaping lato applicazione.',
  'manual.flow.cors.title': 'Lettura di una risposta cross-origin',
  'manual.flow.cors.origin.label': 'Origine',
  'manual.flow.cors.origin.detail':
    'Il browser identifica l’origine di chi inizia la richiesta. Per alcune richieste effettua prima un controllo preflight.',
  'manual.flow.cors.headers.label': 'Risposta CORS',
  'manual.flow.cors.headers.detail':
    'Il server dichiara quali origini e condizioni ammette tramite header CORS; l’eventuale preflight deve avere esito coerente.',
  'manual.flow.cors.read.label': 'Accesso del codice client',
  'manual.flow.cors.read.detail':
    'Il browser decide se il codice può leggere la risposta. Un blocco CORS non implica necessariamente che il server non abbia ricevuto o elaborato la richiesta.',
  'manual.flow.hashing.title': 'Dal dato alla verifica di integrità',
  'manual.flow.hashing.input.label': 'Dato in ingresso',
  'manual.flow.hashing.input.detail':
    'Un hash opera su byte precisi. Anche una variazione di spaziatura o codifica può cambiare il digest.',
  'manual.flow.hashing.digest.label': 'Calcolo del digest',
  'manual.flow.hashing.digest.detail':
    'L’algoritmo produce un valore di lunghezza definita; non è cifratura e non consente di recuperare il dato originale.',
  'manual.flow.hashing.compare.label': 'Confronto',
  'manual.flow.hashing.compare.detail':
    'Confronta digest prodotti con lo stesso algoritmo e input coerente con una fonte di riferimento affidabile. La corrispondenza, da sola, non dimostra l’autenticità.',
  'app.compute.pending': 'Calcolo in corso',
  'app.compute.ready': 'Risultato disponibile',
  'app.compute.error': 'Errore di calcolo',
  'app.compute.idle': 'In attesa di input',
  'app.compute.skipped': 'Passaggio non eseguito',
  'app.bytes': '{n} byte',
  'app.chars': '{n} caratteri',
  'app.binaryNote': 'output binario, mostrato in esadecimale',
  'lang.switch': 'Lingua',
  'scroll.top': 'Torna su',
  'scroll.bottom': 'Vai in fondo',
  'app.builtBy': 'Costruito da Chiara Berti',
  'app.footerDisclaimer':
    'Payload inerti, per test autorizzati, CTF e studio. L’uso non autorizzato è illegale e a responsabilità dell’utente.',

  // --- flusso "componi" (ricetta) ---
  'tab.transform': 'Trasforma',
  'tab.compose': 'Componi',
  'recipe.empty': 'Aggiungi un passaggio per comporre una trasformazione.',
  'recipe.addStep': 'Aggiungi',
  'recipe.step': 'Passaggio {n}',
  'recipe.remove': 'Rimuovi passaggio',
  'recipe.moveUp': 'Sposta su',
  'recipe.moveDown': 'Sposta giù',
  'recipe.undo': 'Annulla',
  'recipe.redo': 'Ripeti',
  'recipe.result': 'Risultato',
  'recipe.finalOutput': 'Output finale',
  'recipe.share': 'Link',
  'recipe.linkCopied': 'Link copiato',
  'recipe.shareTooLong':
    'Ricetta troppo lunga per un link condivisibile: usa Esporta JSON.',
  'recipe.export': 'Esporta',
  'recipe.import': 'Importa',
  'recipe.importLabel': 'Importa JSON',
  'recipe.importPlaceholder':
    'Incolla qui il JSON della ricetta (Hexsmith o CyberChef)…',
  'recipe.load': 'Carica',
  'recipe.loadedFromUrl': 'Ricetta caricata dal link condiviso.',
  'recipe.cyberChefOk': 'Ricetta CyberChef importata.',
  'recipe.cyberChefSkipped':
    'Ricetta CyberChef importata. Operazioni non supportate ignorate: {ops}.',
  'recipe.cyberChefEmpty':
    'Nessuna operazione CyberChef supportata. Ignorate: {ops}.',
  'recipe.err.corrupt': 'Link o JSON corrotto.',
  'recipe.err.invalid': 'Ricetta non valida.',
  'recipe.err.unknown-op':
    'La ricetta usa un’operazione sconosciuta: rifiutata.',
  'recipe.err.too-large': 'Ricetta troppo grande: rifiutata.',

  // --- report (famiglia analyze): frasi localizzate ---
  'report.common.present': 'presente',
  'report.common.missing': 'assente',
  'report.cookie.name': 'nome',
  'report.cookie.value': 'valore',
  'report.csp.ignored': 'ignorata',
  'report.csp.ignoredWith': 'ignorata: {sources}',
  'report.csp.noSources': '(nessuna sorgente)',
  'report.csp.missingRecommendNone': "assente (consigliato 'none')",
  'report.jwt.claimExpired': '{raw} — {date} (scaduto)',
  'report.jwt.sigPresent': 'presente (non verificata)',
  'report.jwt.sigAbsent': 'assente',
  'report.http.method': 'metodo',
  'report.http.target': 'risorsa',
  'report.http.version': 'versione',
  'report.http.hostMissing': 'assente (HTTP/1.1 richiede Host)',
  'report.http.hostDuplicate': 'duplicato (ambiguità di instradamento)',
  'report.http.clTe':
    'Content-Length e Transfer-Encoding insieme: interpretazione ambigua (request smuggling)',

  // --- auto-detect ("Magic") ---
  'detect.title': 'Suggerimenti di decodifica',
  'detect.suggest': 'Forse vuoi decodificare con:',
  'detect.reason.jwt':
    'Tre segmenti Base64URL con un header JSON: sembra un JWT.',
  'detect.reason.url':
    'Presenza di sequenze %XX: sembra percent-encoding (URL).',
  'detect.reason.html':
    'Presenza di entità &nome;/&#NN;: sembra testo con entità HTML.',
  'detect.reason.unicode':
    'Presenza di sequenze \\uXXXX: sembra Unicode escape.',
  'detect.reason.hex':
    'Solo cifre esadecimali, lunghezza pari: potrebbe essere hex.',
  'detect.reason.base64':
    'Alfabeto Base64 e lunghezza multiplo di 4: potrebbe essere Base64.',

  // --- diagramma "interpretazione della richiesta" (UX-01) ---
  'diagram.reqint.title': 'Interpretazione della richiesta',
  'diagram.reqint.desc':
    'Flusso dall’alto in basso: richiesta in arrivo, proxy che interpreta e inoltra, applicazione che ricava metodo e percorso, controlli sul percorso effettivamente servito.',
  'diagram.reqint.caption':
    'Un proxy può riscrivere il percorso (es. /help → /guida): proxy e applicazione possono vedere risorse diverse. Verifica che i controlli di accesso valgano sulla risorsa effettivamente servita.',
  'diagram.reqint.node.request': 'Richiesta in arrivo',
  'diagram.reqint.node.proxy': 'Proxy: interpreta e inoltra',
  'diagram.reqint.node.app': 'App: metodo e percorso',
  'diagram.reqint.node.served': 'Controlli sul percorso servito',

  // --- flusso "contesto XSS" ---
  'tab.context': 'Contesto XSS',
  'xss.title': 'Capire un contesto XSS',
  'xss.intro':
    'Scegli dove viene riflesso il tuo input: Hexsmith mostra payload inerti pertinenti, i prerequisiti e la difesa contestuale.',
  'xss.pickContext': 'Contesto di riflessione',
  'xss.payloads': 'Payload didattici (inerti)',
  'xss.prereqLabel': 'Prerequisiti',
  'xss.copy': 'Copia',

  // --- modalità, wizard, onboarding, guide ---
  'mode.label': 'Modalità',
  'mode.guided': 'Guidata',
  'mode.expert': 'Esperto',
  'help.open': 'Aiuto',
  'wizard.open': 'Suggerisci',
  'wizard.title': 'Non so cosa mi serve',
  'wizard.q1': 'Dove viene riflesso il tuo input?',
  'wizard.hint':
    'Scegli il contesto: ti porto agli esempi inerti e alla difesa giusta.',
  'wizard.close': 'Chiudi',
  'onboarding.title.1': 'Benvenuta in Hexsmith',
  'onboarding.body.1':
    'Trasforma una stringa e, per ogni passaggio, vedi cosa fa, dove è pertinente, cosa non dimostra e come ci si difende.',
  'onboarding.title.2': 'Componi e condividi',
  'onboarding.body.2':
    'Concatena più operazioni in una ricetta, con risultati intermedi e undo/redo. Condividi via link: solo operazioni e parametri, mai input o segreti.',
  'onboarding.title.3': 'Privacy e sicurezza',
  'onboarding.body.3':
    'Tutto gira nel browser: input e chiavi non lasciano il dispositivo. I payload sono inerti e didattici: non provano una vulnerabilità.',
  'onboarding.step': '{n} / {total}',
  'onboarding.next': 'Avanti',
  'onboarding.back': 'Indietro',
  'onboarding.done': 'Inizia',
  'onboarding.skip': 'Salta',
  'guide.transform':
    'Scegli un’operazione e guarda output e difesa cambiare in tempo reale.',
  'guide.compose':
    'Aggiungi passaggi per concatenare le trasformazioni; ognuno mostra il suo risultato.',
  'guide.context': 'Non sai da dove partire? Usa “Suggerisci”.',
  'guide.payloads':
    'Scegli una famiglia d’attacco: payload inerti a sinistra, difesa sotto.',

  'xss.html-body.label': 'HTML body',
  'xss.html-body.description':
    'L’input finisce tra i tag, nel corpo della pagina.',
  'xss.html-body.prereq':
    'Output non codificato come HTML e nessuna CSP che blocchi gli script inline.',
  'defense.xss.html-body.what':
    'Il browser interpreta l’input come markup: un <script> o un gestore di eventi viene eseguito.',
  'defense.xss.html-body.where':
    'Valori riflessi nel corpo HTML senza escaping (commenti, messaggi, ricerche).',
  'defense.xss.html-body.notProve':
    'Il payload è inerte (alert del dominio): dimostra il contesto, non un impatto reale.',
  'defense.xss.html-body.defense':
    'Encoding contestuale HTML nel punto di output (React/Blade/Twig/Go). La CSP è difesa aggiuntiva, non sostitutiva dell’encoding.',

  'xss.attribute.label': 'Attributo HTML',
  'xss.attribute.description':
    'L’input finisce nel valore di un attributo (es. value="…").',
  'xss.attribute.prereq':
    'Attributo senza virgolette, o input che può chiuderle.',
  'defense.xss.attribute.what':
    'Uscendo dal valore (con " o >) si inietta un nuovo attributo/handler o un tag.',
  'defense.xss.attribute.where':
    'Valori in attributi costruiti da input: value, title, alt, href.',
  'defense.xss.attribute.notProve':
    'Inerte: mostra come si rompe il contesto, non un exploit.',
  'defense.xss.attribute.defense':
    'Quota sempre gli attributi e applica l’attribute-encoding; non costruire attributi per concatenazione.',

  'xss.js-string.label': 'Stringa JavaScript',
  'xss.js-string.description':
    'L’input finisce dentro una stringa in uno <script> inline.',
  'xss.js-string.prereq':
    'Input inserito in JS senza escaping, con possibilità di chiudere la stringa.',
  'defense.xss.js-string.what':
    'Chiudendo la stringa (con \' o ") e aggiungendo ; si esegue codice JS arbitrario.',
  'defense.xss.js-string.where':
    'Template che interpolano input dentro JavaScript inline.',
  'defense.xss.js-string.notProve':
    'Inerte: evidenzia il contesto JS, non un impatto.',
  'defense.xss.js-string.defense':
    'Non costruire JS da input: passa i dati via JSON.stringify o data-attribute e leggili dal DOM; CSP senza unsafe-inline.',

  'xss.url.label': 'URL / href',
  'xss.url.description': 'L’input diventa un URL (es. href, src).',
  'xss.url.prereq': 'Schema dell’URL non validato (accetta javascript:).',
  'defense.xss.url.what':
    'Uno schema javascript: nell’href esegue codice al click.',
  'defense.xss.url.where': 'Link e redirect costruiti da input.',
  'defense.xss.url.notProve':
    'Inerte: mostra lo schema pericoloso, non un attacco.',
  'defense.xss.url.defense':
    'Allowlist degli schemi (http/https/mailto); rifiuta javascript:/data: dove non servono; valida e normalizza l’URL.',

  'xss.svg.label': 'SVG',
  'xss.svg.description':
    'L’input finisce in un contesto SVG (inline o caricato).',
  'xss.svg.prereq':
    'SVG reso inline o non sanificato, con handler di eventi ammessi.',
  'defense.xss.svg.what':
    'Gli elementi SVG eseguono JS via handler (onload) anche senza <script>.',
  'defense.xss.svg.where':
    'Upload/anteprima di SVG, icone o grafici costruiti da input.',
  'defense.xss.svg.notProve':
    'Inerte: dimostra il vettore SVG, non un impatto.',
  'defense.xss.svg.defense':
    'Sanifica l’SVG con DOMPurify (profilo SVG) rimuovendo gli handler; servilo come immagine, non inline nel DOM.',

  // --- payload pack ---
  'tab.payloads': 'Payload',
  'payloads.title': 'Payload pack',
  'payloads.intro':
    'Famiglie d’attacco con payload inerti e la relativa difesa. Gli esempi sono didattici: non provano una vulnerabilità.',
  'payloads.pick': 'Famiglia',
  'payloads.list': 'Payload inerti',
  'payloads.copy': 'Copia',

  // --- Defense Playground ---
  'tab.playground': 'Playground',
  'playground.title': 'Defense Playground',
  'playground.intro':
    'Incolla un payload e passalo per una difesa: vedi se un vettore eseguibile sopravvive. L’output è solo testo, non viene mai eseguito.',
  'playground.inputLabel': 'Payload',
  'playground.mode': 'Difesa',
  'playground.mode.none': 'Nessuna difesa',
  'playground.mode.purify-default': 'DOMPurify (default)',
  'playground.mode.purify-strict': 'DOMPurify (restrittivo)',
  'playground.mode.escape': 'HTML escape',
  'playground.output': 'Output sanificato',
  'playground.survives': 'Vettore eseguibile sopravvissuto',
  'playground.neutralized': 'Neutralizzato: nessun vettore eseguibile',
  'playground.note':
    'Un esito “neutralizzato” qui non è una garanzia universale: dipende dalla configurazione e dal contesto di rendering.',
  'guide.playground': 'Prova una difesa su un payload e osserva cosa resta.',

  // --- Regex tester ---
  'tab.regex': 'Regex',
  'regex.intro':
    'Testa un’espressione regolare in un worker isolato: un pattern catastrofico non blocca l’interfaccia.',
  'regex.pattern': 'Pattern',
  'regex.flags': 'Flag',
  'regex.flag.g': 'g (globale)',
  'regex.flag.i': 'i (maiuscole/minuscole)',
  'regex.flag.m': 'm (multilinea)',
  'regex.flag.s': 's (dotall)',
  'regex.testString': 'Stringa di test',
  'regex.results': 'Risultati',
  'regex.matches': '{n} match',
  'regex.noMatch': 'Nessun match.',
  'regex.timeout':
    'Timeout: pattern troppo costoso (possibile ReDoS). Il worker è stato terminato per proteggere l’interfaccia.',
  'regex.invalid': 'Pattern non valido',
  'regex.tooLarge': 'Input oltre il limite di {max} caratteri.',
  'defense.regex.what':
    'Confronta un pattern con un testo e restituisce i match e i gruppi catturati.',
  'defense.regex.where':
    'Validazione input, parsing, routing, filtri — ovunque si usino regex su dati non fidati.',
  'defense.regex.notProve':
    'Un match non valida la sicurezza: pattern con backtracking annidato possono esplodere (ReDoS) su input costruiti.',
  'defense.regex.defense':
    'Evita quantificatori annidati/ambigui; usa àncore e classi specifiche; imponi limiti di lunghezza e timeout; valuta engine lineari (RE2) lato server.',
  'guide.regex':
    'Scrivi un pattern e una stringa: i match compaiono sotto, al sicuro in un worker.',

  'pack.sqli.label': 'SQL injection',
  'pack.sqli.description': 'Input che altera una query SQL.',
  'defense.pack.sqli.what':
    'Rompe la sintassi della query (virgolette, OR, UNION, commenti) per alterarne la logica.',
  'defense.pack.sqli.where':
    'Query costruite concatenando input: login, ricerche, filtri, ordinamenti.',
  'defense.pack.sqli.notProve':
    'Le sonde (OR 1=1, UNION NULL) mostrano l’iniezione, non estraggono dati: sono inerti.',
  'defense.pack.sqli.defense':
    'Usa sempre query parametrizzate/prepared statement; allowlist per gli identificatori (colonne/ORDER BY); privilegi minimi del DB. Mai concatenare input.',

  'pack.ssti.label': 'SSTI (template)',
  'pack.ssti.description':
    'Input valutato da un motore di template server-side.',
  'defense.pack.ssti.what':
    'L’input viene valutato dal motore di template: {{7*7}} diventa 49.',
  'defense.pack.ssti.where':
    'Template che interpolano input non fidato (Jinja2, Twig, Freemarker, ERB).',
  'defense.pack.ssti.notProve':
    'Le sonde calcolano solo 7*7: dimostrano la valutazione, non l’esecuzione di codice.',
  'defense.pack.ssti.defense':
    'Non passare input come template; usa template statici con contesto dati. Sandbox del motore e logica fuori dai template.',

  'pack.lfi.label': 'LFI / Path traversal',
  'pack.lfi.description':
    'Input che risale il filesystem per includere o leggere file.',
  'defense.pack.lfi.what':
    'Sequenze ../ (anche codificate) risalgono le cartelle per raggiungere file fuori dalla radice.',
  'defense.pack.lfi.where':
    'Parametri che indicano file o path: include, download, template, lingua.',
  'defense.pack.lfi.notProve':
    'Il path di /etc/passwd è la sonda classica: qui è solo una stringa, non un accesso reale.',
  'defense.pack.lfi.defense':
    'Allowlist di file/ID; risolvi il path canonico e verifica che resti nella radice consentita; niente path da input.',

  'pack.cmd-injection.label': 'Command injection',
  'pack.cmd-injection.description': 'Input che inietta comandi nella shell.',
  'defense.pack.cmd-injection.what':
    'Metacaratteri di shell (; | $() ` &&) aggiungono comandi a quello previsto.',
  'defense.pack.cmd-injection.where':
    'Chiamate a comandi di sistema costruite con input: ping, conversioni, archivi.',
  'defense.pack.cmd-injection.notProve':
    'I comandi mostrati (id/whoami) sono benigni: evidenziano l’iniezione, non danneggiano nulla.',
  'defense.pack.cmd-injection.defense':
    'Evita la shell: usa API con argomenti separati (execFile) e allowlist; mai passare input a una shell.',

  'pack.ssrf.label': 'SSRF',
  'pack.ssrf.description':
    'Input che fa partire richieste dal server verso risorse interne.',
  'defense.pack.ssrf.what':
    'Un URL fornito dall’utente fa eseguire al server richieste verso host interni o metadata cloud.',
  'defense.pack.ssrf.where':
    'Funzioni che scaricano URL forniti: webhook, anteprime, import, proxy.',
  'defense.pack.ssrf.notProve':
    'Gli URL (127.0.0.1, 169.254.169.254) sono sonde: qui non viene fatta alcuna richiesta.',
  'defense.pack.ssrf.defense':
    'Allowlist di host e schemi; risolvi e blocca IP privati/link-local; disabilita i redirect; usa un egress proxy dedicato.',

  'pack.open-redirect.label': 'Open redirect',
  'pack.open-redirect.description':
    'Input usato come destinazione di un redirect.',
  'defense.pack.open-redirect.what':
    'L’input diventa la destinazione di un redirect, portando l’utente su un dominio esterno.',
  'defense.pack.open-redirect.where':
    'Parametri returnUrl/next/redirect dopo login o azioni.',
  'defense.pack.open-redirect.notProve':
    'Le destinazioni usano domini di esempio: mostrano il vettore, non un attacco reale.',
  'defense.pack.open-redirect.defense':
    'Allowlist di destinazioni relative o di host noti; non redirigere verso URL assoluti da input; valida schema e host.',

  // --- categorie ---
  'cat.encode': 'Codifica / decodifica',
  'cat.hash': 'Hashing',
  'cat.analyze': 'Analisi',
  'cat.generate': 'Generazione',

  // --- pannello Difesa (le 4 domande sempre presenti) ---
  'defense.title': 'Contesto e difesa',
  'defense.what': 'Cosa fa',
  'defense.where': 'Dove è pertinente',
  'defense.notProve': 'Cosa non dimostra',
  'defense.defense': 'Come difendersi',
  'defense.refs': 'Riferimenti',
  'defense.fix': 'Fix copy-paste',
  'defense.disclaimer':
    'Un esempio generato è inerte e didattico: non prova una vulnerabilità.',

  // --- operazioni ---
  'op.base64-encode.label': 'Base64 — codifica',
  'op.base64-encode.description':
    'Converte i byte dell’input in testo Base64 (standard o URL-safe).',
  'op.base64-decode.label': 'Base64 — decodifica',
  'op.base64-decode.description':
    'Interpreta una stringa Base64 e restituisce i byte originali.',
  'op.param.urlSafe': 'Variante URL-safe (−_ al posto di +/)',

  // --- contenuti difesa per operazione ---
  'defense.base64-encode.what':
    'Rappresenta byte qualunque come testo ASCII. È una codifica reversibile, non una cifratura.',
  'defense.base64-encode.where':
    'Data URL, JWT, allegati email, parametri che devono viaggiare come testo; offuscamento di payload per capire come un filtro li interpreta.',
  'defense.base64-encode.notProve':
    'Vedere dati in Base64 non implica riservatezza o sicurezza: chiunque può decodificarli.',
  'defense.base64-encode.defense':
    'Non usare Base64 per proteggere segreti. Se serve riservatezza, cifra (es. AES-GCM) e gestisci le chiavi. Fai l’output encoding nel contesto giusto, non il Base64, per prevenire injection.',

  'defense.base64-decode.what':
    'Decodifica Base64/Base64URL in byte. Gli input non validi producono un errore esplicito, mai un risultato silenzioso.',
  'defense.base64-decode.where':
    'Ispezione di token, cookie, payload codificati; primo passo per capire dati offuscati.',
  'defense.base64-decode.notProve':
    'Decodificare un valore non lo rende fidato: resta input non attendibile.',
  'defense.base64-decode.defense':
    'Valida e canonicalizza SEMPRE i dati decodificati prima di usarli (doppia codifica = bypass dei filtri). Applica allowlist e limiti di dimensione.',

  'op.param.double': 'Doppia codifica (due passaggi)',
  'op.param.spaced': 'Byte separati da spazio',
  'op.param.hmacAlgorithm': 'Algoritmo hash',
  'op.param.hmacKey': 'Chiave (segreta, non condivisa nel link)',
  'op.hmac.label': 'HMAC',
  'op.hmac.description':
    'Autentica i byte dell’input con una chiave segreta e un hash SHA (hex).',
  'defense.hmac.what':
    'Calcola un codice di autenticazione (RFC 2104) dai byte dell’input usando una chiave segreta e uno SHA scelto.',
  'defense.hmac.where':
    'Verifica di integrità e autenticità di messaggi, webhook e token quando mittente e destinatario condividono una chiave.',
  'defense.hmac.notProve':
    'L’HMAC vale quanto la chiave e il suo trattamento: una chiave debole o esposta annulla la garanzia. La chiave resta nel browser e non è mai inclusa nel link.',
  'defense.hmac.defense':
    'Usa chiavi lunghe e casuali, confronto a tempo costante lato server, SHA-256+ e rotazione delle chiavi; non riusare la stessa chiave per scopi diversi.',

  'op.url-encode.label': 'URL-encode',
  'op.url-encode.description':
    'Percent-encoding del testo (UTF-8); opzione doppia codifica.',
  'op.url-decode.label': 'URL-decode',
  'op.url-decode.description':
    'Interpreta il percent-encoding; opzione doppia decodifica.',
  'op.html-encode.label': 'HTML entities — codifica',
  'op.html-encode.description':
    'Escaping dei caratteri significativi in HTML (& < > " \').',
  'op.html-decode.label': 'HTML entities — decodifica',
  'op.html-decode.description': 'Risolve entità nominate e numeriche.',
  'op.hex-encode.label': 'Hex — codifica',
  'op.hex-encode.description':
    'Rappresenta i byte in esadecimale; opzione byte spaziati.',
  'op.hex-decode.label': 'Hex — decodifica',
  'op.hex-decode.description':
    'Converte esadecimale in byte; tollera spazi, richiede lunghezza pari.',
  'op.sha-256.label': 'SHA-256',
  'op.sha-256.description': 'Digest SHA-256 dei byte dell’input (hex).',
  'op.md5.label': 'MD5',
  'op.md5.description':
    'Digest MD5 dei byte dell’input (hex). Solo per compatibilità: algoritmo rotto.',
  'defense.md5.what':
    'Calcola un digest a 128 bit, deterministico e a senso unico, dei byte dell’input (RFC 1321).',
  'defense.md5.where':
    'Compatibilità con sistemi legacy, checksum non di sicurezza, fingerprint non antagonistici.',
  'defense.md5.notProve':
    'MD5 è crittograficamente rotto: esistono collisioni pratiche. Un digest uguale non prova integrità contro un avversario.',
  'defense.md5.defense':
    'Non usare MD5 per firme, integrità o password. Preferisci SHA-256+; per le password un KDF lento con sale (argon2/bcrypt).',
  'op.sha-1.label': 'SHA-1',
  'op.sha-1.description':
    'Digest SHA-1 dei byte dell’input (hex). Algoritmo deprecato.',
  'op.sha-384.label': 'SHA-384',
  'op.sha-384.description': 'Digest SHA-384 dei byte dell’input (hex).',
  'op.sha-512.label': 'SHA-512',
  'op.sha-512.description': 'Digest SHA-512 dei byte dell’input (hex).',
  'defense.sha-1.what':
    'Calcola un digest a 160 bit, deterministico e a senso unico, dei byte dell’input.',
  'defense.sha-1.where':
    'Integrità e fingerprint legacy; compatibilità con sistemi datati.',
  'defense.sha-1.notProve':
    'SHA-1 è debole alle collisioni: non usarlo per firme o integrità contro un avversario.',
  'defense.sha-1.defense':
    'Usa SHA-256 o superiore. Per le password un KDF lento con sale (argon2/bcrypt), mai SHA grezzo.',
  'defense.sha-384.what':
    'Calcola un digest a 384 bit, deterministico e a senso unico, dei byte dell’input.',
  'defense.sha-384.where':
    'Integrità, fingerprint, confronto di digest; non serve a cifrare.',
  'defense.sha-384.notProve':
    'Hashing non è cifratura né, da solo, sicurezza delle password.',
  'defense.sha-384.defense':
    'Per le password usa un KDF lento con sale (argon2/bcrypt/scrypt). Confronta i digest a tempo costante.',
  'defense.sha-512.what':
    'Calcola un digest a 512 bit, deterministico e a senso unico, dei byte dell’input.',
  'defense.sha-512.where':
    'Integrità, fingerprint, confronto di digest; non serve a cifrare.',
  'defense.sha-512.notProve':
    'Hashing non è cifratura né, da solo, sicurezza delle password.',
  'defense.sha-512.defense':
    'Per le password usa un KDF lento con sale (argon2/bcrypt/scrypt). Confronta i digest a tempo costante.',

  'defense.url-encode.what':
    'Sostituisce i caratteri non sicuri in URL con %XX (UTF-8). La doppia codifica applica due passaggi.',
  'defense.url-encode.where':
    'Query string, path, parametri; la doppia codifica serve a capire i bypass quando reverse proxy e backend decodificano un numero diverso di volte.',
  'defense.url-encode.notProve':
    'Codificare non sanifica: un valore %XX è lo stesso dato, solo rappresentato diversamente.',
  'defense.url-encode.defense':
    'Decodifica una sola volta, in un punto definito, poi valida in forma canonica. Normalizza prima dei controlli di sicurezza per evitare bypass da doppio decode.',

  'defense.url-decode.what':
    'Converte %XX nei caratteri originali. La doppia decodifica applica due passaggi.',
  'defense.url-decode.where':
    'Ispezione di parametri, redirect e payload offuscati nelle URL.',
  'defense.url-decode.notProve':
    'Il valore decodificato resta input non attendibile.',
  'defense.url-decode.defense':
    'Canonicalizza e valida dopo UNA decodifica controllata; rifiuta input che richiedono decodifiche multiple inattese.',

  'defense.html-encode.what':
    'Trasforma & < > " \' nelle rispettive entità, neutralizzando la sintassi HTML.',
  'defense.html-encode.where':
    'Output encoding nel contesto HTML body/attributo: difesa primaria contro XSS riflesso e stored.',
  'defense.html-encode.notProve':
    'Non basta in ogni contesto: JS, URL e CSS richiedono encoding diversi; la CSP è una difesa aggiuntiva, non sostitutiva.',
  'defense.html-encode.defense':
    'Applica l’encoding contestuale nel punto di output (React, Blade/Twig, Go template); non costruire HTML per concatenazione di stringhe.',

  'defense.html-decode.what':
    'Converte entità (&amp;, &#39;, &#x41;) nei caratteri originali.',
  'defense.html-decode.where':
    'Capire payload codificati o confrontare il testo di un link con la sua destinazione.',
  'defense.html-decode.notProve':
    'Decodificare non implica che l’HTML sia sicuro da renderizzare.',
  'defense.html-decode.defense':
    'Non inserire mai HTML non fidato nel DOM; se serve, sanifica con DOMPurify e mostra come testo (textContent).',

  'defense.hex-encode.what':
    'Converte ogni byte in due cifre esadecimali. È una rappresentazione, non cifratura.',
  'defense.hex-encode.where':
    'Dump binari, confronto byte a byte, ispezione di hash e chiavi.',
  'defense.hex-encode.notProve':
    'Hex è reversibile: non offre alcuna riservatezza.',
  'defense.hex-encode.defense':
    'Non usare hex come protezione. Per i segreti usa cifratura e confronti a tempo costante.',

  'defense.hex-decode.what':
    'Interpreta coppie di cifre esadecimali come byte.',
  'defense.hex-decode.where':
    'Ricostruire dati binari da dump, payload o firme.',
  'defense.hex-decode.notProve':
    'I byte ottenuti restano input non attendibile.',
  'defense.hex-decode.defense':
    'Valida lunghezza e alfabeto; imponi limiti di dimensione prima di elaborare i byte.',

  'defense.sha-256.what':
    'Calcola un digest a 256 bit, deterministico e a senso unico, dei byte dell’input.',
  'defense.sha-256.where':
    'Integrità (confronto di digest), deduplica, fingerprint; non serve a cifrare.',
  'defense.sha-256.notProve':
    'Hashing non è cifratura né, da solo, sicurezza delle password: input uguali danno hash uguali.',
  'defense.sha-256.defense':
    'Per le password usa un KDF lento con sale (argon2/bcrypt/scrypt), non SHA grezzo. Confronta i digest a tempo costante.',

  'op.jwt-inspect.label': 'JWT — ispeziona',
  'op.jwt-inspect.description':
    'Decodifica header e claim di un JWT (NON verifica la firma).',
  'defense.jwt-inspect.what':
    'Decodifica le parti Base64URL del token e mostra header e claim come report. Non verifica nulla.',
  'defense.jwt-inspect.where':
    'Ispezione di token di sessione/accesso: capire alg, scadenza, issuer, audience.',
  'defense.jwt-inspect.notProve':
    'Decodificare NON è verificare: un token leggibile può avere firma non valida, essere scaduto o usare alg:none.',
  'defense.jwt-inspect.defense':
    'Verifica la firma lato server con una allowlist di algoritmi (mai “none”), poi valida exp/nbf/iss/aud. Non fidarti dei claim prima della verifica.',

  'op.cookie-inspect.label': 'Set-Cookie — ispeziona',
  'op.cookie-inspect.description':
    'Analizza un header Set-Cookie ed evidenzia i flag di sicurezza mancanti.',
  'defense.cookie-inspect.what':
    'Scompone nome, valore e attributi del cookie e segnala HttpOnly, Secure e SameSite assenti.',
  'defense.cookie-inspect.where':
    'Revisione delle risposte HTTP: cookie di sessione e token.',
  'defense.cookie-inspect.notProve':
    'L’analisi è sintattica: la presenza di un flag non garantisce una configurazione sicura nel contesto.',
  'defense.cookie-inspect.defense':
    'Per i cookie sensibili imposta HttpOnly, Secure e SameSite (Lax/Strict); usa il prefisso __Host- e una scadenza breve.',

  'op.csp-analyze.label': 'CSP — analizza',
  'op.csp-analyze.description':
    'Analizza una Content-Security-Policy ed evidenzia le debolezze comuni.',
  'defense.csp-analyze.what':
    'Elenca le direttive e segnala unsafe-inline/unsafe-eval, sorgenti jolly e l’assenza di default-src/object-src.',
  'defense.csp-analyze.where':
    'Revisione degli header di risposta: hardening contro XSS e injection.',
  'defense.csp-analyze.notProve':
    'La CSP è una difesa aggiuntiva: una policy presente non sostituisce l’output encoding contestuale.',
  'defense.csp-analyze.defense':
    "Evita unsafe-inline/unsafe-eval (usa nonce o hash), imposta default-src e object-src 'none', restringi le sorgenti ed evita i jolly.",

  'op.cors-analyze.label': 'CORS — analizza',
  'op.cors-analyze.description':
    'Analizza gli header CORS (Origin e Access-Control-Allow-*) e la decisione del browser.',
  'defense.cors-analyze.what':
    'Mostra se la risposta è condivisa cross-origin e segnala riflessione dell’origine, jolly *, origine null e jolly con credenziali.',
  'defense.cors-analyze.where':
    'Revisione degli header di risposta e preflight: letture cross-origin di dati autenticati.',
  'defense.cors-analyze.notProve':
    'Un singolo scambio non distingue un’allowlist corretta dalla riflessione cieca dell’origine: serve vedere più origini.',
  'defense.cors-analyze.defense':
    'Usa un’allowlist esplicita di origini, mai la riflessione cieca; evita il jolly con le credenziali; aggiungi Vary: Origin e limita metodi e header.',

  'report.cors.acaoMissing':
    'nessuna condivisione cross-origin (solo stessa origine)',
  'report.cors.acaoWildcard': 'qualsiasi origine può leggere la risposta',
  'report.cors.acaoNull':
    'origine null accettata (forzabile da iframe sandbox o data URI)',
  'report.cors.acaoReflect': 'origine riflessa: {origin}',
  'report.cors.acacTrue':
    'credenziali condivise (cookie, header di autorizzazione)',
  'report.cors.acacFalse': 'credenziali non condivise',
  'report.cors.wildcardCredentials':
    'il jolly con credenziali non è onorato dai browser',
  'report.cors.methodsWildcard': 'metodi: qualsiasi (jolly)',
  'report.cors.headersWildcard': 'header di richiesta: qualsiasi (jolly)',

  'http.flow.title': 'Come cambia il percorso tra client e applicazione',
  'http.flow.client': 'Il client chiede la pagina /help.',
  'http.flow.proxy':
    'Il proxy riscrive /help come /guida e inoltra la richiesta.',
  'http.flow.app': 'L’applicazione riceve /guida e seleziona la pagina.',
  'http.flow.check':
    'In un test di integrazione, verifica quale percorso vede ogni componente e che i controlli di accesso proteggano la risorsa servita.',
  'op.http-inspect.label': 'Richiesta HTTP — ispeziona',
  'op.http-inspect.description':
    'Scompone una richiesta HTTP testuale (metodo, risorsa, versione, header) ed evidenzia le ambiguità di interpretazione. Nessun traffico inviato.',
  'defense.http-inspect.what':
    'Analizza la request-line e gli header di una richiesta incollata e segnala Host assente/duplicato e la compresenza di Content-Length e Transfer-Encoding.',
  'defense.http-inspect.where':
    'Revisione di richieste catturate in test autorizzati: capire cosa vede davvero il server o il proxy a monte.',
  'defense.http-inspect.notProve':
    'L’analisi è sintattica e locale: un header ambiguo non prova uno smuggling reale, che dipende dalla catena proxy/applicazione specifica.',
  'defense.http-inspect.defense':
    'Rifiuta le richieste con Host duplicato o con Content-Length e Transfer-Encoding insieme; normalizza a monte e assicurati che proxy e applicazione interpretino la richiesta allo stesso modo.',

  'op.param.all': 'Escape di tutti i caratteri (anche ASCII)',
  'op.unicode-escape.label': 'Unicode escape',
  'op.unicode-escape.description':
    'Converte i caratteri in sequenze \\uXXXX (e \\u{…} per i code point astrali).',
  'op.unicode-unescape.label': 'Unicode unescape',
  'op.unicode-unescape.description':
    'Risolve \\uXXXX, \\u{…} e \\xXX nei caratteri originali.',
  'defense.unicode-escape.what':
    'Rappresenta i caratteri come sequenze di escape Unicode; è una codifica reversibile, non cifratura.',
  'defense.unicode-escape.where':
    'Stringhe JavaScript, JSON, offuscamento di payload per capire come un filtro li interpreta.',
  'defense.unicode-escape.notProve':
    'L’escape non sanifica: il valore decodificato è identico, solo rappresentato diversamente.',
  'defense.unicode-escape.defense':
    'Non usare l’escape come protezione. Applica l’output encoding nel contesto giusto e valida dopo la decodifica.',
  'defense.unicode-unescape.what':
    'Converte le sequenze di escape Unicode nei caratteri originali.',
  'defense.unicode-unescape.where':
    'Deoffuscamento di payload e ispezione di stringhe codificate.',
  'defense.unicode-unescape.notProve':
    'Il valore decodificato resta input non attendibile.',
  'defense.unicode-unescape.defense':
    'Canonicalizza e valida dopo la decodifica; applica allowlist e limiti di dimensione.',

  // --- errori strutturati ---
  'err.DECODE_FAILED': 'Decodifica fallita: input non valido.',
  'err.ENCODE_FAILED': 'Codifica fallita.',
  'err.INPUT_TOO_LARGE': 'Input troppo grande ({bytes} byte, max {max}).',
  'err.OUTPUT_TOO_LARGE': 'Output troppo grande ({bytes} byte, max {max}).',
  'err.TIMEOUT': 'Operazione interrotta per timeout.',
  'err.ABORTED': 'Operazione annullata.',
  'err.INVALID_PARAMS': 'Parametri non validi: {issue}.',
  'err.UNSUPPORTED_INPUT_KIND':
    'Tipo di input non supportato (atteso {expected}, ricevuto {got}).',
  'err.UNKNOWN_OPERATION': 'Operazione sconosciuta.',
  'err.INVALID_INPUT': 'Input non valido.',
  'err.MISSING_KEY': 'Inserisci una chiave per calcolare l’HMAC.',
  'err.unknown': 'Si è verificato un errore imprevisto.',

  // --- simulazioni pratiche ---
  'tab.simulations': 'Simulazioni',
  'guide.simulations':
    'Scegli uno scenario e un caso: provi lo strumento reale e la nota spiega cosa puoi e cosa non puoi concludere.',
  'sim.title': 'Simulazioni pratiche',
  'sim.intro':
    'Casi realistici con dati solo sintetici. Prova lo strumento, osserva l’output reale e apri la spiegazione: cosa significa e cosa NON puoi concludere.',
  'sim.scenario': 'Scenario',
  'sim.mode.title': 'Modalità della simulazione',
  'sim.mode.demo': 'Dimostrazione',
  'sim.mode.mission': 'Missione',
  'sim.mission.intro':
    'Analizza il caso sintetico con lo strumento. Esegui, osserva le evidenze e formula un giudizio prima di leggere il debrief.',
  'sim.mission.case': 'Caso',
  'sim.mission.await': 'Esegui il caso per ottenere le evidenze.',
  'sim.mission.decide': 'Qual è il giudizio supportato dalle evidenze?',
  'sim.mission.edited':
    'Hai variato il caso: l’output è reale, ma il verdetto del preset non è applicabile. Ripristina il caso per una verifica guidata.',
  'sim.mission.check': 'Verifica giudizio',
  'sim.mission.match': 'Giudizio coerente con il caso',
  'sim.mission.review': 'Rivedi evidenze e limiti',
  'sim.filter.difficulty': 'Difficoltà',
  'sim.filter.verdict': 'Tipo di caso',
  'sim.filter.all': 'Tutti',
  'sim.difficulty.intro': 'Base',
  'sim.difficulty.practitioner': 'Intermedio',
  'sim.difficulty.advanced': 'Avanzato',
  'sim.verdict.correct': 'Corretto',
  'sim.verdict.dangerous': 'Pericoloso',
  'sim.verdict.ambiguous': 'Ambiguo',
  'sim.input': 'Dato sintetico',
  'sim.output': 'Output reale',
  'sim.explain': 'Spiega',
  'sim.close': 'Chiudi',
  'sim.empty': 'Nessun caso con questi filtri.',
  'sim.simulatedNote':
    'Tutto è simulato e locale: i payload non vengono eseguiti, i link non si aprono, nessuna richiesta di rete. Gli output provengono dalle operazioni reali di Hexsmith sui dati sintetici.',
  'sim.observe': 'Cosa si osserva',
  'sim.meaning': 'Cosa significa',
  'sim.cannot': 'Cosa NON si può concludere',
  'sim.action': 'Azione consigliata',
  'sim.bench': 'Banco di prova',
  'sim.presets': 'Casi preimpostati',
  'sim.params': 'Parametri',
  'sim.noParams':
    'Questo strumento non ha parametri: modifica l’input e premi «Esegui».',
  'sim.command': 'Comando simulato',
  'sim.termTitle': 'hexsmith · shell simulata',
  'sim.real.title': 'Stessa verifica con lo strumento reale',
  'sim.real.intro':
    'Qui gira il comando vero (sha256sum, md5sum, base64 -d, curl -i) in un terminale virtuale isolato: un solo file sintetico senza newline finale, oppure un server sintetico su case.example che risponde con gli header del caso. Esegui il comando e confronta l’output con quello sopra. «jwt decode» è un aiuto del mondo finto: decodifica e non verifica la firma.',
  'sim.real.goal':
    'Obiettivo: esegui il comando vero sul dato del caso (premi Esegui).',
  'sim.real.goalDone':
    'Obiettivo raggiunto: il comando vero ha elaborato il dato del caso.',
  'sim.real.cannot':
    'Cosa NON puoi concludere: due strumenti che danno lo stesso risultato confermano il calcolo, non la provenienza né l’affidabilità del dato.',
  'sim.simTag': 'Simulazione',
  'sim.commandHint':
    'Rappresentazione inerte dell’invocazione: nessun comando viene eseguito sul sistema.',
  'sim.run': 'Simula',
  'sim.reset': 'Ripristina',
  'sim.dirty':
    'Modifiche non eseguite: premi «Esegui» per aggiornare l’output.',
  'sim.editedNote':
    'La spiegazione si riferisce ai valori del caso preimpostato; hai eseguito dati modificati.',

  'sim.jwt.label': 'Ispezione di un JWT',
  'sim.jwt.intro':
    'Decodifica header e claim di token JWT sintetici. Decodificare non è verificare.',
  'sim.jwt.standard.title': 'Token leggibile e non scaduto',
  'sim.jwt.standard.observe':
    'Header con alg HS256 e claim iss/sub/exp decodificati; firma presente ma non verificata.',
  'sim.jwt.standard.meaning':
    'Il token è ben formato e, in base a exp, non è scaduto; i claim sono leggibili da chiunque.',
  'sim.jwt.standard.cannot':
    'Non puoi concludere che sia valido o autentico: la firma non è stata verificata con la chiave.',
  'sim.jwt.standard.action':
    'Verifica la firma lato server con l’algoritmo atteso, poi valida iss, aud e scadenza.',
  'sim.jwt.algNone.title': 'Algoritmo “none”',
  'sim.jwt.algNone.observe':
    'L’header dichiara alg: none e non è presente alcuna firma.',
  'sim.jwt.algNone.meaning':
    'È il classico tentativo di bypass: un server che accetta “none” si fida di un token non firmato.',
  'sim.jwt.algNone.cannot':
    'Non prova che il server reale sia vulnerabile: dipende da come verifica il token.',
  'sim.jwt.algNone.action':
    'Rifiuta “none” lato server con una allowlist di algoritmi; non dedurre l’algoritmo dal token.',
  'sim.jwt.expired.title': 'Token scaduto',
  'sim.jwt.expired.observe': 'Il claim exp è nel passato (2001).',
  'sim.jwt.expired.meaning': 'In base a exp il token risulterebbe scaduto.',
  'sim.jwt.expired.cannot':
    'Non puoi concludere che venga rifiutato: tolleranza di clock, policy e verifica reale sono qui ignote.',
  'sim.jwt.expired.action':
    'Controlla la gestione di exp/nbf lato server e la tolleranza di clock; verifica con la chiave.',

  'sim.cookie.label': 'Flag di un cookie',
  'sim.cookie.intro':
    'Leggi gli attributi di sicurezza di un header Set-Cookie sintetico.',
  'sim.cookie.hardened.title': 'Cookie di sessione irrobustito',
  'sim.cookie.hardened.observe':
    'Prefisso __Host-, con Secure, HttpOnly e SameSite=Strict presenti.',
  'sim.cookie.hardened.meaning':
    'I flag di sicurezza principali ci sono: niente accesso da JavaScript, solo HTTPS, nessun invio cross-site.',
  'sim.cookie.hardened.cannot':
    'Non prova che la sessione sia sicura: il valore potrebbe essere prevedibile o la scadenza errata.',
  'sim.cookie.hardened.action':
    'Verifica che il valore sia casuale e abbastanza lungo e che la scadenza sia adeguata.',
  'sim.cookie.insecure.title': 'Cookie senza flag',
  'sim.cookie.insecure.observe': 'Mancano HttpOnly, Secure e SameSite.',
  'sim.cookie.insecure.meaning':
    'Il cookie è leggibile da JavaScript, inviabile in chiaro e in richieste cross-site.',
  'sim.cookie.insecure.cannot':
    'Non prova un furto in atto: indica una configurazione a rischio, non un exploit.',
  'sim.cookie.insecure.action':
    'Aggiungi HttpOnly, Secure e SameSite (Lax/Strict) ai cookie sensibili.',
  'sim.cookie.samesiteNone.title': 'SameSite=None',
  'sim.cookie.samesiteNone.observe':
    'SameSite=None con Secure, sul dominio app.example.',
  'sim.cookie.samesiteNone.meaning':
    'Il cookie viaggia anche cross-site: scelta legittima per alcuni flussi, ma amplia la superficie CSRF.',
  'sim.cookie.samesiteNone.cannot':
    'Non puoi dire se è un errore: dipende dal fatto che il flusso cross-site serva davvero.',
  'sim.cookie.samesiteNone.action':
    'Conferma che il caso d’uso richieda None; altrimenti usa Lax e proteggi con token anti-CSRF.',

  'sim.csp.label': 'Analisi di una CSP',
  'sim.csp.intro':
    'Valuta le direttive di una Content-Security-Policy sintetica.',
  'sim.csp.strict.title': 'Policy restrittiva',
  'sim.csp.strict.observe':
    "default-src 'self', object-src 'none', base-uri 'none'.",
  'sim.csp.strict.meaning':
    'Base solida: niente plugin, base-uri bloccata, sorgenti ristrette all’origine.',
  'sim.csp.strict.cannot':
    'Non prova l’assenza di XSS: la CSP è una difesa aggiuntiva, non sostituisce l’output encoding.',
  'sim.csp.strict.action':
    'Mantieni l’encoding contestuale e, per gli script, usa nonce o hash invece di sorgenti ampie.',
  'sim.csp.unsafeInline.title': 'script-src con unsafe-inline',
  'sim.csp.unsafeInline.observe':
    "La direttiva script-src include 'unsafe-inline'.",
  'sim.csp.unsafeInline.meaning':
    'Gli script inline sono permessi: la CSP non ferma l’XSS inline.',
  'sim.csp.unsafeInline.cannot':
    'Non prova che il sito sia sfruttabile: serve comunque un punto di iniezione.',
  'sim.csp.unsafeInline.action':
    'Rimuovi unsafe-inline e adotta nonce o hash per gli script legittimi.',
  'sim.csp.wildcardImg.title': 'img-src con jolly',
  'sim.csp.wildcardImg.observe': 'img-src *: immagini da qualsiasi origine.',
  'sim.csp.wildcardImg.meaning':
    'Spesso accettabile, ma può diventare un canale di tracciamento o esfiltrazione via URL di immagini.',
  'sim.csp.wildcardImg.cannot':
    'Non puoi dire se è un problema: dipende dai dati che possono finire negli URL delle immagini.',
  'sim.csp.wildcardImg.action':
    'Restringi img-src alle origini necessarie se gli URL possono includere dati sensibili.',

  'sim.cors.label': 'Decisione CORS',
  'sim.cors.intro':
    'Valuta header CORS sintetici e capisci se il browser condivide la risposta cross-origin.',
  'sim.cors.allowlist.title': 'Origine in allowlist con credenziali',
  'sim.cors.allowlist.observe':
    'Access-Control-Allow-Origin su un’origine specifica, Access-Control-Allow-Credentials: true e Vary: Origin.',
  'sim.cors.allowlist.meaning':
    'Schema corretto: una sola origine autorizzata, credenziali condivise solo con essa e Vary: Origin per non confondere le cache.',
  'sim.cors.allowlist.cannot':
    'Da un solo scambio non vedi l’intera allowlist: non sai se altre origini sono gestite con lo stesso rigore.',
  'sim.cors.allowlist.action':
    'Mantieni l’allowlist esplicita lato server e verifica che ogni origine ammessa sia intenzionale.',
  'sim.cors.reflect.title': 'Origine riflessa con credenziali',
  'sim.cors.reflect.observe':
    'L’header Access-Control-Allow-Origin ripete esattamente l’Origin della richiesta, con Access-Control-Allow-Credentials: true.',
  'sim.cors.reflect.meaning':
    'Riflessione cieca: qualunque sito può leggere risposte autenticate, perché la propria origine viene sempre autorizzata.',
  'sim.cors.reflect.cannot':
    'Non prova ancora un furto di dati avvenuto: prova che la configurazione lo renderebbe possibile.',
  'sim.cors.reflect.action':
    'Sostituisci la riflessione con un’allowlist esplicita; non condividere mai le credenziali con un’origine riflessa.',
  'sim.cors.wildcard.title': 'Jolly senza credenziali',
  'sim.cors.wildcard.observe':
    'Access-Control-Allow-Origin: * senza Access-Control-Allow-Credentials.',
  'sim.cors.wildcard.meaning':
    'Chiunque può leggere la risposta, ma senza credenziali: spesso accettabile per dati pubblici.',
  'sim.cors.wildcard.cannot':
    'Non puoi dire se è un problema: dipende dalla sensibilità dei dati esposti da questo endpoint.',
  'sim.cors.wildcard.action':
    'Conferma che l’endpoint serva solo dati pubblici; se no, passa a un’allowlist di origini.',

  'sim.encoding.label': 'Catene di codifica',
  'sim.encoding.intro':
    'Decodifica stringhe e capisci che la codifica non è protezione.',
  'sim.encoding.base64Benign.title': 'Base64 di testo benigno',
  'sim.encoding.base64Benign.observe':
    'La decodifica restituisce “ciao da Hexsmith”.',
  'sim.encoding.base64Benign.meaning':
    'Era solo una rappresentazione: Base64 è codifica reversibile, non cifratura.',
  'sim.encoding.base64Benign.cannot':
    'Non prova nulla sulla sicurezza: chiunque può decodificare lo stesso valore.',
  'sim.encoding.base64Benign.action':
    'Non usare Base64 per proteggere segreti; valida comunque i dati decodificati.',
  'sim.encoding.doubleUrl.title': 'Doppio URL-encoding',
  'sim.encoding.doubleUrl.observe':
    'Due decodifiche trasformano l’input in ../../etc/passwd.',
  'sim.encoding.doubleUrl.meaning':
    'Mostra un bypass da doppio decode: proxy e backend possono decodificare un numero diverso di volte.',
  'sim.encoding.doubleUrl.cannot':
    'Non prova una vulnerabilità: qui è solo una stringa, non un accesso a file reale.',
  'sim.encoding.doubleUrl.action':
    'Decodifica una sola volta in un punto definito e valida la forma canonica prima dei controlli.',
  'sim.encoding.hexAmbiguous.title': 'Hex che sembra testo',
  'sim.encoding.hexAmbiguous.observe':
    'La decodifica esadecimale dà i caratteri stampabili “deadbeef”.',
  'sim.encoding.hexAmbiguous.meaning':
    'I byte coincidono con una parola ASCII: potrebbe essere testo o un marcatore binario.',
  'sim.encoding.hexAmbiguous.cannot':
    'Non puoi dedurre il significato senza contesto: formato e intento non derivano dalla sola stringa.',
  'sim.encoding.hexAmbiguous.action':
    'Verifica l’origine e il formato atteso del dato prima di interpretarlo.',
};

const en: Catalog = {
  'sim.hashing.label': 'Data integrity',
  'sim.hashing.intro': 'Compare synthetic document digests.',
  'sim.hashing.baseline.title': 'Trusted reference',
  'sim.hashing.baseline.observe': 'SHA-256 produces a digest.',
  'sim.hashing.baseline.meaning':
    'You can compare it against an authenticated reference.',
  'sim.hashing.baseline.cannot': 'The digest alone does not prove origin.',
  'sim.hashing.baseline.action': 'Check reference provenance.',
  'sim.hashing.legacy.title': 'Legacy check',
  'sim.hashing.legacy.observe': 'MD5 produces a shorter digest.',
  'sim.hashing.legacy.meaning': 'MD5 lacks adequate collision resistance.',
  'sim.hashing.legacy.cannot': 'No collision has been observed.',
  'sim.hashing.legacy.action': 'Migrate to an appropriate algorithm.',
  'sim.hashing.untrusted.title': 'Unverified reference',
  'sim.hashing.untrusted.observe': 'SHA-256 computes the document digest.',
  'sim.hashing.untrusted.meaning':
    'Without a trusted reference integrity cannot be established.',
  'sim.hashing.untrusted.cannot':
    'You cannot conclude the document was altered.',
  'sim.hashing.untrusted.action': 'Request an authenticated manifest.',
  'sim.http.label': 'HTTP request',
  'sim.http.intro': 'Compare three synthetic requests.',
  'sim.http.normal.title': 'Single Host',
  'sim.http.normal.observe': 'One Host in the report.',
  'sim.http.normal.meaning': 'The declared destination is unambiguous.',
  'sim.http.normal.cannot': 'It does not prove authentication.',
  'sim.http.normal.action': 'Check expected configuration.',
  'sim.http.duplicate.title': 'Duplicate Host',
  'sim.http.duplicate.observe': 'The report flags duplicate Host.',
  'sim.http.duplicate.meaning': 'The HTTP/1.1 request is invalid.',
  'sim.http.duplicate.cannot': 'It does not prove a successful attack.',
  'sim.http.duplicate.action': 'Reject the ambiguous request.',
  'sim.http.missing.title': 'Missing Host',
  'sim.http.missing.observe': 'The report flags missing Host.',
  'sim.http.missing.meaning': 'The request is incomplete for HTTP/1.1.',
  'sim.http.missing.cannot': 'The reason is unknown.',
  'sim.http.missing.action': 'Check the original capture.',
  'hmac.enterKey': 'Enter a key to compute the authentication code.',
  'intro.lead':
    'Decode, transform and understand web strings and tokens — all in your browser. Every technique comes with a plain explanation and its defense.',
  'intro.local.title': 'Fully local',
  'intro.local.desc':
    'Input, tokens and keys stay in your browser: nothing is sent to a server.',
  'intro.defense.title': 'Attack ⇄ Defense',
  'intro.defense.desc':
    'Every transformation shows what it is for, what it does not prove and how to defend.',
  'intro.beginner.title': 'Beginner-friendly',
  'intro.beginner.desc':
    'Guided mode, ready-made examples and the “Suggest” wizard.',
  'intro.cta': 'Manual',
  'app.inputLabel': 'Input',
  'app.inputPlaceholder': 'Paste or type the text to transform…',
  'app.outputLabel': 'Output',
  'app.operationLabel': 'Operation',
  'app.copy': 'Copy',
  'app.copied': 'Copied',
  'app.clear': 'Clear',
  'app.emptyInput': 'Enter some input to see the result.',
  'byte.compare.title': 'Byte comparison',
  'byte.compare.count': '{before} → {after} bytes',
  'byte.compare.hint':
    'Preview of the first 16 bytes in hexadecimal: positional comparison, not semantic changes. The full result remains above.',
  'byte.compare.changed': '≠ different bytes',
  'byte.compare.missing': '— missing byte',
  'byte.compare.position': 'Position {n}: {before} → {after}',
  'byte.compare.raw': 'Raw bytes',
  'manual.flow.http.title': 'Anatomy of an HTTP exchange',
  'manual.flow.http.request.label': 'Request',
  'manual.flow.http.request.detail':
    'Method, destination and headers are request evidence; they do not prove that the server performed the action.',
  'manual.flow.http.policy.label': 'Controls',
  'manual.flow.http.policy.detail':
    'An intermediate control can allow, log or block. Server processing and authorization remain separate checks.',
  'manual.flow.http.response.label': 'Response',
  'manual.flow.http.response.detail':
    'Status and headers describe the HTTP result. They alone cannot attest that data is correct, complete or authorized.',
  'manual.flow.encoding.title': 'From text to representation',
  'manual.flow.encoding.text.label': 'Text',
  'manual.flow.encoding.text.detail':
    'Characters are textual concepts: identify the character encoding before processing content.',
  'manual.flow.encoding.bytes.label': 'Bytes (UTF-8)',
  'manual.flow.encoding.bytes.detail':
    'UTF-8 encodes each character as one or more bytes. Character count does not necessarily equal byte count.',
  'manual.flow.encoding.format.label': 'Format (Base64/hex)',
  'manual.flow.encoding.format.detail':
    'Base64 and hexadecimal representations convert bytes into reversible text: they provide neither encryption nor authenticity.',
  'manual.flow.jwt.title': 'Read and validate a JWT',
  'manual.flow.jwt.decode.label': 'Decode',
  'manual.flow.jwt.decode.detail':
    'Decodable headers and payload are claimed data; readable content is not proof of authenticity.',
  'manual.flow.jwt.verify.label': 'Signature',
  'manual.flow.jwt.verify.detail':
    'Verify the signature in an authorized environment with trusted algorithms and keys; decoding does not verify it.',
  'manual.flow.jwt.claims.label': 'Claims and policy',
  'manual.flow.jwt.claims.detail':
    'A valid signature is not sufficient: check issuer, audience, expiration and authorization against application policy.',
  'manual.flow.cookie.title': 'A cookie’s lifecycle',
  'manual.flow.cookie.set.label': 'Set-Cookie',
  'manual.flow.cookie.set.detail':
    'The server returns a name, value and attributes. The browser evaluates domain, path, expiration and attribute constraints before accepting the cookie.',
  'manual.flow.cookie.store.label': 'Storage',
  'manual.flow.cookie.store.detail':
    'HttpOnly limits script access; Secure restricts unencrypted transmission. Attributes do not certify server-side session validity.',
  'manual.flow.cookie.send.label': 'Subsequent request',
  'manual.flow.cookie.send.detail':
    'The browser decides whether to attach the cookie based on request conditions and SameSite; the server must still verify the session and authorization.',
  'manual.flow.csp.title': 'A browser’s CSP decision',
  'manual.flow.csp.policy.label': 'CSP policy',
  'manual.flow.csp.policy.detail':
    'The HTTP response can declare permitted origins and rules for resource categories. A Report-Only policy reports violations without blocking them.',
  'manual.flow.csp.resource.label': 'Requested resource',
  'manual.flow.csp.resource.detail':
    'The browser considers relevant directives, resource type and origin or explicit authorization such as a script nonce or hash.',
  'manual.flow.csp.decision.label': 'Enforcement',
  'manual.flow.csp.decision.detail':
    'An enforced policy may block a disallowed resource. This does not replace correct data handling and output escaping in the application.',
  'manual.flow.cors.title': 'Reading a cross-origin response',
  'manual.flow.cors.origin.label': 'Origin',
  'manual.flow.cors.origin.detail':
    'The browser identifies the origin initiating a request. Some requests require a preflight check first.',
  'manual.flow.cors.headers.label': 'CORS response',
  'manual.flow.cors.headers.detail':
    'The server declares permitted origins and conditions using CORS headers; any required preflight must also succeed.',
  'manual.flow.cors.read.label': 'Client code access',
  'manual.flow.cors.read.detail':
    'The browser decides whether code may read the response. A CORS block does not necessarily mean the server did not receive or process the request.',
  'manual.flow.hashing.title': 'From data to an integrity check',
  'manual.flow.hashing.input.label': 'Input data',
  'manual.flow.hashing.input.detail':
    'A hash operates on precise bytes. Even a change in whitespace or encoding can change the digest.',
  'manual.flow.hashing.digest.label': 'Digest calculation',
  'manual.flow.hashing.digest.detail':
    'The algorithm produces a fixed-length value; this is not encryption and does not recover the original input.',
  'manual.flow.hashing.compare.label': 'Comparison',
  'manual.flow.hashing.compare.detail':
    'Compare digests made with the same algorithm and consistent input against a trusted reference. A match alone does not demonstrate authenticity.',
  'app.compute.pending': 'Computing',
  'app.compute.ready': 'Result available',
  'app.compute.error': 'Calculation error',
  'app.compute.idle': 'Waiting for input',
  'app.compute.skipped': 'Step not executed',
  'app.bytes': '{n} bytes',
  'app.chars': '{n} characters',
  'app.binaryNote': 'binary output, shown in hexadecimal',
  'lang.switch': 'Language',
  'scroll.top': 'Back to top',
  'scroll.bottom': 'Jump to bottom',
  'app.builtBy': 'Built by Chiara Berti',
  'app.footerDisclaimer':
    'Inert payloads, for authorized testing, CTF and study. Unauthorized use is illegal and the user’s responsibility.',

  'tab.transform': 'Transform',
  'tab.compose': 'Compose',
  'recipe.empty': 'Add a step to compose a transformation.',
  'recipe.addStep': 'Add',
  'recipe.step': 'Step {n}',
  'recipe.remove': 'Remove step',
  'recipe.moveUp': 'Move up',
  'recipe.moveDown': 'Move down',
  'recipe.undo': 'Undo',
  'recipe.redo': 'Redo',
  'recipe.result': 'Result',
  'recipe.finalOutput': 'Final output',
  'recipe.share': 'Link',
  'recipe.linkCopied': 'Link copied',
  'recipe.shareTooLong':
    'Recipe too long for a shareable link: use Export JSON.',
  'recipe.export': 'Export',
  'recipe.import': 'Import',
  'recipe.importLabel': 'Import JSON',
  'recipe.importPlaceholder':
    'Paste the recipe JSON here (Hexsmith or CyberChef)…',
  'recipe.load': 'Load',
  'recipe.loadedFromUrl': 'Recipe loaded from the shared link.',
  'recipe.cyberChefOk': 'CyberChef recipe imported.',
  'recipe.cyberChefSkipped':
    'CyberChef recipe imported. Unsupported operations skipped: {ops}.',
  'recipe.cyberChefEmpty': 'No supported CyberChef operation. Skipped: {ops}.',
  'recipe.err.corrupt': 'Corrupt link or JSON.',
  'recipe.err.invalid': 'Invalid recipe.',
  'recipe.err.unknown-op': 'The recipe uses an unknown operation: rejected.',
  'recipe.err.too-large': 'Recipe too large: rejected.',

  // --- report (analyze family): localized phrases ---
  'report.common.present': 'present',
  'report.common.missing': 'missing',
  'report.cookie.name': 'name',
  'report.cookie.value': 'value',
  'report.csp.ignored': 'ignored',
  'report.csp.ignoredWith': 'ignored: {sources}',
  'report.csp.noSources': '(no sources)',
  'report.csp.missingRecommendNone': "missing (recommended 'none')",
  'report.jwt.claimExpired': '{raw} — {date} (expired)',
  'report.jwt.sigPresent': 'present (not verified)',
  'report.jwt.sigAbsent': 'absent',
  'report.http.method': 'method',
  'report.http.target': 'target',
  'report.http.version': 'version',
  'report.http.hostMissing': 'missing (HTTP/1.1 requires Host)',
  'report.http.hostDuplicate': 'duplicate (routing ambiguity)',
  'report.http.clTe':
    'Content-Length and Transfer-Encoding together: ambiguous interpretation (request smuggling)',

  // --- auto-detect ("Magic") ---
  'detect.title': 'Decoding suggestions',
  'detect.suggest': 'You may want to decode with:',
  'detect.reason.jwt':
    'Three Base64URL segments with a JSON header: looks like a JWT.',
  'detect.reason.url':
    'Contains %XX sequences: looks like percent-encoding (URL).',
  'detect.reason.html':
    'Contains &name;/&#NN; entities: looks like HTML-entity text.',
  'detect.reason.unicode':
    'Contains \\uXXXX sequences: looks like Unicode escape.',
  'detect.reason.hex': 'Only hex digits, even length: could be hex.',
  'detect.reason.base64':
    'Base64 alphabet and length a multiple of 4: could be Base64.',

  // --- "request interpretation" diagram (UX-01) ---
  'diagram.reqint.title': 'Request interpretation',
  'diagram.reqint.desc':
    'Top-to-bottom flow: incoming request, proxy that parses and forwards, application that reads method and path, checks on the path actually served.',
  'diagram.reqint.caption':
    'A proxy may rewrite the path (e.g. /help → /guida): proxy and application can see different resources. Make sure access checks apply to the resource actually served.',
  'diagram.reqint.node.request': 'Incoming request',
  'diagram.reqint.node.proxy': 'Proxy: parses and forwards',
  'diagram.reqint.node.app': 'App: method and path',
  'diagram.reqint.node.served': 'Checks on the served path',

  'tab.context': 'XSS context',
  'xss.title': 'Understand an XSS context',
  'xss.intro':
    'Choose where your input is reflected: Hexsmith shows pertinent inert payloads, the prerequisites and the contextual defense.',
  'xss.pickContext': 'Reflection context',
  'xss.payloads': 'Didactic payloads (inert)',
  'xss.prereqLabel': 'Prerequisites',
  'xss.copy': 'Copy',

  'mode.label': 'Mode',
  'mode.guided': 'Guided',
  'mode.expert': 'Expert',
  'help.open': 'Help',
  'wizard.open': 'Suggest',
  'wizard.title': 'I don’t know what I need',
  'wizard.q1': 'Where is your input reflected?',
  'wizard.hint':
    'Pick the context: I’ll take you to the inert examples and the right defense.',
  'wizard.close': 'Close',
  'onboarding.title.1': 'Welcome to Hexsmith',
  'onboarding.body.1':
    'Transform a string and, for each step, see what it does, where it is relevant, what it does not prove and how to defend.',
  'onboarding.title.2': 'Compose and share',
  'onboarding.body.2':
    'Chain operations into a recipe, with intermediate results and undo/redo. Share via link: only operations and parameters, never input or secrets.',
  'onboarding.title.3': 'Privacy and security',
  'onboarding.body.3':
    'Everything runs in the browser: input and keys never leave the device. Payloads are inert and didactic: they do not prove a vulnerability.',
  'onboarding.step': '{n} / {total}',
  'onboarding.next': 'Next',
  'onboarding.back': 'Back',
  'onboarding.done': 'Start',
  'onboarding.skip': 'Skip',
  'guide.transform':
    'Pick an operation and watch the output and defense change in real time.',
  'guide.compose':
    'Add steps to chain transformations; each one shows its own result.',
  'guide.context': 'Not sure where to start? Use “Suggest”.',
  'guide.payloads':
    'Pick an attack family: inert payloads on the left, defense below.',

  'xss.html-body.label': 'HTML body',
  'xss.html-body.description':
    'The input ends up between tags, in the page body.',
  'xss.html-body.prereq':
    'Output not encoded as HTML and no CSP blocking inline scripts.',
  'defense.xss.html-body.what':
    'The browser interprets the input as markup: a <script> or an event handler runs.',
  'defense.xss.html-body.where':
    'Values reflected in the HTML body without escaping (comments, messages, searches).',
  'defense.xss.html-body.notProve':
    'The payload is inert (alerts the domain): it shows the context, not real impact.',
  'defense.xss.html-body.defense':
    'Contextual HTML encoding at the output point (React/Blade/Twig/Go). CSP is an additional defense, not a substitute for encoding.',

  'xss.attribute.label': 'HTML attribute',
  'xss.attribute.description':
    'The input ends up in an attribute value (e.g. value="…").',
  'xss.attribute.prereq':
    'Unquoted attribute, or input that can close the quotes.',
  'defense.xss.attribute.what':
    'Breaking out of the value (with " or >) injects a new attribute/handler or a tag.',
  'defense.xss.attribute.where':
    'Attribute values built from input: value, title, alt, href.',
  'defense.xss.attribute.notProve':
    'Inert: it shows how the context breaks, not an exploit.',
  'defense.xss.attribute.defense':
    'Always quote attributes and apply attribute-encoding; never build attributes by concatenation.',

  'xss.js-string.label': 'JavaScript string',
  'xss.js-string.description':
    'The input ends up inside a string in an inline <script>.',
  'xss.js-string.prereq':
    'Input placed in JS without escaping, with the ability to close the string.',
  'defense.xss.js-string.what':
    'Closing the string (with \' or ") and adding ; runs arbitrary JS.',
  'defense.xss.js-string.where':
    'Templates that interpolate input into inline JavaScript.',
  'defense.xss.js-string.notProve':
    'Inert: it highlights the JS context, not impact.',
  'defense.xss.js-string.defense':
    'Do not build JS from input: pass data via JSON.stringify or a data attribute and read it from the DOM; CSP without unsafe-inline.',

  'xss.url.label': 'URL / href',
  'xss.url.description': 'The input becomes a URL (e.g. href, src).',
  'xss.url.prereq': 'URL scheme not validated (accepts javascript:).',
  'defense.xss.url.what': 'A javascript: scheme in href runs code on click.',
  'defense.xss.url.where': 'Links and redirects built from input.',
  'defense.xss.url.notProve':
    'Inert: it shows the dangerous scheme, not an attack.',
  'defense.xss.url.defense':
    'Allowlist schemes (http/https/mailto); reject javascript:/data: where not needed; validate and normalize the URL.',

  'xss.svg.label': 'SVG',
  'xss.svg.description':
    'The input ends up in an SVG context (inline or loaded).',
  'xss.svg.prereq':
    'SVG rendered inline or unsanitized, with event handlers allowed.',
  'defense.xss.svg.what':
    'SVG elements run JS via handlers (onload) even without <script>.',
  'defense.xss.svg.where':
    'Uploading/previewing SVG, icons or charts built from input.',
  'defense.xss.svg.notProve': 'Inert: it shows the SVG vector, not impact.',
  'defense.xss.svg.defense':
    'Sanitize the SVG with DOMPurify (SVG profile) removing handlers; serve it as an image, not inline in the DOM.',

  'tab.payloads': 'Payloads',
  'payloads.title': 'Payload packs',
  'payloads.intro':
    'Attack families with inert payloads and their defense. The examples are didactic: they do not prove a vulnerability.',
  'payloads.pick': 'Family',
  'payloads.list': 'Inert payloads',
  'payloads.copy': 'Copy',

  'tab.playground': 'Playground',
  'playground.title': 'Defense Playground',
  'playground.intro':
    'Paste a payload and run it through a defense: see whether an executable vector survives. The output is text only and is never executed.',
  'playground.inputLabel': 'Payload',
  'playground.mode': 'Defense',
  'playground.mode.none': 'No defense',
  'playground.mode.purify-default': 'DOMPurify (default)',
  'playground.mode.purify-strict': 'DOMPurify (strict)',
  'playground.mode.escape': 'HTML escape',
  'playground.output': 'Sanitized output',
  'playground.survives': 'Executable vector survived',
  'playground.neutralized': 'Neutralized: no executable vector',
  'playground.note':
    'A “neutralized” result here is not a universal guarantee: it depends on configuration and rendering context.',
  'guide.playground': 'Try a defense on a payload and watch what remains.',

  'tab.regex': 'Regex',
  'regex.intro':
    'Test a regular expression in an isolated worker: a catastrophic pattern does not freeze the UI.',
  'regex.pattern': 'Pattern',
  'regex.flags': 'Flags',
  'regex.flag.g': 'g (global)',
  'regex.flag.i': 'i (ignore case)',
  'regex.flag.m': 'm (multiline)',
  'regex.flag.s': 's (dotall)',
  'regex.testString': 'Test string',
  'regex.results': 'Results',
  'regex.matches': '{n} matches',
  'regex.noMatch': 'No match.',
  'regex.timeout':
    'Timeout: pattern too expensive (possible ReDoS). The worker was terminated to protect the UI.',
  'regex.invalid': 'Invalid pattern',
  'regex.tooLarge': 'Input exceeds the limit of {max} characters.',
  'defense.regex.what':
    'Matches a pattern against text and returns matches and captured groups.',
  'defense.regex.where':
    'Input validation, parsing, routing, filters — anywhere regex runs on untrusted data.',
  'defense.regex.notProve':
    'A match does not validate security: patterns with nested backtracking can blow up (ReDoS) on crafted input.',
  'defense.regex.defense':
    'Avoid nested/ambiguous quantifiers; use anchors and specific classes; enforce length limits and timeouts; consider linear engines (RE2) server-side.',
  'guide.regex':
    'Write a pattern and a string: matches appear below, safely inside a worker.',

  'pack.sqli.label': 'SQL injection',
  'pack.sqli.description': 'Input that alters a SQL query.',
  'defense.pack.sqli.what':
    'Breaks the query syntax (quotes, OR, UNION, comments) to alter its logic.',
  'defense.pack.sqli.where':
    'Queries built by concatenating input: login, search, filters, ordering.',
  'defense.pack.sqli.notProve':
    'The probes (OR 1=1, UNION NULL) show injection, they do not extract data: inert.',
  'defense.pack.sqli.defense':
    'Always use parameterized/prepared statements; allowlist identifiers (columns/ORDER BY); least-privilege DB. Never concatenate input.',

  'pack.ssti.label': 'SSTI (templates)',
  'pack.ssti.description': 'Input evaluated by a server-side template engine.',
  'defense.pack.ssti.what':
    'The input is evaluated by the template engine: {{7*7}} becomes 49.',
  'defense.pack.ssti.where':
    'Templates interpolating untrusted input (Jinja2, Twig, Freemarker, ERB).',
  'defense.pack.ssti.notProve':
    'The probes only compute 7*7: they show evaluation, not code execution.',
  'defense.pack.ssti.defense':
    'Do not pass input as a template; use static templates with a data context. Sandbox the engine and keep logic out of templates.',

  'pack.lfi.label': 'LFI / Path traversal',
  'pack.lfi.description':
    'Input that climbs the filesystem to include or read files.',
  'defense.pack.lfi.what':
    '../ sequences (also encoded) climb directories to reach files outside the root.',
  'defense.pack.lfi.where':
    'Parameters naming a file or path: include, download, template, language.',
  'defense.pack.lfi.notProve':
    'Reading /etc/passwd is the classic probe: here it is just a string, not real access.',
  'defense.pack.lfi.defense':
    'Allowlist files/IDs; resolve the canonical path and verify it stays within the allowed root; no paths from input.',

  'pack.cmd-injection.label': 'Command injection',
  'pack.cmd-injection.description':
    'Input that injects commands into the shell.',
  'defense.pack.cmd-injection.what':
    'Shell metacharacters (; | $() ` &&) append commands to the intended one.',
  'defense.pack.cmd-injection.where':
    'System-command calls built from input: ping, conversions, archives.',
  'defense.pack.cmd-injection.notProve':
    'The shown commands (id/whoami) are benign: they show injection, they harm nothing.',
  'defense.pack.cmd-injection.defense':
    'Avoid the shell: use APIs with separate arguments (execFile) and an allowlist; never pass input to a shell.',

  'pack.ssrf.label': 'SSRF',
  'pack.ssrf.description':
    'Input that makes the server issue requests to internal resources.',
  'defense.pack.ssrf.what':
    'A user-supplied URL makes the server request internal hosts or cloud metadata.',
  'defense.pack.ssrf.where':
    'Functions that fetch supplied URLs: webhooks, previews, imports, proxies.',
  'defense.pack.ssrf.notProve':
    'The URLs (127.0.0.1, 169.254.169.254) are probes: no request is made here.',
  'defense.pack.ssrf.defense':
    'Allowlist hosts and schemes; resolve and block private/link-local IPs; disable redirects; use a dedicated egress proxy.',

  'pack.open-redirect.label': 'Open redirect',
  'pack.open-redirect.description': 'Input used as a redirect destination.',
  'defense.pack.open-redirect.what':
    'The input becomes a redirect destination, taking the user to an external domain.',
  'defense.pack.open-redirect.where':
    'returnUrl/next/redirect parameters after login or actions.',
  'defense.pack.open-redirect.notProve':
    'The destinations use example domains: they show the vector, not a real attack.',
  'defense.pack.open-redirect.defense':
    'Allowlist relative destinations or known hosts; do not redirect to absolute URLs from input; validate scheme and host.',

  'cat.encode': 'Encode / decode',
  'cat.hash': 'Hashing',
  'cat.analyze': 'Analysis',
  'cat.generate': 'Generation',

  'defense.title': 'Context and defense',
  'defense.what': 'What it does',
  'defense.where': 'Where it is relevant',
  'defense.notProve': 'What it does not prove',
  'defense.defense': 'How to defend',
  'defense.refs': 'References',
  'defense.fix': 'Copy-paste fix',
  'defense.disclaimer':
    'A generated example is inert and didactic: it does not prove a vulnerability.',

  'op.base64-encode.label': 'Base64 — encode',
  'op.base64-encode.description':
    'Turns the input bytes into Base64 text (standard or URL-safe).',
  'op.base64-decode.label': 'Base64 — decode',
  'op.base64-decode.description':
    'Reads a Base64 string and returns the original bytes.',
  'op.param.urlSafe': 'URL-safe variant (−_ instead of +/)',

  'defense.base64-encode.what':
    'Represents arbitrary bytes as ASCII text. It is a reversible encoding, not encryption.',
  'defense.base64-encode.where':
    'Data URLs, JWTs, email attachments, parameters that must travel as text; obfuscating payloads to see how a filter interprets them.',
  'defense.base64-encode.notProve':
    'Seeing Base64 data implies no confidentiality or security: anyone can decode it.',
  'defense.base64-encode.defense':
    'Never use Base64 to protect secrets. For confidentiality, encrypt (e.g. AES-GCM) and manage keys. Prevent injection with contextual output encoding, not Base64.',

  'defense.base64-decode.what':
    'Decodes Base64/Base64URL into bytes. Invalid input raises an explicit error, never a silent result.',
  'defense.base64-decode.where':
    'Inspecting tokens, cookies, encoded payloads; the first step to understand obfuscated data.',
  'defense.base64-decode.notProve':
    'Decoding a value does not make it trusted: it is still untrusted input.',
  'defense.base64-decode.defense':
    'ALWAYS validate and canonicalize decoded data before use (double-encoding = filter bypass). Apply allowlists and size limits.',

  'op.param.double': 'Double encoding (two passes)',
  'op.param.spaced': 'Bytes separated by spaces',
  'op.param.hmacAlgorithm': 'Hash algorithm',
  'op.param.hmacKey': 'Key (secret, not shared in the link)',
  'op.hmac.label': 'HMAC',
  'op.hmac.description':
    'Authenticates the input bytes with a secret key and a SHA hash (hex).',
  'defense.hmac.what':
    'Computes a message authentication code (RFC 2104) over the input bytes using a secret key and the chosen SHA.',
  'defense.hmac.where':
    'Integrity and authenticity of messages, webhooks and tokens when sender and receiver share a key.',
  'defense.hmac.notProve':
    'An HMAC is only as good as its key and handling: a weak or exposed key voids the guarantee. The key stays in the browser and is never included in the link.',
  'defense.hmac.defense':
    'Use long random keys, constant-time comparison on the server, SHA-256+ and key rotation; never reuse one key across purposes.',

  'op.url-encode.label': 'URL-encode',
  'op.url-encode.description':
    'Percent-encodes text (UTF-8); optional double encoding.',
  'op.url-decode.label': 'URL-decode',
  'op.url-decode.description':
    'Reads percent-encoding; optional double decoding.',
  'op.html-encode.label': 'HTML entities — encode',
  'op.html-encode.description':
    'Escapes the characters that are significant in HTML (& < > " \').',
  'op.html-decode.label': 'HTML entities — decode',
  'op.html-decode.description': 'Resolves named and numeric entities.',
  'op.hex-encode.label': 'Hex — encode',
  'op.hex-encode.description':
    'Represents bytes in hexadecimal; optional spaced bytes.',
  'op.hex-decode.label': 'Hex — decode',
  'op.hex-decode.description':
    'Converts hexadecimal to bytes; tolerates spaces, requires even length.',
  'op.sha-256.label': 'SHA-256',
  'op.sha-256.description': 'SHA-256 digest of the input bytes (hex).',
  'op.md5.label': 'MD5',
  'op.md5.description':
    'MD5 digest of the input bytes (hex). Compatibility only: broken algorithm.',
  'defense.md5.what':
    'Computes a deterministic, one-way 128-bit digest of the input bytes (RFC 1321).',
  'defense.md5.where':
    'Legacy compatibility, non-security checksums, non-adversarial fingerprints.',
  'defense.md5.notProve':
    'MD5 is cryptographically broken: practical collisions exist. A matching digest does not prove integrity against an adversary.',
  'defense.md5.defense':
    'Do not use MD5 for signatures, integrity or passwords. Prefer SHA-256+; for passwords use a slow salted KDF (argon2/bcrypt).',
  'op.sha-1.label': 'SHA-1',
  'op.sha-1.description':
    'SHA-1 digest of the input bytes (hex). Deprecated algorithm.',
  'op.sha-384.label': 'SHA-384',
  'op.sha-384.description': 'SHA-384 digest of the input bytes (hex).',
  'op.sha-512.label': 'SHA-512',
  'op.sha-512.description': 'SHA-512 digest of the input bytes (hex).',
  'defense.sha-1.what':
    'Computes a deterministic, one-way 160-bit digest of the input bytes.',
  'defense.sha-1.where':
    'Legacy integrity and fingerprints; compatibility with dated systems.',
  'defense.sha-1.notProve':
    'SHA-1 is collision-weak: do not use it for signatures or integrity against an adversary.',
  'defense.sha-1.defense':
    'Use SHA-256 or stronger. For passwords use a slow salted KDF (argon2/bcrypt), never raw SHA.',
  'defense.sha-384.what':
    'Computes a deterministic, one-way 384-bit digest of the input bytes.',
  'defense.sha-384.where':
    'Integrity, fingerprints, digest comparison; not for encryption.',
  'defense.sha-384.notProve':
    'Hashing is not encryption, nor on its own password security.',
  'defense.sha-384.defense':
    'For passwords use a slow salted KDF (argon2/bcrypt/scrypt). Compare digests in constant time.',
  'defense.sha-512.what':
    'Computes a deterministic, one-way 512-bit digest of the input bytes.',
  'defense.sha-512.where':
    'Integrity, fingerprints, digest comparison; not for encryption.',
  'defense.sha-512.notProve':
    'Hashing is not encryption, nor on its own password security.',
  'defense.sha-512.defense':
    'For passwords use a slow salted KDF (argon2/bcrypt/scrypt). Compare digests in constant time.',

  'defense.url-encode.what':
    'Replaces URL-unsafe characters with %XX (UTF-8). Double encoding applies two passes.',
  'defense.url-encode.where':
    'Query strings, paths, parameters; double encoding helps understand bypasses when a reverse proxy and the backend decode a different number of times.',
  'defense.url-encode.notProve':
    'Encoding does not sanitize: a %XX value is the same data, only represented differently.',
  'defense.url-encode.defense':
    'Decode exactly once, at a defined point, then validate the canonical form. Normalize before security checks to avoid double-decode bypasses.',

  'defense.url-decode.what':
    'Converts %XX back to the original characters. Double decoding applies two passes.',
  'defense.url-decode.where':
    'Inspecting parameters, redirects and obfuscated payloads in URLs.',
  'defense.url-decode.notProve': 'The decoded value is still untrusted input.',
  'defense.url-decode.defense':
    'Canonicalize and validate after ONE controlled decode; reject input that needs unexpected multiple decodes.',

  'defense.html-encode.what':
    'Turns & < > " \' into their entities, neutralizing HTML syntax.',
  'defense.html-encode.where':
    'Output encoding in the HTML body/attribute context: the primary defense against reflected and stored XSS.',
  'defense.html-encode.notProve':
    'It is not enough in every context: JS, URL and CSS need different encodings; CSP is an additional defense, not a substitute.',
  'defense.html-encode.defense':
    'Apply contextual encoding at the output point (React, Blade/Twig, Go templates); never build HTML by string concatenation.',

  'defense.html-decode.what':
    'Converts entities (&amp;, &#39;, &#x41;) back to the original characters.',
  'defense.html-decode.where':
    'Understanding encoded payloads or comparing a link’s text with its destination.',
  'defense.html-decode.notProve':
    'Decoding does not imply the HTML is safe to render.',
  'defense.html-decode.defense':
    'Never insert untrusted HTML into the DOM; if required, sanitize with DOMPurify and show it as text (textContent).',

  'defense.hex-encode.what':
    'Converts each byte into two hexadecimal digits. A representation, not encryption.',
  'defense.hex-encode.where':
    'Binary dumps, byte-by-byte comparison, inspecting hashes and keys.',
  'defense.hex-encode.notProve':
    'Hex is reversible: it provides no confidentiality.',
  'defense.hex-encode.defense':
    'Never use hex as protection. For secrets, use encryption and constant-time comparison.',

  'defense.hex-decode.what': 'Reads pairs of hexadecimal digits as bytes.',
  'defense.hex-decode.where':
    'Rebuilding binary data from dumps, payloads or signatures.',
  'defense.hex-decode.notProve':
    'The resulting bytes are still untrusted input.',
  'defense.hex-decode.defense':
    'Validate length and alphabet; enforce size limits before processing the bytes.',

  'defense.sha-256.what':
    'Computes a deterministic, one-way 256-bit digest of the input bytes.',
  'defense.sha-256.where':
    'Integrity (digest comparison), deduplication, fingerprinting; not for encryption.',
  'defense.sha-256.notProve':
    'Hashing is not encryption, nor on its own password security: equal inputs give equal hashes.',
  'defense.sha-256.defense':
    'For passwords use a slow, salted KDF (argon2/bcrypt/scrypt), not raw SHA. Compare digests in constant time.',

  'op.jwt-inspect.label': 'JWT — inspect',
  'op.jwt-inspect.description':
    'Decodes a JWT header and claims (does NOT verify the signature).',
  'defense.jwt-inspect.what':
    'Decodes the Base64URL parts of the token and shows header and claims as a report. It verifies nothing.',
  'defense.jwt-inspect.where':
    'Inspecting session/access tokens: understanding alg, expiry, issuer, audience.',
  'defense.jwt-inspect.notProve':
    'Decoding is NOT verifying: a readable token may have an invalid signature, be expired or use alg:none.',
  'defense.jwt-inspect.defense':
    'Verify the signature server-side with an algorithm allowlist (never “none”), then validate exp/nbf/iss/aud. Do not trust claims before verification.',

  'op.cookie-inspect.label': 'Set-Cookie — inspect',
  'op.cookie-inspect.description':
    'Parses a Set-Cookie header and flags missing security attributes.',
  'defense.cookie-inspect.what':
    'Breaks down the cookie name, value and attributes and flags missing HttpOnly, Secure and SameSite.',
  'defense.cookie-inspect.where':
    'Reviewing HTTP responses: session cookies and tokens.',
  'defense.cookie-inspect.notProve':
    'The analysis is syntactic: a present flag does not guarantee a secure configuration in context.',
  'defense.cookie-inspect.defense':
    'For sensitive cookies set HttpOnly, Secure and SameSite (Lax/Strict); use the __Host- prefix and a short lifetime.',

  'op.csp-analyze.label': 'CSP — analyze',
  'op.csp-analyze.description':
    'Parses a Content-Security-Policy and flags common weaknesses.',
  'defense.csp-analyze.what':
    'Lists the directives and flags unsafe-inline/unsafe-eval, wildcard sources and missing default-src/object-src.',
  'defense.csp-analyze.where':
    'Reviewing response headers: hardening against XSS and injection.',
  'defense.csp-analyze.notProve':
    'CSP is an additional defense: a present policy does not replace contextual output encoding.',
  'defense.csp-analyze.defense':
    "Avoid unsafe-inline/unsafe-eval (use nonces or hashes), set default-src and object-src 'none', restrict sources and avoid wildcards.",

  'op.cors-analyze.label': 'CORS — analyze',
  'op.cors-analyze.description':
    'Analyze CORS headers (Origin and Access-Control-Allow-*) and the resulting browser decision.',
  'defense.cors-analyze.what':
    'Shows whether the response is shared cross-origin and flags origin reflection, the * wildcard, a null origin and a wildcard with credentials.',
  'defense.cors-analyze.where':
    'Review of response and preflight headers: cross-origin reads of authenticated data.',
  'defense.cors-analyze.notProve':
    'A single exchange cannot tell a correct allowlist from blind origin reflection: you need to see several origins.',
  'defense.cors-analyze.defense':
    'Use an explicit origin allowlist, never blind reflection; avoid the wildcard with credentials; add Vary: Origin and restrict methods and headers.',

  'report.cors.acaoMissing': 'no cross-origin sharing (same-origin only)',
  'report.cors.acaoWildcard': 'any origin may read the response',
  'report.cors.acaoNull':
    'null origin accepted (can be forced by sandboxed iframes or data URIs)',
  'report.cors.acaoReflect': 'origin reflected: {origin}',
  'report.cors.acacTrue': 'credentials shared (cookies, authorization headers)',
  'report.cors.acacFalse': 'credentials not shared',
  'report.cors.wildcardCredentials':
    'a wildcard with credentials is not honored by browsers',
  'report.cors.methodsWildcard': 'methods: any (wildcard)',
  'report.cors.headersWildcard': 'request headers: any (wildcard)',

  'http.flow.title': 'How the path changes between the client and the app',
  'http.flow.client': 'The client requests the /help page.',
  'http.flow.proxy':
    'The proxy rewrites /help to /guida and forwards the request.',
  'http.flow.app': 'The application receives /guida and selects the page.',
  'http.flow.check':
    'In an integration test, check which path each component sees and whether access checks protect the resource being served.',
  'op.http-inspect.label': 'HTTP request — inspect',
  'op.http-inspect.description':
    'Breaks a textual HTTP request down (method, target, version, headers) and flags interpretation ambiguities. No traffic is sent.',
  'defense.http-inspect.what':
    'Parses the request line and headers of a pasted request and flags a missing/duplicate Host and Content-Length together with Transfer-Encoding.',
  'defense.http-inspect.where':
    'Reviewing requests captured during authorised testing: understanding what the server or an upstream proxy actually sees.',
  'defense.http-inspect.notProve':
    'The analysis is syntactic and local: an ambiguous header does not prove real smuggling, which depends on the specific proxy/application chain.',
  'defense.http-inspect.defense':
    'Reject requests with a duplicate Host or with both Content-Length and Transfer-Encoding; normalise upstream and make sure proxy and application interpret the request the same way.',

  'op.param.all': 'Escape all characters (including ASCII)',
  'op.unicode-escape.label': 'Unicode escape',
  'op.unicode-escape.description':
    'Converts characters into \\uXXXX sequences (and \\u{…} for astral code points).',
  'op.unicode-unescape.label': 'Unicode unescape',
  'op.unicode-unescape.description':
    'Resolves \\uXXXX, \\u{…} and \\xXX into the original characters.',
  'defense.unicode-escape.what':
    'Represents characters as Unicode escape sequences; a reversible encoding, not encryption.',
  'defense.unicode-escape.where':
    'JavaScript strings, JSON, payload obfuscation to see how a filter interprets them.',
  'defense.unicode-escape.notProve':
    'Escaping does not sanitize: the decoded value is identical, only represented differently.',
  'defense.unicode-escape.defense':
    'Never use escaping as protection. Apply contextual output encoding and validate after decoding.',
  'defense.unicode-unescape.what':
    'Converts Unicode escape sequences back into the original characters.',
  'defense.unicode-unescape.where':
    'De-obfuscating payloads and inspecting encoded strings.',
  'defense.unicode-unescape.notProve':
    'The decoded value is still untrusted input.',
  'defense.unicode-unescape.defense':
    'Canonicalize and validate after decoding; apply allowlists and size limits.',

  'err.DECODE_FAILED': 'Decoding failed: invalid input.',
  'err.ENCODE_FAILED': 'Encoding failed.',
  'err.INPUT_TOO_LARGE': 'Input too large ({bytes} bytes, max {max}).',
  'err.OUTPUT_TOO_LARGE': 'Output too large ({bytes} bytes, max {max}).',
  'err.TIMEOUT': 'Operation stopped on timeout.',
  'err.ABORTED': 'Operation cancelled.',
  'err.INVALID_PARAMS': 'Invalid parameters: {issue}.',
  'err.UNSUPPORTED_INPUT_KIND':
    'Unsupported input kind (expected {expected}, got {got}).',
  'err.UNKNOWN_OPERATION': 'Unknown operation.',
  'err.INVALID_INPUT': 'Invalid input.',
  'err.MISSING_KEY': 'Enter a key to compute the HMAC.',
  'err.unknown': 'An unexpected error occurred.',

  // --- practical simulations ---
  'tab.simulations': 'Simulations',
  'guide.simulations':
    'Pick a scenario and a case: you try the real tool and the note explains what you can and cannot conclude.',
  'sim.title': 'Practical simulations',
  'sim.intro':
    'Realistic cases with synthetic data only. Try the tool, watch the real output and open the explanation: what it means and what you can NOT conclude.',
  'sim.scenario': 'Scenario',
  'sim.mode.title': 'Simulation mode',
  'sim.mode.demo': 'Demonstration',
  'sim.mode.mission': 'Mission',
  'sim.mission.intro':
    'Inspect the synthetic case with the tool. Run it, observe the evidence and classify it before reading the debrief.',
  'sim.mission.case': 'Case',
  'sim.mission.await': 'Run the case to obtain evidence.',
  'sim.mission.decide': 'Which classification is supported by the evidence?',
  'sim.mission.edited':
    'You changed the case: the output is real, but the preset verdict does not apply. Reset the case for guided review.',
  'sim.mission.check': 'Check classification',
  'sim.mission.match': 'Classification matches the case',
  'sim.mission.review': 'Review the evidence and limitations',
  'sim.filter.difficulty': 'Difficulty',
  'sim.filter.verdict': 'Case type',
  'sim.filter.all': 'All',
  'sim.difficulty.intro': 'Basic',
  'sim.difficulty.practitioner': 'Intermediate',
  'sim.difficulty.advanced': 'Advanced',
  'sim.verdict.correct': 'Correct',
  'sim.verdict.dangerous': 'Dangerous',
  'sim.verdict.ambiguous': 'Ambiguous',
  'sim.input': 'Synthetic data',
  'sim.output': 'Real output',
  'sim.explain': 'Explain',
  'sim.close': 'Close',
  'sim.empty': 'No case matches these filters.',
  'sim.simulatedNote':
    'Everything is simulated and local: payloads are not executed, links do not open, no network request is made. Outputs come from Hexsmith real operations on synthetic data.',
  'sim.observe': 'What you observe',
  'sim.meaning': 'What it means',
  'sim.cannot': 'What you can NOT conclude',
  'sim.action': 'Recommended action',
  'sim.bench': 'Test bench',
  'sim.presets': 'Preset cases',
  'sim.params': 'Parameters',
  'sim.noParams':
    'This tool has no parameters: edit the input and press “Run”.',
  'sim.command': 'Simulated command',
  'sim.termTitle': 'hexsmith · simulated shell',
  'sim.real.title': 'The same check with the real tool',
  'sim.real.intro':
    'The real command (sha256sum, md5sum, base64 -d, curl -i) runs here in an isolated virtual terminal: a single synthetic file without a trailing newline, or a synthetic server at case.example answering with the headers of the case. Run it and compare its output with the one above. “jwt decode” is a helper of the fake world: it decodes and does not verify the signature.',
  'sim.real.goal': 'Goal: run the real command on the case data (press Run).',
  'sim.real.goalDone':
    'Goal reached: the real command processed the case data.',
  'sim.real.cannot':
    'What you can NOT conclude: two tools giving the same result confirm the computation, not the provenance or trustworthiness of the data.',
  'sim.simTag': 'Simulation',
  'sim.commandHint':
    'Inert representation of the invocation: no command is run on the system.',
  'sim.run': 'Simulate',
  'sim.reset': 'Reset',
  'sim.dirty': 'Unrun changes: press “Run” to refresh the output.',
  'sim.editedNote':
    'The explanation refers to the preset case values; you ran modified data.',

  'sim.jwt.label': 'JWT inspection',
  'sim.jwt.intro':
    'Decode the header and claims of synthetic JWT tokens. Decoding is not verifying.',
  'sim.jwt.standard.title': 'Readable, not expired token',
  'sim.jwt.standard.observe':
    'Header with alg HS256 and iss/sub/exp claims decoded; a signature is present but not verified.',
  'sim.jwt.standard.meaning':
    'The token is well formed and, based on exp, not expired; the claims are readable by anyone.',
  'sim.jwt.standard.cannot':
    'You cannot conclude it is valid or authentic: the signature was not verified with the key.',
  'sim.jwt.standard.action':
    'Verify the signature server-side with the expected algorithm, then validate iss, aud and expiry.',
  'sim.jwt.algNone.title': 'Algorithm “none”',
  'sim.jwt.algNone.observe':
    'The header declares alg: none and there is no signature.',
  'sim.jwt.algNone.meaning':
    'It is the classic bypass attempt: a server that accepts “none” trusts an unsigned token.',
  'sim.jwt.algNone.cannot':
    'It does not prove the real server is vulnerable: that depends on how it verifies the token.',
  'sim.jwt.algNone.action':
    'Reject “none” server-side with an algorithm allowlist; do not derive the algorithm from the token.',
  'sim.jwt.expired.title': 'Expired token',
  'sim.jwt.expired.observe': 'The exp claim is in the past (2001).',
  'sim.jwt.expired.meaning': 'Based on exp the token would be expired.',
  'sim.jwt.expired.cannot':
    'You cannot conclude it is rejected: clock skew, policy and the real check are unknown here.',
  'sim.jwt.expired.action':
    'Check exp/nbf handling and clock skew server-side; verify with the key.',

  'sim.cookie.label': 'Cookie flags',
  'sim.cookie.intro':
    'Read the security attributes of a synthetic Set-Cookie header.',
  'sim.cookie.hardened.title': 'Hardened session cookie',
  'sim.cookie.hardened.observe':
    '__Host- prefix, with Secure, HttpOnly and SameSite=Strict present.',
  'sim.cookie.hardened.meaning':
    'The main security flags are there: no JavaScript access, HTTPS only, no cross-site sending.',
  'sim.cookie.hardened.cannot':
    'It does not prove the session is safe: the value could be predictable or the expiry wrong.',
  'sim.cookie.hardened.action':
    'Check that the value is random and long enough and that the expiry is appropriate.',
  'sim.cookie.insecure.title': 'Cookie without flags',
  'sim.cookie.insecure.observe': 'HttpOnly, Secure and SameSite are missing.',
  'sim.cookie.insecure.meaning':
    'The cookie is readable by JavaScript, sent in clear text and on cross-site requests.',
  'sim.cookie.insecure.cannot':
    'It does not prove a theft in progress: it indicates a risky configuration, not an exploit.',
  'sim.cookie.insecure.action':
    'Add HttpOnly, Secure and SameSite (Lax/Strict) to sensitive cookies.',
  'sim.cookie.samesiteNone.title': 'SameSite=None',
  'sim.cookie.samesiteNone.observe':
    'SameSite=None with Secure, on the app.example domain.',
  'sim.cookie.samesiteNone.meaning':
    'The cookie travels cross-site too: legitimate for some flows, but it widens the CSRF surface.',
  'sim.cookie.samesiteNone.cannot':
    'You cannot say it is a mistake: it depends on whether the cross-site flow is actually needed.',
  'sim.cookie.samesiteNone.action':
    'Confirm the use case needs None; otherwise use Lax and protect with anti-CSRF tokens.',

  'sim.csp.label': 'CSP analysis',
  'sim.csp.intro':
    'Assess the directives of a synthetic Content-Security-Policy.',
  'sim.csp.strict.title': 'Restrictive policy',
  'sim.csp.strict.observe':
    "default-src 'self', object-src 'none', base-uri 'none'.",
  'sim.csp.strict.meaning':
    'A solid base: no plugins, base-uri blocked, sources restricted to the origin.',
  'sim.csp.strict.cannot':
    'It does not prove the absence of XSS: CSP is an additional defense, not a replacement for output encoding.',
  'sim.csp.strict.action':
    'Keep contextual encoding and, for scripts, use nonces or hashes instead of broad sources.',
  'sim.csp.unsafeInline.title': 'script-src with unsafe-inline',
  'sim.csp.unsafeInline.observe':
    "The script-src directive includes 'unsafe-inline'.",
  'sim.csp.unsafeInline.meaning':
    'Inline scripts are allowed: CSP does not stop inline XSS.',
  'sim.csp.unsafeInline.cannot':
    'It does not prove the site is exploitable: an injection point is still required.',
  'sim.csp.unsafeInline.action':
    'Remove unsafe-inline and adopt nonces or hashes for legitimate scripts.',
  'sim.csp.wildcardImg.title': 'img-src with wildcard',
  'sim.csp.wildcardImg.observe': 'img-src *: images from any origin.',
  'sim.csp.wildcardImg.meaning':
    'Often acceptable, but it can become a tracking or exfiltration channel via image URLs.',
  'sim.csp.wildcardImg.cannot':
    'You cannot say it is a problem: it depends on the data that may end up in image URLs.',
  'sim.csp.wildcardImg.action':
    'Restrict img-src to the needed origins if URLs can include sensitive data.',

  'sim.cors.label': 'CORS decision',
  'sim.cors.intro':
    'Assess synthetic CORS headers and tell whether the browser shares the response cross-origin.',
  'sim.cors.allowlist.title': 'Allowlisted origin with credentials',
  'sim.cors.allowlist.observe':
    'Access-Control-Allow-Origin on a specific origin, Access-Control-Allow-Credentials: true and Vary: Origin.',
  'sim.cors.allowlist.meaning':
    'The correct pattern: a single authorized origin, credentials shared only with it, and Vary: Origin so caches do not mix responses.',
  'sim.cors.allowlist.cannot':
    'One exchange does not show the whole allowlist: you cannot tell whether other origins are handled as strictly.',
  'sim.cors.allowlist.action':
    'Keep the explicit server-side allowlist and confirm every allowed origin is intended.',
  'sim.cors.reflect.title': 'Reflected origin with credentials',
  'sim.cors.reflect.observe':
    'Access-Control-Allow-Origin repeats the request Origin exactly, with Access-Control-Allow-Credentials: true.',
  'sim.cors.reflect.meaning':
    'Blind reflection: any site can read authenticated responses, because its own origin is always allowed.',
  'sim.cors.reflect.cannot':
    'It does not yet prove data was stolen: it proves the configuration would make it possible.',
  'sim.cors.reflect.action':
    'Replace reflection with an explicit allowlist; never share credentials with a reflected origin.',
  'sim.cors.wildcard.title': 'Wildcard without credentials',
  'sim.cors.wildcard.observe':
    'Access-Control-Allow-Origin: * without Access-Control-Allow-Credentials.',
  'sim.cors.wildcard.meaning':
    'Anyone can read the response, but without credentials: often acceptable for public data.',
  'sim.cors.wildcard.cannot':
    'You cannot say it is a problem: it depends on how sensitive the data from this endpoint is.',
  'sim.cors.wildcard.action':
    'Confirm the endpoint only serves public data; if not, switch to an origin allowlist.',

  'sim.encoding.label': 'Encoding chains',
  'sim.encoding.intro':
    'Decode strings and understand that encoding is not protection.',
  'sim.encoding.base64Benign.title': 'Base64 of benign text',
  'sim.encoding.base64Benign.observe': 'Decoding returns “ciao da Hexsmith”.',
  'sim.encoding.base64Benign.meaning':
    'It was only a representation: Base64 is reversible encoding, not encryption.',
  'sim.encoding.base64Benign.cannot':
    'It proves nothing about security: anyone can decode the same value.',
  'sim.encoding.base64Benign.action':
    'Do not use Base64 to protect secrets; still validate the decoded data.',
  'sim.encoding.doubleUrl.title': 'Double URL-encoding',
  'sim.encoding.doubleUrl.observe':
    'Two decodes turn the input into ../../etc/passwd.',
  'sim.encoding.doubleUrl.meaning':
    'It shows a double-decode bypass: proxy and backend may decode a different number of times.',
  'sim.encoding.doubleUrl.cannot':
    'It does not prove a vulnerability: here it is just a string, not access to a real file.',
  'sim.encoding.doubleUrl.action':
    'Decode exactly once at a defined point and validate the canonical form before checks.',
  'sim.encoding.hexAmbiguous.title': 'Hex that looks like text',
  'sim.encoding.hexAmbiguous.observe':
    'Hexadecimal decoding yields the printable characters “deadbeef”.',
  'sim.encoding.hexAmbiguous.meaning':
    'The bytes match an ASCII word: it could be text or a binary marker.',
  'sim.encoding.hexAmbiguous.cannot':
    'You cannot infer the meaning without context: format and intent do not come from the string alone.',
  'sim.encoding.hexAmbiguous.action':
    'Check the origin and the expected format of the data before interpreting it.',
};

// La Guida allo Studio e il Glossario vivono in un catalogo dedicato (`study.ts`)
// e vengono uniti qui: la parità di chiavi IT/EN resta coperta dal test.
const catalogs: Record<Lang, Catalog> = {
  it: { ...it, ...studyIt, ...learningIt },
  en: { ...en, ...studyEn, ...learningEn },
};

/** Chiavi di ogni catalogo (utile ai test di parità IT/EN). */
export function catalogKeys(lang: Lang): string[] {
  return Object.keys(catalogs[lang]);
}

/** Risolve una chiave e interpola i parametri `{nome}`. */
export function translate(
  lang: Lang,
  key: string,
  params?: TranslateParams,
): string {
  const template = catalogs[lang][key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
