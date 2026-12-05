/**
 * Catalogo i18n della Guida allo Studio e del Glossario (IT/EN), tenuto separato
 * da `index.ts` e unito ai cataloghi principali. Parità di chiavi IT/EN garantita
 * dal test in `src/i18n/index.test.ts`. Solo dati sintetici e riferimenti reali
 * verificati (RFC/CWE/OWASP/CSP Level 3); nessun URL inventato.
 *
 * Le sezioni-elenco (walkthrough, mistakes, edge, checklist) separano le voci con
 * "\n" e sono rese come lista puntata dal componente StudyGuide.
 */
type Catalog = Record<string, string>;

export const studyIt: Catalog = {
  'study.hashing.title': 'Hashing e integrità',
  'study.hashing.summary':
    'Confrontare digest di dati sintetici e interpretarne il valore probatorio.',
  'study.hashing.base.goal': 'Distinguere integrità, autenticità e cifratura.',
  'study.hashing.base.how':
    'Un hash produce un digest deterministico di lunghezza fissa; non usa una chiave segreta.',
  'study.hashing.base.walkthrough':
    'Calcola SHA-256 su un testo sintetico.\nCambia un carattere e ripeti.\nConfronta il risultato con un riferimento attendibile.',
  'study.hashing.base.mistakes':
    'Confondere hashing e cifratura.\nUsare un digest non autenticato come prova di origine.',
  'study.hashing.advanced.internals':
    'La resistenza alle collisioni e alla preimmagine sono proprietà distinte. MD5 e SHA-1 non sono adatti a nuovi controlli di integrità avversariale.',
  'study.hashing.advanced.standards':
    'FIPS 180-4 (Secure Hash Standard); RFC 6151 (limiti di MD5).',
  'study.hashing.advanced.edge':
    'Spazi e terminazioni di riga modificano i byte.\nLa rappresentazione esadecimale non modifica il digest.',
  'study.hashing.advanced.correlation':
    'Confronta il digest con un manifest autenticato e registra algoritmo e origine.',
  'study.hashing.advanced.limits':
    'Un digest uguale non dimostra identità del mittente; un hash veloce non è un sistema di conservazione delle password.',
  'study.hashing.checklist.pre': 'Identifica algoritmo e riferimento.',
  'study.hashing.checklist.during':
    'Confronta gli stessi byte.\nUsa SHA-256 per il confronto didattico.',
  'study.hashing.checklist.post':
    'Registra il risultato e la provenienza del riferimento.',
  'study.hashing.checklist.donts':
    'Non usare MD5 per nuovi controlli di sicurezza.',
  'glossary.digest.term': 'Digest',
  'glossary.digest.def':
    'Risultato a lunghezza fissa prodotto da una funzione hash.',
  'glossary.hash-collision.term': 'Collisione hash',
  'glossary.hash-collision.def':
    'Due input distinti che producono lo stesso digest.',
  'study.http.title': 'HTTP: richieste e confini di fiducia',
  'study.http.summary': 'Leggere una richiesta HTTP/1.1 senza inviarla.',
  'study.http.base.goal':
    'Distinguere metodo, destinazione, versione e header.',
  'study.http.base.how':
    'La prima riga descrive la richiesta; gli header aggiungono metadati. Host identifica la destinazione virtuale.',
  'study.http.base.walkthrough':
    'Carica una richiesta sintetica.\nConfronta Host singolo, duplicato e assente.\nLeggi il report.',
  'study.http.base.mistakes':
    'Confondere un header dichiarato con una prova di autenticità.\nInterpretare un avviso come prova di compromissione.',
  'study.http.advanced.internals':
    'I componenti intermedi devono interpretare coerentemente la sintassi e i confini del messaggio.',
  'study.http.advanced.standards':
    'RFC 9110 (semantica HTTP); RFC 9112 (sintassi HTTP/1.1).',
  'study.http.advanced.edge':
    'Host duplicato o assente in HTTP/1.1.\nMetadati di framing incompatibili.',
  'study.http.advanced.correlation':
    'Correla il report con log del proxy e del server, se disponibili in un ambiente autorizzato.',
  'study.http.advanced.limits':
    'Il parser locale non osserva traffico, risposta o comportamento del server.',
  'study.http.checklist.pre': 'Usa solo esempi sintetici.',
  'study.http.checklist.during':
    'Controlla la riga iniziale.\nConta gli header Host.',
  'study.http.checklist.post': 'Documenta osservazioni e limiti.',
  'study.http.checklist.donts': 'Non inviare richieste a sistemi reali.',
  'glossary.http-host.term': 'Host (HTTP)',
  'glossary.http-host.def':
    'Header che indica la destinazione virtuale della richiesta.',
  'glossary.http-framing.term': 'HTTP framing',
  'glossary.http-framing.def': 'Regole che delimitano il corpo del messaggio.',
  // --- chrome ---
  'tab.study': 'Studio',
  'guide.study':
    'Teoria e pratica: scegli un modulo, alterna livello Base e Avanzato, consulta il glossario e salta alla simulazione collegata.',
  'study.intro':
    'Guida allo studio collegata alle simulazioni: ogni modulo spiega uno strumento reale su due livelli e rimanda alla pratica.',
  'study.module': 'Modulo',
  'study.level': 'Livello di approfondimento',
  'study.level.base': 'Base',
  'study.level.advanced': 'Avanzato',
  'study.section.goal': 'Obiettivi di apprendimento',
  'study.section.how': 'Come funziona e perché conta',
  'study.section.walkthrough': 'Percorso guidato sui parametri',
  'study.section.mistakes': 'Errori comuni dei principianti',
  'study.section.internals': 'Meccanismi interni',
  'study.section.standards': 'Standard e riferimenti',
  'study.section.edge': 'Casi limite',
  'study.section.correlation': 'Correlazione tra segnali',
  'study.section.limits': 'Limiti strutturali e sovra-interpretazione',
  'study.checklist': 'Checklist operativa',
  'study.checklist.pre': 'Prima',
  'study.checklist.during': 'Durante',
  'study.checklist.post': 'Dopo',
  'study.checklist.donts': 'Cosa NON fare / NON dedurre',
  'study.tools': 'Strumenti trattati',
  'study.glossary': 'Glossario',
  'study.glossary.intro':
    'Termini del modulo. Apri una voce per la definizione.',
  'study.related': 'Pratica collegata',
  'study.openSim': 'Prova',
  'study.close': 'Chiudi',
  'study.standardsNote':
    'I riferimenti sono identificatori di standard reali (RFC, CWE, OWASP, CSP Level 3), non link.',
  'sim.openStudy': 'Studio',

  // --- JWT ---
  'study.jwt.title': 'JWT: lettura e verifica',
  'study.jwt.summary':
    'L’ispettore JWT decodifica header e payload e mostra algoritmo e scadenza; non verifica la firma.',
  'study.jwt.base.goal':
    'Capire cosa mostra l’ispettore JWT e perché leggere un token non equivale a fidarsi di esso.',
  'study.jwt.base.how':
    'Un JWT ha tre parti separate da un punto — header, payload e firma — codificate in Base64url. L’ispettore decodifica header e payload e mostra l’algoritmo dichiarato e la scadenza. La decodifica è sempre possibile e non richiede la chiave.',
  'study.jwt.base.walkthrough':
    'Incolla il token: l’ispettore separa header, payload e firma.\nLeggi alg e typ nell’header: dicono quale algoritmo il token dichiara.\nLeggi i claim nel payload: sub (soggetto), iss (emittente), exp (scadenza).\nNota che la firma è mostrata ma non verificata: serve la chiave o il certificato dell’emittente.',
  'study.jwt.base.mistakes':
    'Credere che un token leggibile sia valido: la decodifica non verifica la firma.\nFidarsi di alg: none: un token senza firma non prova alcuna identità.\nIgnorare exp: un token scaduto non dovrebbe essere accettato.',
  'study.jwt.advanced.internals':
    'Il formato è la JWS Compact Serialization: BASE64URL(header).BASE64URL(payload).BASE64URL(signature). L’header alg seleziona l’algoritmo (HS256 = HMAC-SHA256 con chiave simmetrica, RS256 = RSA con coppia di chiavi). Il valore none indica una JWS non protetta, priva di firma.',
  'study.jwt.advanced.standards':
    'Riferimenti reali: RFC 7519 (JWT), RFC 7515 (JWS, incluse le JWS non protette con alg none), RFC 2104 (HMAC). Categoria di debolezza: CWE-347 (verifica impropria della firma); OWASP A02:2021.',
  'study.jwt.advanced.edge':
    'Confusione di algoritmo: un server che accetta sia RS256 sia HS256 può essere indotto a verificare un RS256 come HS256 usando la chiave pubblica come segreto.\nalg: none accettato solo da implementazioni mal configurate.\nDeriva dell’orologio: exp, nbf e iat vanno confrontati con una tolleranza ragionevole.\nkid non validato: può puntare a una chiave controllata dall’attaccante.',
  'study.jwt.advanced.correlation':
    'Correla alg, presenza o assenza di firma ed exp: un token non scaduto con alg none o firma assente è un segnale forte di configurazione insicura, ma la conferma richiede di sapere cosa il server accetta davvero.',
  'study.jwt.advanced.limits':
    'L’ispettore è un parser lato client: non verifica la firma, non conosce la chiave dell’emittente e non sa se il server validerà il token. Non deduce identità, autorizzazioni o validità dalla sola lettura.',
  'study.jwt.checklist.pre':
    'Usa solo token sintetici o di cui sei autorizzato a disporre.\nChiarisci qual è l’emittente atteso e quale algoritmo dovrebbe usare.',
  'study.jwt.checklist.during':
    'Verifica che alg sia quello atteso, non none.\nControlla exp, nbf e iat rispetto all’ora corrente.\nAnnota che la firma non è verificata dallo strumento.',
  'study.jwt.checklist.post':
    'Verifica la firma con la chiave o il certificato reale dell’emittente, altrove.\nConferma lato server quali algoritmi sono accettati.',
  'study.jwt.checklist.donts':
    'Non concludere che un token sia valido perché è leggibile.\nNon trattare i claim come verificati senza controllo della firma.\nNon incollare token reali di produzione.',

  // --- Cookie ---
  'study.cookie.title': 'Cookie di sessione: attributi di sicurezza',
  'study.cookie.summary':
    'L’ispettore Set-Cookie elenca gli attributi di un cookie e segnala quelli di sicurezza mancanti o deboli.',
  'study.cookie.base.goal':
    'Capire quali attributi rendono un cookie di sessione più sicuro e cosa l’ispettore può e non può dirti.',
  'study.cookie.base.how':
    'Un’intestazione Set-Cookie è nome=valore seguito da attributi (Secure, HttpOnly, SameSite, Path, Domain, prefissi come __Host-). L’ispettore li estrae e valuta la postura di sicurezza; non invia nulla e non imposta alcun cookie.',
  'study.cookie.base.walkthrough':
    'Incolla l’intestazione Set-Cookie: l’ispettore separa nome, valore e attributi.\nControlla Secure (solo HTTPS) e HttpOnly (non leggibile da JavaScript).\nControlla SameSite (Strict, Lax o None) per la protezione cross-site.\nNota i prefissi __Host- e __Secure-, che impongono vincoli aggiuntivi.',
  'study.cookie.base.mistakes':
    'Dimenticare HttpOnly su un cookie di sessione: diventa esposto a XSS.\nUsare SameSite=None senza Secure: il browser rifiuta il cookie.\nConfondere Path con un controllo di sicurezza: non lo è.',
  'study.cookie.advanced.internals':
    'Gli attributi sono definiti nella sintassi Set-Cookie: Secure limita l’invio ai canali sicuri, HttpOnly nega l’accesso da document.cookie, SameSite controlla l’invio nelle richieste cross-site. Il prefisso __Host- è valido solo con Secure, Path=/ e senza Domain, legando il cookie all’host esatto.',
  'study.cookie.advanced.standards':
    'Riferimenti reali: RFC 6265 e l’aggiornamento 6265bis (attributi SameSite e prefissi __Host-/__Secure-). Categoria di debolezza: CWE-1004 (cookie sensibile senza HttpOnly); OWASP A05:2021.',
  'study.cookie.advanced.edge':
    'SameSite=None con Secure è legittimo per scenari cross-site (es. SSO), ma allarga la superficie CSRF: va valutato nel contesto.\nDomain impostato amplia la condivisione del cookie a più sottodomini.\nL’assenza di Expires o Max-Age rende il cookie di sessione, non persistente.',
  'study.cookie.advanced.correlation':
    'Correla lo scopo del cookie con i suoi attributi: un cookie di sessione dovrebbe avere Secure, HttpOnly e un SameSite adeguato; SameSite=None ha senso solo se l’uso cross-site è richiesto e documentato.',
  'study.cookie.advanced.limits':
    'L’ispettore valuta la sola stringa: non sa se il cookie contiene davvero dati di sessione, se il sito è su HTTPS, né come l’applicazione lo usa. Non deduce vulnerabilità sfruttabili dalla sintassi.',
  'study.cookie.checklist.pre':
    'Usa intestazioni di esempio con valori sintetici.\nChiarisci se il cookie è di sessione e se serve un uso cross-site.',
  'study.cookie.checklist.during':
    'Verifica Secure e HttpOnly sui cookie di sessione.\nValuta SameSite rispetto al modello di utilizzo.\nControlla la coerenza di prefissi, Path e Domain.',
  'study.cookie.checklist.post':
    'Conferma che il sito sia servito su HTTPS.\nVerifica il comportamento reale del browser con gli attributi scelti.',
  'study.cookie.checklist.donts':
    'Non dedurre che il sito sia sicuro dai soli attributi del cookie.\nNon trattare SameSite=None come errore automatico senza contesto.\nNon usare valori di cookie reali.',

  // --- CSP ---
  'study.csp.title': 'Content-Security-Policy: leggere una policy',
  'study.csp.summary':
    'L’analizzatore CSP scompone una policy e segnala direttive deboli o assenti che indeboliscono la protezione.',
  'study.csp.base.goal':
    'Capire come una Content-Security-Policy limita le fonti di script e cosa l’analizzatore evidenzia.',
  'study.csp.base.how':
    'Una CSP è una lista di direttive nome valori (es. default-src self). L’analizzatore le scompone e segnala pattern rischiosi, come unsafe-inline o i caratteri jolly. Non applica la policy: la analizza soltanto.',
  'study.csp.base.walkthrough':
    'Incolla la policy: l’analizzatore elenca le direttive e i loro valori.\nControlla default-src e script-src: definiscono da dove possono venire gli script.\nCerca unsafe-inline e unsafe-eval: indeboliscono la protezione da XSS.\nVerifica object-src none e base-uri, spesso dimenticate.',
  'study.csp.base.mistakes':
    'Lasciare unsafe-inline in script-src: vanifica gran parte della CSP.\nAffidarsi solo a default-src dimenticando object-src e base-uri.\nCredere che una CSP da sola elimini l’XSS: è una difesa in profondità.',
  'study.csp.advanced.internals':
    'La CSP è valutata per direttiva: in assenza di una direttiva specifica (es. script-src) si applica default-src. Le fonti consentite includono keyword (self, none, unsafe-inline), origini, schemi e meccanismi basati su nonce- e hash- per gli inline legittimi.',
  'study.csp.advanced.standards':
    'Riferimento reale: Content Security Policy Level 3 (W3C). Categoria di debolezza: CWE-693 (fallimento del meccanismo di protezione); OWASP A05:2021.',
  'study.csp.advanced.edge':
    'img-src con carattere jolly allarga solo le fonti immagine: non esegue script, ma può abilitare tracciamento o esfiltrazione tramite richieste d’immagine.\nUn nonce riusato o prevedibile annulla il beneficio dei nonce.\ndefault-src self senza object-src none può lasciare aperti plugin ed embed.',
  'study.csp.advanced.correlation':
    'Correla le direttive tra loro: una script-src stretta è indebolita se base-uri è assente o se object-src non è none. La robustezza è data dall’insieme, non da una singola direttiva.',
  'study.csp.advanced.limits':
    'L’analizzatore valuta la sintassi della policy, non la pagina reale: non sa se esistono inline necessari, se i nonce sono generati correttamente, né se il contenuto rispetta la policy. Non prova che una pagina sia o non sia vulnerabile.',
  'study.csp.checklist.pre':
    'Analizza policy di esempio o di sistemi che sei autorizzato a valutare.\nChiarisci quali fonti di script sono legittime per l’applicazione.',
  'study.csp.checklist.during':
    'Verifica default-src e script-src e l’assenza di unsafe-inline.\nControlla object-src none e base-uri.\nValuta i caratteri jolly nel loro contesto.',
  'study.csp.checklist.post':
    'Verifica la policy sulla pagina reale e in modalità report-only prima dell’enforcement.\nConferma che i nonce siano unici e imprevedibili.',
  'study.csp.checklist.donts':
    'Non concludere che una CSP presente sia una CSP efficace.\nNon trattare ogni carattere jolly come critico senza considerare la direttiva.\nNon analizzare policy di terzi senza autorizzazione.',

  // --- CORS / Same-Origin Policy ---
  'study.cors.title': 'Same-Origin Policy e CORS: chi può leggere la risposta',
  'study.cors.summary':
    'L’analizzatore CORS mostra gli header di risposta e spiega se e a chi il browser concede la lettura cross-origin.',
  'study.cors.base.goal':
    'Capire la Same-Origin Policy e come CORS la allenta in modo controllato.',
  'study.cors.base.how':
    'La Same-Origin Policy impedisce a una pagina di leggere le risposte di un’altra origine (schema, host e porta). CORS la allenta con header di risposta: Access-Control-Allow-Origin dice quali origini possono leggere, Access-Control-Allow-Credentials se condividere cookie e token. L’analizzatore legge questi header e riporta la decisione del browser. Non invia richieste.',
  'study.cors.base.walkthrough':
    'Incolla gli header: l’analizzatore riconosce Origin e Access-Control-Allow-*.\nGuarda Access-Control-Allow-Origin: una sola origine, un jolly * o l’origine riflessa?\nControlla Access-Control-Allow-Credentials: se è true la risposta autenticata è condivisa.\nValuta la combinazione: riflessione più credenziali è il caso più rischioso.',
  'study.cors.base.mistakes':
    'Riflettere l’header Origin per “far funzionare” CORS: così ogni sito diventa autorizzato.\nUsare Access-Control-Allow-Origin: * con le credenziali: i browser la rifiutano e nulla funziona.\nConfondere l’assenza di CORS con un errore: senza CORS vale la Same-Origin Policy, che è sicura.',
  'study.cors.advanced.internals':
    'Il browser confronta l’Origin della richiesta con Access-Control-Allow-Origin. Con le credenziali il jolly * non è ammesso: servono l’origine esatta e Access-Control-Allow-Credentials: true. Le richieste non semplici attivano un preflight OPTIONS che negozia metodi e header prima della richiesta vera.',
  'study.cors.advanced.standards':
    'Riferimento reale: Fetch Standard (WHATWG) e RFC 6454 (The Web Origin Concept). Categoria di debolezza: CWE-942 (Permissive Cross-domain Policy); OWASP A05:2021.',
  'study.cors.advanced.edge':
    'Origine null: generata da iframe sandbox o data URI; accettarla equivale quasi a un jolly.\nVary: Origin assente con allowlist dinamica: le cache possono servire l’header sbagliato ad altre origini.\nUn’allowlist che combacia con l’origine della richiesta è indistinguibile dalla riflessione in un singolo scambio.',
  'study.cors.advanced.correlation':
    'Correla Access-Control-Allow-Origin con Access-Control-Allow-Credentials e con la sensibilità dell’endpoint: un jolly su dati pubblici è diverso da una riflessione su dati autenticati. Un preflight permissivo (metodi e header jolly) amplia la superficie.',
  'study.cors.advanced.limits':
    'L’analizzatore valuta gli header che gli fornisci, non il server reale: non sa se l’allowlist è dinamica, se Vary è impostato a valle, né quali dati restituisce l’endpoint. Non prova che un dato sia stato esfiltrato.',
  'study.cors.checklist.pre':
    'Analizza header di sistemi che sei autorizzato a valutare.\nChiarisci quali origini hanno un bisogno legittimo di leggere la risposta.',
  'study.cors.checklist.during':
    'Verifica se Access-Control-Allow-Origin è specifico, jolly o riflesso.\nControlla Access-Control-Allow-Credentials e la combinazione con l’origine.\nValuta metodi e header consentiti e la presenza del preflight.',
  'study.cors.checklist.post':
    'Verifica la configurazione con più origini, non con una sola.\nConferma Vary: Origin quando l’allowlist è dinamica.',
  'study.cors.checklist.donts':
    'Non riflettere l’origine per comodità.\nNon condividere credenziali con un jolly o con un’origine riflessa.\nNon concludere che l’assenza di CORS sia un difetto.',

  // --- Encoding ---
  'study.encoding.title': 'Codifiche: rappresentazione, non protezione',
  'study.encoding.summary':
    'Gli strumenti di decodifica mostrano cosa rappresenta una stringa e ricordano che la codifica non è protezione.',
  'study.encoding.base.goal':
    'Capire la differenza tra codifica e cifratura e perché il doppio encoding può aggirare i controlli.',
  'study.encoding.base.how':
    'Base64, percent-encoding (URL) ed esadecimale sono rappresentazioni reversibili: trasformano i byte in testo trasportabile. Gli strumenti li decodificano e mostrano il risultato. Nessuna chiave è coinvolta.',
  'study.encoding.base.walkthrough':
    'Incolla la stringa e scegli lo strumento di decodifica adatto.\nPer l’URL-decode, attiva l’opzione double quando l’input è codificato due volte.\nLeggi l’output: è il contenuto rappresentato, non un dato protetto.\nConfronta con il formato atteso per capire se è testo o binario.',
  'study.encoding.base.mistakes':
    'Credere che Base64 nasconda o protegga i dati: è reversibile da chiunque.\nDecodificare un numero di volte diverso da quello atteso e interpretare male il risultato.\nAssumere che byte stampabili siano sempre testo significativo.',
  'study.encoding.advanced.internals':
    'Base64 (RFC 4648) mappa 3 byte in 4 caratteri; la variante URL-safe usa - e _ al posto di + e /. Il percent-encoding (RFC 3986) rappresenta i byte come %XX. Il doppio encoding nasce quando un valore è codificato due volte: proxy e backend possono decodificarlo un numero diverso di volte, creando una discrepanza di canonicalizzazione.',
  'study.encoding.advanced.standards':
    'Riferimenti reali: RFC 4648 (Base64), RFC 3986 (percent-encoding e URI). Categorie di debolezza: CWE-116 (encoding improprio dell’output), CWE-20 (validazione impropria dell’input).',
  'study.encoding.advanced.edge':
    '%252e%252e%252f dopo due decodifiche diventa ../: un classico bypass da canonicalizzazione.\nByte esadecimali che coincidono con ASCII (es. 6465616462656566 → “deadbeef”) sono ambigui: testo o marcatore binario.\nMix di codifiche (URL dentro Base64) richiede l’ordine di decodifica corretto.',
  'study.encoding.advanced.correlation':
    'Correla la stringa con la sua origine e con il punto in cui sarà interpretata: lo stesso valore è innocuo o pericoloso a seconda di quante volte e dove viene decodificato.',
  'study.encoding.advanced.limits':
    'Gli strumenti mostrano una trasformazione deterministica: non sanno da dove viene il dato, quale sistema lo interpreterà, né quante volte sarà decodificato a valle. Una decodifica non prova un accesso reale né una vulnerabilità.',
  'study.encoding.checklist.pre':
    'Usa stringhe di esempio o dati che sei autorizzato a trattare.\nStabilisci il formato e l’origine attesi del dato.',
  'study.encoding.checklist.during':
    'Scegli lo strumento e il numero di decodifiche corretti.\nConfronta l’output con il formato atteso.\nAnnota se il risultato è ambiguo (testo o binario).',
  'study.encoding.checklist.post':
    'Canonicalizza una sola volta, in un punto definito, e valida prima dei controlli.\nVerifica il significato con l’origine del dato o con altri strumenti.',
  'study.encoding.checklist.donts':
    'Non usare la codifica come misura di sicurezza.\nNon dedurre intento o vulnerabilità dalla sola stringa decodificata.\nNon trattare un percorso decodificato come un accesso reale a file.',

  // --- Glossario ---
  'glossary.jwt.term': 'JWT (JSON Web Token)',
  'glossary.jwt.def':
    'Token compatto con header, payload e firma, usato per trasportare claim verificabili.',
  'glossary.claim.term': 'Claim',
  'glossary.claim.def':
    'Coppia nome-valore nel payload di un JWT (es. sub, iss, exp).',
  'glossary.alg-none.term': 'alg: none',
  'glossary.alg-none.def':
    'Algoritmo che indica una JWS non protetta, cioè senza firma: non prova alcuna identità.',
  'glossary.hs256.term': 'HS256',
  'glossary.hs256.def':
    'Firma HMAC-SHA256 con chiave simmetrica condivisa tra emittente e verificatore.',
  'glossary.exp.term': 'exp',
  'glossary.exp.def':
    'Claim di scadenza (Expiration Time): istante dopo il quale il token non va accettato.',
  'glossary.signature-verification.term': 'Verifica della firma',
  'glossary.signature-verification.def':
    'Controllo crittografico, con la chiave dell’emittente, che un token sia autentico e integro; la sola decodifica non la esegue.',
  'glossary.secure.term': 'Secure (cookie)',
  'glossary.secure.def':
    'Attributo che fa inviare il cookie solo su connessioni HTTPS.',
  'glossary.httponly.term': 'HttpOnly',
  'glossary.httponly.def':
    'Attributo che impedisce l’accesso al cookie da JavaScript (document.cookie).',
  'glossary.samesite.term': 'SameSite',
  'glossary.samesite.def':
    'Attributo (Strict, Lax o None) che controlla se il cookie è inviato nelle richieste cross-site.',
  'glossary.host-prefix.term': 'Prefisso __Host-',
  'glossary.host-prefix.def':
    'Prefisso che impone Secure, Path=/ e assenza di Domain, legando il cookie all’host esatto.',
  'glossary.csp.term': 'CSP (Content-Security-Policy)',
  'glossary.csp.def':
    'Intestazione che limita le fonti da cui una pagina può caricare script e altre risorse.',
  'glossary.unsafe-inline.term': 'unsafe-inline',
  'glossary.unsafe-inline.def':
    'Valore CSP che consente script e stili inline, indebolendo la protezione da XSS.',
  'glossary.nonce.term': 'nonce (CSP)',
  'glossary.nonce.def':
    'Token casuale per autorizzare un singolo blocco inline legittimo; deve essere unico e imprevedibile.',
  'glossary.default-src.term': 'default-src',
  'glossary.default-src.def':
    'Direttiva CSP di fallback usata quando manca una direttiva più specifica.',
  'glossary.sop.term': 'Same-Origin Policy (SOP)',
  'glossary.sop.def':
    'Regola del browser che impedisce a una pagina di leggere risposte di un’altra origine (schema, host e porta).',
  'glossary.cors.term': 'CORS (Cross-Origin Resource Sharing)',
  'glossary.cors.def':
    'Meccanismo che, tramite header di risposta, allenta in modo controllato la Same-Origin Policy per le letture cross-origin.',
  'glossary.acao.term': 'Access-Control-Allow-Origin',
  'glossary.acao.def':
    'Header di risposta che indica quale origine può leggere la risposta; il jolly * vale solo senza credenziali.',
  'glossary.acac.term': 'Access-Control-Allow-Credentials',
  'glossary.acac.def':
    'Header che autorizza l’invio e la lettura di credenziali (cookie, header di autorizzazione) nelle richieste cross-origin.',
  'glossary.preflight.term': 'Preflight (OPTIONS)',
  'glossary.preflight.def':
    'Richiesta OPTIONS preliminare con cui il browser negozia metodi e header prima di una richiesta cross-origin non semplice.',
  'glossary.origin-reflection.term': 'Riflessione dell’origine',
  'glossary.origin-reflection.def':
    'Configurazione che rimanda come consentita l’origine ricevuta: di fatto autorizza qualunque sito.',
  'glossary.base64.term': 'Base64',
  'glossary.base64.def':
    'Codifica reversibile che rappresenta byte come testo; non è cifratura.',
  'glossary.percent-encoding.term': 'Percent-encoding',
  'glossary.percent-encoding.def':
    'Codifica URL che rappresenta i byte come %XX (RFC 3986).',
  'glossary.hex.term': 'Esadecimale',
  'glossary.hex.def':
    'Rappresentazione dei byte in base 16; reversibile e priva di significato semantico.',
  'glossary.canonicalization.term': 'Canonicalizzazione',
  'glossary.canonicalization.def':
    'Riduzione di un input alla sua forma normale prima dei controlli; decodifiche multiple incoerenti la aggirano.',
};

export const studyEn: Catalog = {
  'study.hashing.title': 'Hashing and integrity',
  'study.hashing.summary':
    'Compare synthetic data digests and interpret their evidential value.',
  'study.hashing.base.goal':
    'Distinguish integrity, authenticity and encryption.',
  'study.hashing.base.how':
    'A hash produces a deterministic, fixed-length digest without a secret key.',
  'study.hashing.base.walkthrough':
    'Compute SHA-256 on synthetic text.\nChange one character and repeat.\nCompare against a trusted reference.',
  'study.hashing.base.mistakes':
    'Confusing hashing and encryption.\nTreating an unauthenticated digest as proof of origin.',
  'study.hashing.advanced.internals':
    'Collision resistance and preimage resistance are distinct properties. MD5 and SHA-1 are unsuitable for new adversarial integrity checks.',
  'study.hashing.advanced.standards':
    'FIPS 180-4 (Secure Hash Standard); RFC 6151 (MD5 limitations).',
  'study.hashing.advanced.edge':
    'Whitespace and line endings change bytes.\nHex representation does not change the digest.',
  'study.hashing.advanced.correlation':
    'Compare the digest with an authenticated manifest and record algorithm and provenance.',
  'study.hashing.advanced.limits':
    'A matching digest does not establish sender identity; a fast hash is not a password storage scheme.',
  'study.hashing.checklist.pre': 'Identify the algorithm and reference.',
  'study.hashing.checklist.during':
    'Compare the same bytes.\nUse SHA-256 for the teaching comparison.',
  'study.hashing.checklist.post': 'Record the result and reference provenance.',
  'study.hashing.checklist.donts': 'Do not use MD5 for new security controls.',
  'glossary.digest.term': 'Digest',
  'glossary.digest.def': 'Fixed-length result produced by a hash function.',
  'glossary.hash-collision.term': 'Hash collision',
  'glossary.hash-collision.def':
    'Two distinct inputs producing the same digest.',
  'study.http.title': 'HTTP: requests and trust boundaries',
  'study.http.summary': 'Read an HTTP/1.1 request without sending it.',
  'study.http.base.goal': 'Distinguish method, target, version and headers.',
  'study.http.base.how':
    'The first line describes the request; headers add metadata. Host identifies the virtual destination.',
  'study.http.base.walkthrough':
    'Load a synthetic request.\nCompare single, duplicate and missing Host.\nRead the report.',
  'study.http.base.mistakes':
    'Treating a declared header as proof of authenticity.\nTreating a warning as proof of compromise.',
  'study.http.advanced.internals':
    'Intermediaries must interpret syntax and message boundaries consistently.',
  'study.http.advanced.standards':
    'RFC 9110 (HTTP semantics); RFC 9112 (HTTP/1.1 syntax).',
  'study.http.advanced.edge':
    'Duplicate or missing Host in HTTP/1.1.\nIncompatible framing metadata.',
  'study.http.advanced.correlation':
    'Correlate the report with proxy and server logs, if available in an authorized environment.',
  'study.http.advanced.limits':
    'The local parser observes no traffic, response or server behavior.',
  'study.http.checklist.pre': 'Use synthetic examples only.',
  'study.http.checklist.during': 'Check the request line.\nCount Host headers.',
  'study.http.checklist.post': 'Document observations and limitations.',
  'study.http.checklist.donts': 'Do not send requests to real systems.',
  'glossary.http-host.term': 'Host (HTTP)',
  'glossary.http-host.def':
    'Header identifying the virtual request destination.',
  'glossary.http-framing.term': 'HTTP framing',
  'glossary.http-framing.def': 'Rules delimiting the message body.',
  // --- chrome ---
  'tab.study': 'Study',
  'guide.study':
    'Theory and practice: pick a module, switch between Base and Advanced, consult the glossary and jump to the linked simulation.',
  'study.intro':
    'Study guide linked to the simulations: each module explains a real tool on two levels and points back to the practice.',
  'study.module': 'Module',
  'study.level': 'Depth level',
  'study.level.base': 'Base',
  'study.level.advanced': 'Advanced',
  'study.section.goal': 'Learning objectives',
  'study.section.how': 'How it works and why it matters',
  'study.section.walkthrough': 'Guided tour of the parameters',
  'study.section.mistakes': 'Common beginner mistakes',
  'study.section.internals': 'Internal mechanisms',
  'study.section.standards': 'Standards and references',
  'study.section.edge': 'Edge cases',
  'study.section.correlation': 'Correlating signals',
  'study.section.limits': 'Structural limits and over-interpretation',
  'study.checklist': 'Operational checklist',
  'study.checklist.pre': 'Before',
  'study.checklist.during': 'During',
  'study.checklist.post': 'After',
  'study.checklist.donts': 'What NOT to do / NOT to infer',
  'study.tools': 'Tools covered',
  'study.glossary': 'Glossary',
  'study.glossary.intro':
    'Terms used in this module. Open an entry for its definition.',
  'study.related': 'Linked practice',
  'study.openSim': 'Try',
  'study.close': 'Close',
  'study.standardsNote':
    'References are identifiers of real standards (RFC, CWE, OWASP, CSP Level 3), not links.',
  'sim.openStudy': 'Study',

  // --- JWT ---
  'study.jwt.title': 'JWT: reading vs. verifying',
  'study.jwt.summary':
    'The JWT inspector decodes the header and payload and shows the algorithm and expiry; it does not verify the signature.',
  'study.jwt.base.goal':
    'Understand what the JWT inspector shows, and why reading a token is not the same as trusting it.',
  'study.jwt.base.how':
    'A JWT has three dot-separated parts — header, payload and signature — encoded in Base64url. The inspector decodes the header and payload and shows the declared algorithm and the expiry. Decoding is always possible and needs no key.',
  'study.jwt.base.walkthrough':
    'Paste the token: the inspector splits header, payload and signature.\nRead alg and typ in the header: they state which algorithm the token declares.\nRead the payload claims: sub (subject), iss (issuer), exp (expiry).\nNote that the signature is shown but not verified: it needs the issuer key or certificate.',
  'study.jwt.base.mistakes':
    'Assuming a readable token is valid: decoding does not verify the signature.\nTrusting alg: none: an unsigned token proves no identity.\nIgnoring exp: an expired token should not be accepted.',
  'study.jwt.advanced.internals':
    'The format is the JWS Compact Serialization: BASE64URL(header).BASE64URL(payload).BASE64URL(signature). The header alg selects the algorithm (HS256 = HMAC-SHA256 with a symmetric key, RS256 = RSA with a key pair). The value none marks an unsecured JWS, with no signature.',
  'study.jwt.advanced.standards':
    'Real references: RFC 7519 (JWT), RFC 7515 (JWS, including unsecured JWS with alg none), RFC 2104 (HMAC). Weakness category: CWE-347 (improper signature verification); OWASP A02:2021.',
  'study.jwt.advanced.edge':
    'Algorithm confusion: a server that accepts both RS256 and HS256 can be tricked into verifying an RS256 token as HS256 using the public key as the secret.\nalg: none is accepted only by misconfigured implementations.\nClock skew: exp, nbf and iat must be compared with a reasonable tolerance.\nUnvalidated kid: it can point to a key the attacker controls.',
  'study.jwt.advanced.correlation':
    'Correlate alg, the presence or absence of a signature and exp: a non-expired token with alg none or no signature is a strong sign of insecure configuration, but confirming it requires knowing what the server actually accepts.',
  'study.jwt.advanced.limits':
    'The inspector is a client-side parser: it does not verify the signature, does not know the issuer key and does not know whether the server will validate the token. It infers no identity, authorization or validity from reading alone.',
  'study.jwt.checklist.pre':
    'Use only synthetic tokens or ones you are authorized to handle.\nClarify the expected issuer and which algorithm it should use.',
  'study.jwt.checklist.during':
    'Check that alg is the expected one, not none.\nCheck exp, nbf and iat against the current time.\nNote that the signature is not verified by the tool.',
  'study.jwt.checklist.post':
    'Verify the signature elsewhere with the issuer real key or certificate.\nConfirm server-side which algorithms are accepted.',
  'study.jwt.checklist.donts':
    'Do not conclude a token is valid because it is readable.\nDo not treat claims as verified without checking the signature.\nDo not paste real production tokens.',

  // --- Cookie ---
  'study.cookie.title': 'Session cookies: security attributes',
  'study.cookie.summary':
    'The Set-Cookie inspector lists a cookie attributes and flags missing or weak security attributes.',
  'study.cookie.base.goal':
    'Understand which attributes make a session cookie safer, and what the inspector can and cannot tell you.',
  'study.cookie.base.how':
    'A Set-Cookie header is name=value followed by attributes (Secure, HttpOnly, SameSite, Path, Domain, prefixes such as __Host-). The inspector extracts them and assesses the security posture; it sends nothing and sets no cookie.',
  'study.cookie.base.walkthrough':
    'Paste the Set-Cookie header: the inspector splits name, value and attributes.\nCheck Secure (HTTPS only) and HttpOnly (not readable from JavaScript).\nCheck SameSite (Strict, Lax or None) for cross-site protection.\nNote the __Host- and __Secure- prefixes, which enforce extra constraints.',
  'study.cookie.base.mistakes':
    'Forgetting HttpOnly on a session cookie: it becomes exposed to XSS.\nUsing SameSite=None without Secure: the browser rejects the cookie.\nMistaking Path for a security control: it is not one.',
  'study.cookie.advanced.internals':
    'The attributes are defined in the Set-Cookie syntax: Secure restricts sending to secure channels, HttpOnly denies access from document.cookie, SameSite controls sending on cross-site requests. The __Host- prefix is valid only with Secure, Path=/ and no Domain, binding the cookie to the exact host.',
  'study.cookie.advanced.standards':
    'Real references: RFC 6265 and its 6265bis update (SameSite attribute and __Host-/__Secure- prefixes). Weakness category: CWE-1004 (sensitive cookie without HttpOnly); OWASP A05:2021.',
  'study.cookie.advanced.edge':
    'SameSite=None with Secure is legitimate for cross-site scenarios (e.g. SSO), but widens the CSRF surface: assess it in context.\nSetting Domain broadens cookie sharing across subdomains.\nThe absence of Expires or Max-Age makes the cookie a session cookie, not persistent.',
  'study.cookie.advanced.correlation':
    'Correlate the cookie purpose with its attributes: a session cookie should have Secure, HttpOnly and a suitable SameSite; SameSite=None makes sense only if cross-site use is required and documented.',
  'study.cookie.advanced.limits':
    'The inspector assesses the string alone: it does not know whether the cookie actually holds session data, whether the site is on HTTPS, or how the application uses it. It infers no exploitable vulnerability from the syntax.',
  'study.cookie.checklist.pre':
    'Use sample headers with synthetic values.\nClarify whether the cookie is a session cookie and whether cross-site use is needed.',
  'study.cookie.checklist.during':
    'Check Secure and HttpOnly on session cookies.\nAssess SameSite against the usage model.\nCheck the consistency of prefixes, Path and Domain.',
  'study.cookie.checklist.post':
    'Confirm the site is served over HTTPS.\nVerify the real browser behavior with the chosen attributes.',
  'study.cookie.checklist.donts':
    'Do not infer the site is secure from cookie attributes alone.\nDo not treat SameSite=None as an automatic error without context.\nDo not use real cookie values.',

  // --- CSP ---
  'study.csp.title': 'Content-Security-Policy: reading a policy',
  'study.csp.summary':
    'The CSP analyzer breaks a policy into directives and flags weak or missing ones that weaken protection.',
  'study.csp.base.goal':
    'Understand how a Content-Security-Policy restricts script sources and what the analyzer highlights.',
  'study.csp.base.how':
    'A CSP is a list of name values directives (e.g. default-src self). The analyzer breaks them apart and flags risky patterns, such as unsafe-inline or wildcards. It does not apply the policy: it only analyzes it.',
  'study.csp.base.walkthrough':
    'Paste the policy: the analyzer lists the directives and their values.\nCheck default-src and script-src: they define where scripts may come from.\nLook for unsafe-inline and unsafe-eval: they weaken XSS protection.\nCheck object-src none and base-uri, which are often forgotten.',
  'study.csp.base.mistakes':
    'Leaving unsafe-inline in script-src: it defeats much of the CSP.\nRelying on default-src alone while forgetting object-src and base-uri.\nAssuming a CSP alone removes XSS: it is defense in depth.',
  'study.csp.advanced.internals':
    'A CSP is evaluated per directive: when a specific directive (e.g. script-src) is missing, default-src applies. Allowed sources include keywords (self, none, unsafe-inline), origins, schemes and nonce- and hash- mechanisms for legitimate inline content.',
  'study.csp.advanced.standards':
    'Real reference: Content Security Policy Level 3 (W3C). Weakness category: CWE-693 (protection mechanism failure); OWASP A05:2021.',
  'study.csp.advanced.edge':
    'A wildcard img-src only broadens image sources: it runs no script, but can enable tracking or exfiltration via image requests.\nA reused or predictable nonce cancels the benefit of nonces.\ndefault-src self without object-src none can leave plugins and embeds open.',
  'study.csp.advanced.correlation':
    'Correlate the directives with each other: a tight script-src is weakened if base-uri is missing or object-src is not none. Robustness comes from the set, not from a single directive.',
  'study.csp.advanced.limits':
    'The analyzer assesses the policy syntax, not the real page: it does not know whether needed inline exists, whether nonces are generated correctly, or whether the content respects the policy. It does not prove a page is or is not vulnerable.',
  'study.csp.checklist.pre':
    'Analyze sample policies or systems you are authorized to assess.\nClarify which script sources are legitimate for the application.',
  'study.csp.checklist.during':
    'Check default-src and script-src and the absence of unsafe-inline.\nCheck object-src none and base-uri.\nAssess wildcards in their context.',
  'study.csp.checklist.post':
    'Verify the policy on the real page and in report-only mode before enforcement.\nConfirm nonces are unique and unpredictable.',
  'study.csp.checklist.donts':
    'Do not conclude a present CSP is an effective CSP.\nDo not treat every wildcard as critical without considering the directive.\nDo not analyze third-party policies without authorization.',

  // --- CORS / Same-Origin Policy ---
  'study.cors.title': 'Same-Origin Policy and CORS: who may read the response',
  'study.cors.summary':
    'The CORS analyzer shows the response headers and explains whether, and to whom, the browser grants a cross-origin read.',
  'study.cors.base.goal':
    'Understand the Same-Origin Policy and how CORS relaxes it in a controlled way.',
  'study.cors.base.how':
    'The Same-Origin Policy stops a page from reading responses from another origin (scheme, host and port). CORS relaxes it with response headers: Access-Control-Allow-Origin states which origins may read, Access-Control-Allow-Credentials whether to share cookies and tokens. The analyzer reads these headers and reports the browser decision. It sends no requests.',
  'study.cors.base.walkthrough':
    'Paste the headers: the analyzer recognises Origin and Access-Control-Allow-*.\nLook at Access-Control-Allow-Origin: a single origin, a * wildcard or the reflected origin?\nCheck Access-Control-Allow-Credentials: if it is true the authenticated response is shared.\nWeigh the combination: reflection plus credentials is the riskiest case.',
  'study.cors.base.mistakes':
    'Reflecting the Origin header to “make CORS work”: this authorizes every site.\nUsing Access-Control-Allow-Origin: * with credentials: browsers reject it and nothing works.\nMistaking the absence of CORS for an error: without CORS the Same-Origin Policy applies, which is safe.',
  'study.cors.advanced.internals':
    'The browser compares the request Origin with Access-Control-Allow-Origin. With credentials the * wildcard is not allowed: the exact origin and Access-Control-Allow-Credentials: true are required. Non-simple requests trigger an OPTIONS preflight that negotiates methods and headers before the real request.',
  'study.cors.advanced.standards':
    'Real reference: the Fetch Standard (WHATWG) and RFC 6454 (The Web Origin Concept). Weakness class: CWE-942 (Permissive Cross-domain Policy); OWASP A05:2021.',
  'study.cors.advanced.edge':
    'Null origin: produced by sandboxed iframes or data URIs; accepting it is almost a wildcard.\nMissing Vary: Origin with a dynamic allowlist: caches may serve the wrong header to other origins.\nAn allowlist that matches the request origin is indistinguishable from reflection in a single exchange.',
  'study.cors.advanced.correlation':
    'Correlate Access-Control-Allow-Origin with Access-Control-Allow-Credentials and with the sensitivity of the endpoint: a wildcard on public data differs from reflection on authenticated data. A permissive preflight (wildcard methods and headers) widens the surface.',
  'study.cors.advanced.limits':
    'The analyzer judges the headers you give it, not the real server: it does not know whether the allowlist is dynamic, whether Vary is set downstream, nor what data the endpoint returns. It does not prove that any data was exfiltrated.',
  'study.cors.checklist.pre':
    'Analyze headers of systems you are authorized to assess.\nClarify which origins have a legitimate need to read the response.',
  'study.cors.checklist.during':
    'Check whether Access-Control-Allow-Origin is specific, a wildcard or reflected.\nCheck Access-Control-Allow-Credentials and its combination with the origin.\nAssess the allowed methods and headers and the presence of a preflight.',
  'study.cors.checklist.post':
    'Verify the configuration with several origins, not just one.\nConfirm Vary: Origin when the allowlist is dynamic.',
  'study.cors.checklist.donts':
    'Do not reflect the origin for convenience.\nDo not share credentials with a wildcard or a reflected origin.\nDo not conclude that the absence of CORS is a defect.',

  // --- Encoding ---
  'study.encoding.title': 'Encodings: representation, not protection',
  'study.encoding.summary':
    'The decoding tools show what a string represents and are a reminder that encoding is not protection.',
  'study.encoding.base.goal':
    'Understand the difference between encoding and encryption, and why double encoding can bypass checks.',
  'study.encoding.base.how':
    'Base64, percent-encoding (URL) and hexadecimal are reversible representations: they turn bytes into transportable text. The tools decode them and show the result. No key is involved.',
  'study.encoding.base.walkthrough':
    'Paste the string and pick the right decoding tool.\nFor URL-decode, enable the double option when the input is encoded twice.\nRead the output: it is the represented content, not protected data.\nCompare it with the expected format to tell text from binary.',
  'study.encoding.base.mistakes':
    'Believing Base64 hides or protects data: anyone can reverse it.\nDecoding a different number of times than expected and misreading the result.\nAssuming printable bytes are always meaningful text.',
  'study.encoding.advanced.internals':
    'Base64 (RFC 4648) maps 3 bytes to 4 characters; the URL-safe variant uses - and _ instead of + and /. Percent-encoding (RFC 3986) represents bytes as %XX. Double encoding arises when a value is encoded twice: proxy and backend may decode it a different number of times, creating a canonicalization mismatch.',
  'study.encoding.advanced.standards':
    'Real references: RFC 4648 (Base64), RFC 3986 (percent-encoding and URI). Weakness categories: CWE-116 (improper output encoding), CWE-20 (improper input validation).',
  'study.encoding.advanced.edge':
    '%252e%252e%252f after two decodes becomes ../: a classic canonicalization bypass.\nHex bytes matching ASCII (e.g. 6465616462656566 → “deadbeef”) are ambiguous: text or binary marker.\nMixed encodings (URL inside Base64) require the correct decoding order.',
  'study.encoding.advanced.correlation':
    'Correlate the string with its origin and with the point where it will be interpreted: the same value is harmless or dangerous depending on how many times and where it is decoded.',
  'study.encoding.advanced.limits':
    'The tools show a deterministic transformation: they do not know where the data comes from, which system will interpret it, or how many times it will be decoded downstream. A decode proves no real access and no vulnerability.',
  'study.encoding.checklist.pre':
    'Use sample strings or data you are authorized to handle.\nEstablish the expected format and origin of the data.',
  'study.encoding.checklist.during':
    'Pick the right tool and the right number of decodes.\nCompare the output with the expected format.\nNote whether the result is ambiguous (text or binary).',
  'study.encoding.checklist.post':
    'Canonicalize exactly once, at a defined point, and validate before checks.\nConfirm the meaning with the data origin or other tools.',
  'study.encoding.checklist.donts':
    'Do not use encoding as a security measure.\nDo not infer intent or vulnerability from the decoded string alone.\nDo not treat a decoded path as real file access.',

  // --- Glossary ---
  'glossary.jwt.term': 'JWT (JSON Web Token)',
  'glossary.jwt.def':
    'A compact token with header, payload and signature, used to carry verifiable claims.',
  'glossary.claim.term': 'Claim',
  'glossary.claim.def':
    'A name-value pair in a JWT payload (e.g. sub, iss, exp).',
  'glossary.alg-none.term': 'alg: none',
  'glossary.alg-none.def':
    'An algorithm marking an unsecured JWS, i.e. with no signature: it proves no identity.',
  'glossary.hs256.term': 'HS256',
  'glossary.hs256.def':
    'An HMAC-SHA256 signature with a symmetric key shared between issuer and verifier.',
  'glossary.exp.term': 'exp',
  'glossary.exp.def':
    'The expiration claim (Expiration Time): the instant after which the token must not be accepted.',
  'glossary.signature-verification.term': 'Signature verification',
  'glossary.signature-verification.def':
    'A cryptographic check, with the issuer key, that a token is authentic and intact; decoding alone does not perform it.',
  'glossary.secure.term': 'Secure (cookie)',
  'glossary.secure.def':
    'An attribute that makes the cookie be sent only over HTTPS connections.',
  'glossary.httponly.term': 'HttpOnly',
  'glossary.httponly.def':
    'An attribute that prevents access to the cookie from JavaScript (document.cookie).',
  'glossary.samesite.term': 'SameSite',
  'glossary.samesite.def':
    'An attribute (Strict, Lax or None) controlling whether the cookie is sent on cross-site requests.',
  'glossary.host-prefix.term': '__Host- prefix',
  'glossary.host-prefix.def':
    'A prefix that enforces Secure, Path=/ and no Domain, binding the cookie to the exact host.',
  'glossary.csp.term': 'CSP (Content-Security-Policy)',
  'glossary.csp.def':
    'A header that restricts the sources from which a page may load scripts and other resources.',
  'glossary.unsafe-inline.term': 'unsafe-inline',
  'glossary.unsafe-inline.def':
    'A CSP value that allows inline scripts and styles, weakening XSS protection.',
  'glossary.nonce.term': 'nonce (CSP)',
  'glossary.nonce.def':
    'A random token authorizing a single legitimate inline block; it must be unique and unpredictable.',
  'glossary.default-src.term': 'default-src',
  'glossary.default-src.def':
    'The fallback CSP directive used when a more specific directive is missing.',
  'glossary.sop.term': 'Same-Origin Policy (SOP)',
  'glossary.sop.def':
    'A browser rule that stops a page from reading responses of another origin (scheme, host and port).',
  'glossary.cors.term': 'CORS (Cross-Origin Resource Sharing)',
  'glossary.cors.def':
    'A mechanism that, through response headers, relaxes the Same-Origin Policy in a controlled way for cross-origin reads.',
  'glossary.acao.term': 'Access-Control-Allow-Origin',
  'glossary.acao.def':
    'A response header stating which origin may read the response; the * wildcard only applies without credentials.',
  'glossary.acac.term': 'Access-Control-Allow-Credentials',
  'glossary.acac.def':
    'A header that authorizes sending and reading credentials (cookies, authorization headers) in cross-origin requests.',
  'glossary.preflight.term': 'Preflight (OPTIONS)',
  'glossary.preflight.def':
    'A preliminary OPTIONS request with which the browser negotiates methods and headers before a non-simple cross-origin request.',
  'glossary.origin-reflection.term': 'Origin reflection',
  'glossary.origin-reflection.def':
    'A configuration that echoes the received origin as allowed: in practice it authorizes any site.',
  'glossary.base64.term': 'Base64',
  'glossary.base64.def':
    'A reversible encoding that represents bytes as text; it is not encryption.',
  'glossary.percent-encoding.term': 'Percent-encoding',
  'glossary.percent-encoding.def':
    'URL encoding that represents bytes as %XX (RFC 3986).',
  'glossary.hex.term': 'Hexadecimal',
  'glossary.hex.def':
    'A base-16 representation of bytes; reversible and carrying no semantic meaning.',
  'glossary.canonicalization.term': 'Canonicalization',
  'glossary.canonicalization.def':
    'Reducing an input to its normal form before checks; inconsistent multiple decodes bypass it.',
};
