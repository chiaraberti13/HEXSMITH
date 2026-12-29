/**
 * Catalogo i18n (IT/EN) della navigazione a sette sezioni, della Panoramica, del
 * Glossario A–Z, del laboratorio Cookie e della Verifica. Parità di chiavi e di
 * segnaposto garantita da `index.test.ts`. Solo dati sintetici (domini `.test` /
 * `.example`); riferimenti: RFC 6265 / 6265bis, RFC 7519, CSP Level 3.
 */
type Catalog = Record<string, string>;

export const learningIt: Catalog = {
  'lab.term.title': 'Terminale virtuale',
  'lab.term.intro':
    'Un terminale con strumenti che si comportano come quelli veri: calcolano hash, leggono i byte e decodificano davvero, ma su file e host inventati. Il mondo è chiuso: solo comandi dell’elenco, niente pipe, nessuna rete reale.',
  'lab.term.sim': 'Simulazione',
  'lab.term.log': 'Output del terminale',
  'lab.term.input': 'Comando',
  'lab.term.run': 'Esegui',
  'lab.term.inert':
    'Mondo simulato: nessun comando raggiunge la rete o il tuo sistema. Usa Tab per completare e le frecce per la cronologia.',
  'lab.term.try': 'Comandi da provare',
  'lab.term.welcome':
    'Digita help per l’elenco dei comandi, oppure scegli un esempio qui sotto.',
  'lab.term.scenario':
    'Caso 001 (sintetico): hai ricevuto invoice.pdf da billing@consegna-demo.example. Indaga con gli strumenti, senza aprire nulla.',
  'lab.term.missions': 'Obiettivi dell’indagine',
  'lab.term.done': 'Completato',
  'lab.term.todo': 'Da fare',
  'lab.term.mission.file:invoice.pdf':
    'Controlla il tipo reale di invoice.pdf (file)',
  'lab.term.mission.sha256sum:invoice.pdf':
    'Calcola lo SHA-256 e confrontalo con quello pubblicato in note.txt (sha256sum)',
  'lab.term.mission.strings:invoice.pdf':
    'Estrai le stringhe leggibili e cerca indicatori (strings)',
  'lab.term.mission.dig:consegna-demo.example':
    'Risolvi il dominio del mittente (dig)',
  'lab.term.mission.openssl:consegna-demo.example':
    'Ispeziona il certificato TLS del dominio (openssl s_client)',
  'lab.term.debrief': 'Debrief',
  'lab.term.facts': 'Cosa hai osservato',
  'lab.term.cannot': 'Cosa NON puoi concludere',
  'lab.term.debrief.f1':
    'L’estensione dice .pdf ma i primi byte (MZ) indicano un eseguibile Windows.',
  'lab.term.debrief.f2':
    'L’hash calcolato non coincide con quello pubblicato dal fornitore.',
  'lab.term.debrief.f3':
    'Nel file compaiono un URL e un indirizzo IP, candidati come indicatori (IOC).',
  'lab.term.debrief.f4':
    'Il dominio ha TTL basso e nessun SPF; il certificato TLS è valido.',
  'lab.term.debrief.c1':
    'Che il file sia dannoso: tipo e hash incoerenti sono evidenze forti ma non un’analisi del comportamento.',
  'lab.term.debrief.c2':
    'Che il dominio sia affidabile solo perché ha un certificato valido: TLS prova cifratura e identità del nome, non l’onestà del sito.',
  'lab.term.debrief.c3':
    'Che l’IP trovato nel file sia un server attivo o attribuibile a qualcuno senza altre fonti.',
  'lab.term.next':
    'Passo successivo: annota fatti e ipotesi nel taccuino del laboratorio «Flusso HTTP» e redigi il report.',
  'lab.term.help.help': 'mostra i comandi disponibili',
  'lab.term.help.ls': 'elenca i file del caso',
  'lab.term.help.cat': 'mostra un file di testo',
  'lab.term.help.file': 'rileva il tipo reale dai byte iniziali',
  'lab.term.help.xxd': 'dump esadecimale (-l N byte)',
  'lab.term.help.strings': 'estrae stringhe leggibili',
  'lab.term.help.sha256sum': 'SHA-256 del file',
  'lab.term.help.sha1sum': 'SHA-1 del file (legacy)',
  'lab.term.help.md5sum': 'MD5 del file (legacy)',
  'lab.term.help.base64': 'codifica o decodifica (-d) un file',
  'lab.term.help.jwt': 'jwt decode <file>: decodifica, non verifica',
  'lab.term.help.curl': 'richiesta HTTP verso il mondo simulato (-I, -i)',
  'lab.term.help.dig': 'interroga la zona DNS simulata',
  'lab.term.help.openssl':
    'openssl s_client -connect host:443 (certificato simulato)',
  'lab.term.help.echo': 'stampa testo',
  'lab.term.help.clear': 'pulisce lo schermo',
  'hint.lab.terminal':
    'Terminale con strumenti reali su un mondo simulato: file, hash, DNS, TLS. Nessuna rete.',
  'lab.flow.title': 'Flusso HTTP: browser → WAF → server',
  'lab.flow.intro':
    'Un browser virtuale invia richieste sintetiche a un server simulato, dietro un WAF opzionale. Cambia i controlli difensivi, seleziona una richiesta, ispeziona intestazioni, log e differenze rispetto alla configurazione debole, poi annota fatti e ipotesi nel taccuino e produci un report. Nessun traffico reale viene inviato.',
  'lab.flow.controls': 'Controlli del server simulato',
  'lab.flow.preset.weak': 'Configurazione debole',
  'lab.flow.preset.hardened': 'Configurazione rafforzata',
  'lab.flow.cookie': 'Cookie di sessione',
  'lab.flow.csp': 'Content-Security-Policy',
  'lab.flow.csp.none': 'Assente',
  'lab.flow.csp.weak': 'Debole (consente script inline)',
  'lab.flow.csp.strict': 'Restrittiva',
  'lab.flow.cors': 'Politica CORS',
  'lab.flow.cors.none': 'Nessuna',
  'lab.flow.cors.reflect': 'Riflette qualsiasi origine con credenziali',
  'lab.flow.cors.allowlist': 'Elenco di origini consentite',
  'lab.flow.waf': 'WAF simulato',
  'lab.flow.waf.off': 'Spento',
  'lab.flow.waf.detect': 'Solo rilevamento',
  'lab.flow.waf.block': 'Blocco',
  'lab.flow.escape': 'Codifica dell’output nel contesto (pagina di ricerca)',
  'lab.flow.requests': 'Richieste del browser virtuale',
  'lab.flow.req.account': 'GET /account (JSON + cookie di sessione)',
  'lab.flow.req.search': 'GET /search?q=<marcatore inerte> (pagina HTML)',
  'lab.flow.req.profile': 'GET api…/profile da un’altra origine (CORS)',
  'lab.flow.diagram': 'Flusso della richiesta',
  'lab.flow.play.hint':
    'Esplora la sequenza già calcolata: seleziona un nodo raggiunto o avvia la riproduzione. Nessuna richiesta viene inviata.',
  'lab.flow.play.start': 'Avvia',
  'lab.flow.play.pause': 'Pausa',
  'lab.flow.play.step': 'Passo',
  'lab.flow.play.reset': 'Ripristina',
  'lab.flow.play.speed': 'Velocità',
  'lab.flow.play.ready': 'Pronto: scegli Avvia oppure Passo.',
  'lab.flow.play.running': 'In riproduzione',
  'lab.flow.play.complete': 'Sequenza conclusa',
  'lab.flow.play.paused': 'In pausa',
  'lab.flow.node.browser': 'Browser virtuale',
  'lab.flow.node.waf': 'WAF',
  'lab.flow.node.server': 'Server',
  'lab.flow.node.response': 'Risposta',
  'lab.flow.node.served': 'ha elaborato la richiesta',
  'lab.flow.node.skipped': 'non raggiunto',
  'lab.flow.sim': 'Simulazione',
  'lab.flow.panels': 'Pannelli',
  'lab.flow.tab.headers': 'Intestazioni',
  'lab.flow.tab.log': 'Log',
  'lab.flow.tab.compare': 'Confronto',
  'lab.flow.tab.notebook': 'Taccuino',
  'lab.flow.reqHeaders': 'Intestazioni della richiesta',
  'lab.flow.resHeaders': 'Intestazioni della risposta',
  'lab.flow.actor': 'Componente',
  'lab.flow.event': 'Evento',
  'lab.flow.log.request': 'Richiesta inviata',
  'lab.flow.log.waf.pass': 'Nessuna regola applicata',
  'lab.flow.log.waf.logged':
    'Regola demo-001 registrata, richiesta lasciata passare',
  'lab.flow.log.waf.blocked': 'Regola demo-001: richiesta bloccata (403)',
  'lab.flow.log.served': 'Risposta prodotta',
  'lab.flow.log.response': 'Risposta ricevuta',
  'lab.flow.log.pass': 'nessuna regola applicata',
  'lab.flow.log.logged': 'rilevamento registrato',
  'lab.flow.log.blocked': 'richiesta bloccata',
  'lab.flow.cmp.intro':
    'Differenze rispetto alla configurazione debole, per la richiesta selezionata.',
  'lab.flow.cmp.same':
    'Nessuna differenza: identico alla configurazione debole.',
  'lab.flow.cmp.status': 'Stato HTTP',
  'lab.flow.cmp.before': 'Debole (riferimento)',
  'lab.flow.cmp.after': 'Configurazione corrente',
  'lab.flow.cmp.added': 'Aggiunto',
  'lab.flow.cmp.removed': 'Rimosso',
  'lab.flow.cmp.changed': 'Modificato',
  'lab.flow.cmp.observation': 'Osservazione',
  'lab.flow.cmp.absent': 'Non presente',
  'lab.flow.cmp.count': '{n} differenze osservate',
  'lab.flow.obs.cookie.scriptReadable':
    'Il cookie è leggibile da script della pagina (manca HttpOnly).',
  'lab.flow.obs.cookie.scriptHidden':
    'Il cookie non è leggibile da script (HttpOnly).',
  'lab.flow.obs.cookie.crossSiteSent':
    'Il browser invia il cookie anche in richieste cross-site di tipo POST.',
  'lab.flow.obs.cookie.crossSiteBlocked':
    'Il browser non invia il cookie nelle richieste cross-site di tipo POST.',
  'lab.flow.obs.cookie.plainHttpSent':
    'Il cookie può viaggiare su HTTP non cifrato (manca Secure).',
  'lab.flow.obs.cookie.rejected':
    'Il browser rifiuterebbe questo cookie: combinazione di attributi non valida.',
  'lab.flow.obs.csp.absent':
    'Nessuna CSP: il browser non limita gli script della pagina.',
  'lab.flow.obs.csp.inlineAllowed':
    'La CSP consente script inline: non limita il contenuto riflesso.',
  'lab.flow.obs.csp.inlineBlocked':
    'La CSP bloccherebbe script inline, ma il contenuto resta non codificato nella pagina: la CSP non sostituisce la codifica dell’output.',
  'lab.flow.obs.reflect.raw':
    'Il parametro è riflesso senza codifica: il browser lo interpreterebbe come markup.',
  'lab.flow.obs.reflect.escaped':
    'Il parametro è riflesso come testo (codifica contestuale).',
  'lab.flow.obs.cors.reflects':
    'Il server riflette qualsiasi origine con credenziali: una pagina di un’altra origine potrebbe leggere la risposta.',
  'lab.flow.obs.cors.allowlisted':
    'Solo l’origine in elenco può leggere la risposta; il server ha comunque elaborato la richiesta.',
  'lab.flow.obs.cors.none':
    'Nessuna intestazione CORS: il browser non permette la lettura cross-origin, ma il server ha comunque elaborato la richiesta.',
  'lab.flow.obs.waf.off':
    'Il WAF è spento: nessuna traccia della richiesta con marcatore.',
  'lab.flow.obs.waf.logged':
    'Il WAF ha registrato la richiesta ma non l’ha fermata: un segnale non prova un exploit riuscito.',
  'lab.flow.obs.waf.blocked':
    'Il WAF ha bloccato la richiesta prima del server: il difetto dell’applicazione, se esiste, resta.',
  'lab.flow.evidence': 'Evidenze osservabili',
  'lab.flow.noEvidence':
    'Nessuna evidenza per questa richiesta con la configurazione attuale.',
  'lab.flow.limit':
    'Modello didattico: mostra cosa farebbe un browser o un server in un caso sintetico, non misura sistemi reali. Un’osservazione non prova da sola una vulnerabilità sfruttabile.',
  'lab.flow.inert':
    'Nessuna richiesta di rete viene inviata: indirizzi e intestazioni sono solo testo.',
  'lab.flow.nb.hyp': 'Nuova ipotesi',
  'lab.flow.nb.text': 'Testo',
  'lab.flow.nb.confidence': 'Confidenza',
  'lab.flow.nb.add': 'Aggiungi ipotesi',
  'lab.flow.nb.addFact': 'Aggiungi al taccuino come fatto',
  'lab.flow.nb.fact': 'Fatto',
  'lab.flow.nb.hypothesis': 'Ipotesi',
  'lab.flow.nb.remove': 'Rimuovi',
  'lab.flow.nb.empty':
    'Il taccuino è vuoto: aggiungi fatti dalle evidenze o formula ipotesi.',
  'lab.flow.conf.low': 'bassa',
  'lab.flow.conf.medium': 'media',
  'lab.flow.conf.high': 'alta',
  'lab.flow.rep.title': 'Report di analisi HTTP (dati sintetici)',
  'lab.flow.rep.scope': 'Perimetro',
  'lab.flow.rep.scopeText':
    'Richieste sintetiche a un server simulato; nessun traffico reale.',
  'lab.flow.rep.facts': 'Fatti osservati',
  'lab.flow.rep.hypotheses': 'Ipotesi',
  'lab.flow.rep.none': 'Nessuna voce',
  'lab.flow.rep.limits': 'Limiti',
  'lab.flow.rep.limitsText':
    'Le osservazioni derivano da un modello; l’assenza di evidenza non è prova di assenza.',
  'lab.flow.rep.confidence': 'confidenza',
  'lab.flow.rep.preview': 'Anteprima del report',
  'lab.flow.rep.format': 'Formato',
  'lab.flow.rep.format.md': 'Markdown',
  'lab.flow.rep.format.json': 'JSON',
  'lab.flow.rep.copy': 'Copia report',
  'hint.lab.flow':
    'Browser virtuale, WAF e server simulati: cambia i controlli e osserva le differenze. Nessun traffico reale.',
  'lab.access.title': 'Controllo degli accessi: IDOR',
  'lab.access.intro':
    'Un’API sintetica restituisce fatture. Scegli la policy del server, chi chiama e quale oggetto richiede, prevedi se i dati verranno divulgati e verifica. Nessuna richiesta reale: è solo il modello della decisione del server.',
  'lab.access.policy': 'Policy del server',
  'lab.access.policy.ui-only': 'Solo interfaccia (link nascosto)',
  'lab.access.policy.authn-only': 'Solo autenticazione',
  'lab.access.policy.ownership': 'Verifica di proprietà lato server',
  'lab.access.caller': 'Chi chiama',
  'lab.access.anonymous': 'Nessuna sessione',
  'lab.access.object': 'Oggetto richiesto',
  'lab.access.predict': 'Il server divulgherà la fattura?',
  'lab.access.reason.not-found': 'Oggetto inesistente: 404, nessun dato.',
  'lab.access.reason.no-session': 'Nessuna sessione valida: 401.',
  'lab.access.reason.owner': 'Il chiamante è il proprietario dell’oggetto.',
  'lab.access.reason.admin':
    'Il chiamante ha ruolo amministrativo, ammesso dalla policy.',
  'lab.access.reason.ui-hidden-only':
    'Il server si fida del client: nascondere il link non è un controllo.',
  'lab.access.reason.authenticated-only':
    'Il server verifica chi sei (autenticazione) ma non cosa puoi leggere (autorizzazione).',
  'lab.access.reason.not-owner':
    'Controllo di proprietà: accesso negato con 403.',
  'lab.access.broken':
    'Accesso non conforme: dati divulgati a chi non era autorizzato (IDOR / BOLA).',
  'lab.access.sound':
    'Decisione coerente con la regola «proprietario o amministratore».',
  'lab.access.limit':
    'Modello didattico: non prova che un sistema reale sia sicuro; richiede anche log, limiti di frequenza e test di regressione.',
  'hint.lab.access':
    'Confronta policy lato server su oggetti sintetici. Nessun endpoint reale.',
  'hint.lab.artifact':
    'Analizza artefatti sintetici con strumenti reali: firma, hash, stringhe, indicatori.',
  'lab.artifact.title': 'Esploratore di artefatti',
  'lab.artifact.intro':
    'Un esploratore di artefatti che calcola davvero: legge i byte, riconosce il tipo dalla firma, calcola gli hash ed estrae le stringhe e gli indicatori. Solo file inventati; nessun file viene aperto, eseguito o scaricato.',
  'lab.artifact.sim': 'Simulazione',
  'lab.artifact.pick': 'Artefatto',
  'lab.artifact.overview': 'Panoramica',
  'lab.artifact.size': 'Dimensione',
  'lab.artifact.bytes': '{n} byte',
  'lab.artifact.type': 'Tipo rilevato (dalla firma)',
  'lab.artifact.magic': 'Byte iniziali (magic)',
  'lab.artifact.ext': 'Estensione dichiarata vs firma',
  'lab.artifact.ext.claimed': 'Estensione del nome',
  'lab.artifact.ext.signature': 'Estensione attesa dalla firma',
  'lab.artifact.ext.match':
    'Coerenti: la firma corrisponde all’estensione dichiarata.',
  'lab.artifact.ext.mismatch':
    'Discordanti: i byte iniziali non corrispondono all’estensione del nome. L’estensione è solo un’etichetta.',
  'lab.artifact.ext.unknown':
    'Firma non riconosciuta: non si può decidere dall’estensione soltanto.',
  'lab.artifact.ext.note':
    'L’estensione e il nome sono scelti da chi crea il file: non sono una prova del contenuto. La firma descrive i byte, ma non il comportamento.',
  'lab.artifact.mime.extension': 'MIME atteso dall’estensione',
  'lab.artifact.mime.signature': 'MIME dedotto dalla firma (sniffing)',
  'lab.artifact.mime.note':
    'Un browser può “annusare” (sniffing) il tipo dai byte e ignorare il Content-Type dichiarato: se i due MIME divergono, il contenuto può essere interpretato in modo inatteso. L’header di risposta X-Content-Type-Options: nosniff disattiva lo sniffing.',
  'lab.artifact.hashes': 'Impronte (hash)',
  'lab.artifact.strings': 'Stringhe leggibili',
  'lab.artifact.strings.empty': 'Nessuna sequenza stampabile significativa.',
  'lab.artifact.iocs': 'Indicatori estratti',
  'lab.artifact.iocs.empty': 'Nessun indicatore riconosciuto nelle stringhe.',
  'lab.artifact.iocs.note':
    'Un indicatore è un’osservazione da verificare, non la prova di un comportamento malevolo: un URL o un IP presenti nei byte non dimostrano una connessione avvenuta.',
  'lab.artifact.ioc.url': 'URL',
  'lab.artifact.ioc.ipv4': 'IPv4',
  'lab.artifact.ioc.domain': 'Dominio',
  'lab.artifact.redact': 'Redazione degli indicatori',
  'lab.artifact.redact.none': 'Nessuna',
  'lab.artifact.redact.defang': 'Defang',
  'lab.artifact.redact.mask': 'Mascheratura',
  'lab.artifact.redact.report': 'Indicatori da condividere',
  'lab.artifact.redact.note':
    'Il defang neutralizza l’indicatore (hxxp, [.]) così non è cliccabile o recuperato dagli strumenti di chi legge; la mascheratura rimuove il valore e tiene solo il tipo. Trasformazioni locali su dati sintetici.',
  'lab.artifact.debrief': 'Debrief',
  'lab.artifact.debrief.observed': 'Cosa hai osservato',
  'lab.artifact.observed.o1':
    'Il tipo reale deriva dai byte iniziali, non dall’estensione del nome.',
  'lab.artifact.observed.o2':
    'Gli hash identificano i byte esatti e permettono il confronto con un riferimento autenticato.',
  'lab.artifact.observed.o3':
    'Le stringhe possono contenere URL, domini o IP sintetici, estratti come indicatori.',
  'lab.artifact.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.artifact.cannot.c1':
    'Che il file sia malevolo: un’estensione discordante o un indicatore non lo dimostrano.',
  'lab.artifact.cannot.c2':
    'Che una connessione sia avvenuta: un URL o un IP nei byte sono solo potenziali, da verificare altrove.',
  'lab.artifact.cannot.c3':
    'Che il file sia autentico: serve confrontare l’hash con un riferimento di cui ti fidi.',
  'hint.lab.websec':
    'Rifletti un valore sintetico in quattro contesti e osserva quale difesa lo rende inerte. Nessuna esecuzione.',
  'lab.websec.title': 'Laboratorio XSS: contesto e difesa',
  'lab.websec.intro':
    'Un valore controllato dall’attaccante viene riflesso in una pagina. La difesa giusta dipende dal contesto: lo stesso encoder può bloccare l’esecuzione in un punto e lasciarla intatta in un altro. Qui le codifiche sono reali e applicate a payload inventati; nulla viene eseguito, inviato o salvato: il laboratorio modella il parsing del browser, non lo esegue.',
  'lab.websec.sim': 'Simulazione',
  'lab.websec.context': 'Contesto di riflessione',
  'lab.websec.ctx.html': 'Corpo HTML',
  'lab.websec.ctx.attr': 'Attributo tra virgolette',
  'lab.websec.ctx.js': 'Stringa JavaScript',
  'lab.websec.ctx.url': 'URL in href',
  'lab.websec.payload': 'Valore immesso (sintetico)',
  'lab.websec.pl.script': 'Tag <script>',
  'lab.websec.pl.attr-breakout': 'Uscita da attributo',
  'lab.websec.pl.js-breakout': 'Uscita da stringa JS',
  'lab.websec.pl.url-scheme': 'Schema javascript:',
  'lab.websec.pl.benign': 'Valore benigno',
  'lab.websec.defense': 'Difesa (codifica dell’output)',
  'lab.websec.def.none': 'Nessuna (grezzo)',
  'lab.websec.def.html-encode': 'Codifica entità HTML',
  'lab.websec.def.js-encode': 'Escape stringa JS',
  'lab.websec.def.url-validate': 'Validazione schema URL',
  'lab.websec.def.sanitize': 'Sanitizer allowlist',
  'lab.websec.predict': 'Il valore verrà eseguito come codice?',
  'lab.websec.rendered': 'Sorgente che il browser interpreterebbe',
  'lab.websec.verdict.exec':
    'Eseguibile: il valore viene interpretato come codice in questo contesto.',
  'lab.websec.verdict.safe':
    'Inerte: il valore resta dato, non diventa codice.',
  'lab.websec.reason.exec-script':
    'Il valore introduce un nuovo elemento <script> o un gestore di evento: viene eseguito nel corpo della pagina.',
  'lab.websec.reason.exec-attr':
    'Una virgolette non codificata chiude l’attributo e consente di iniettare un tag o un gestore.',
  'lab.websec.reason.exec-js':
    'Una virgolette o la sequenza </script> esce dalla stringa o dall’elemento <script>, aprendo l’iniezione.',
  'lab.websec.reason.exec-url-scheme':
    'L’URL usa uno schema pericoloso (javascript:): all’attivazione del link esegue codice.',
  'lab.websec.reason.blocked-encode':
    'La codifica ha trasformato i metacaratteri del contesto (es. " → &quot;, < → &lt;): non possono più chiudere o aprire costrutti.',
  'lab.websec.reason.blocked-sanitize':
    'Il sanitizer ha rimosso il costrutto pericoloso (script/gestore): resta solo marcatura consentita.',
  'lab.websec.reason.blocked-url':
    'La validazione ha rifiutato lo schema non consentito e ha sostituito l’URL.',
  'lab.websec.reason.inert':
    'In questo contesto il valore non forma un costrutto eseguibile: resta dato.',
  'lab.websec.appropriate.yes': 'La difesa è adatta a questo contesto.',
  'lab.websec.appropriate.no':
    'Attenzione: questa difesa non è quella giusta per il contesto. Anche quando sembra funzionare, può fallire con un altro payload o corrompere il dato.',
  'lab.websec.reco': 'Codifica adatta a questo contesto:',
  'lab.websec.debrief': 'Debrief',
  'lab.websec.debrief.observed': 'Cosa hai osservato',
  'lab.websec.observed.o1':
    'La stessa difesa cambia effetto a seconda del contesto: la codifica entità HTML non neutralizza un URL javascript:.',
  'lab.websec.observed.o2':
    'Una difesa può bloccare l’esecuzione pur essendo lo strumento sbagliato per il contesto.',
  'lab.websec.observed.o3':
    'Non ogni <tag> nell’input è XSS: un valore benigno resta inerte anche senza difesa.',
  'lab.websec.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.websec.cannot.c1':
    'Che l’applicazione sia sicura: un contesto corretto non garantisce gli altri punti di output.',
  'lab.websec.cannot.c2':
    'Che il sanitizer di questo modello sia completo: una sanitizzazione reale richiede una libreria mantenuta e testata.',
  'lab.websec.cannot.c3':
    'Che l’assenza di esecuzione qui valga ovunque: servono test per ogni contesto e ogni payload.',
  'lab.websec.limit':
    'Modello didattico su dati sintetici: riproduce le regole di parsing del browser per un insieme chiuso di casi, non esegue codice e non sostituisce un test reale.',
  'hint.lab.sqli':
    'Inserisci un valore in una query, con o senza difesa, e osserva se ne cambia la struttura. Nessun database reale.',
  'lab.sqli.title': 'Laboratorio SQLi: struttura e parametri',
  'lab.sqli.intro':
    'Un valore controllato dall’utente entra in una query. Con la concatenazione di stringhe il valore può diventare codice e cambiare la struttura della query; una query parametrica lo lega come dato. Qui la query è costruita davvero e un tokenizer SQL reale decide se la struttura è cambiata rispetto a un valore benigno; non esiste alcun database e nulla viene eseguito.',
  'lab.sqli.sim': 'Simulazione',
  'lab.sqli.context': 'Contesto del parametro',
  'lab.sqli.ctx.string': 'Letterale stringa',
  'lab.sqli.ctx.numeric': 'Posizione numerica',
  'lab.sqli.payload': 'Valore immesso (sintetico)',
  'lab.sqli.pl.benign-string': 'Valore benigno',
  'lab.sqli.pl.tautology': 'Tautologia OR',
  'lab.sqli.pl.comment': 'Commento (--)',
  'lab.sqli.pl.union': 'UNION SELECT',
  'lab.sqli.pl.stacked': 'Query concatenata (;)',
  'lab.sqli.pl.benign-numeric': 'ID benigno',
  'lab.sqli.pl.numeric-tautology': 'Tautologia numerica',
  'lab.sqli.defense': 'Difesa',
  'lab.sqli.def.none': 'Nessuna (concat)',
  'lab.sqli.def.escape': 'Escape apici',
  'lab.sqli.def.parameterized': 'Query parametrica',
  'lab.sqli.predict': 'La query sarà iniettabile?',
  'lab.sqli.query': 'Query che il database riceverebbe',
  'lab.sqli.bound': 'Parametro associato',
  'lab.sqli.verdict.inj':
    'Iniettabile: il valore cambia la struttura della query.',
  'lab.sqli.verdict.safe':
    'Non iniettabile: il valore resta dato, la struttura non cambia.',
  'lab.sqli.effect.none':
    'Il valore è trattato come dato: la query ha la stessa struttura del caso benigno.',
  'lab.sqli.effect.tautology':
    'Condizione sempre vera iniettata (OR …=…): il filtro WHERE viene aggirato e seleziona righe non previste.',
  'lab.sqli.effect.comment':
    'Un commento (--) tronca il resto della query: i controlli successivi (es. la password) vengono ignorati.',
  'lab.sqli.effect.union':
    'Una UNION SELECT aggiunge righe scelte dall’attaccante: possibile esfiltrazione di dati da altre tabelle.',
  'lab.sqli.effect.stacked':
    'Una seconda istruzione viene concatenata (;): può eseguire comandi distinti come DROP TABLE.',
  'lab.sqli.effect.structure':
    'Il valore ha alterato la struttura della query in modo non previsto.',
  'lab.sqli.appropriate.yes': 'La difesa è robusta per questo contesto.',
  'lab.sqli.appropriate.no':
    'Attenzione: questa difesa non è quella robusta. L’escape degli apici può bastare in un letterale stringa ma è fragile e non fa nulla in un contesto numerico; solo la query parametrica (o una validazione di tipo rigorosa) è affidabile.',
  'lab.sqli.reco': 'Difesa robusta per questo contesto:',
  'lab.sqli.debrief': 'Debrief',
  'lab.sqli.debrief.observed': 'Cosa hai osservato',
  'lab.sqli.observed.o1':
    'La query parametrica lega il valore come dato: la struttura resta fissa con qualsiasi payload.',
  'lab.sqli.observed.o2':
    'L’escape degli apici neutralizza l’uscita dal letterale, ma non protegge un parametro numerico.',
  'lab.sqli.observed.o3':
    'L’iniezione è un cambiamento di struttura della query, non la semplice presenza di parole come OR o UNION.',
  'lab.sqli.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.sqli.cannot.c1':
    'Che l’applicazione sia sicura: ogni query e ogni punto di input vanno verificati singolarmente.',
  'lab.sqli.cannot.c2':
    'Che il payload funzioni su un database reale: dialetto, permessi e schema cambiano l’esito.',
  'lab.sqli.cannot.c3':
    'Che l’assenza di iniezione qui valga ovunque: servono test per ogni contesto e ogni dialetto.',
  'lab.sqli.limit':
    'Modello didattico su dati sintetici: un tokenizer SQL a insieme chiuso valuta la struttura della query, non esegue nulla e non sostituisce un test su un database reale.',
  'hint.lab.csrf':
    'Scegli da dove parte una richiesta di stato e quale difesa è attiva, e osserva se viene onorata con l’autorità della vittima. Nessun server reale.',
  'lab.csrf.title': 'Laboratorio CSRF: autorità ambientale e difese',
  'lab.csrf.intro':
    'Il CSRF sfrutta l’autorità ambientale: il cookie di sessione che il browser allega automaticamente. Qui si modella una richiesta che cambia stato, partita dal sito reale o da una pagina attaccante, e si decide — dalle regole reali dei cookie e dal controllo anti-CSRF del server — se viene onorata. Nessuna richiesta viene inviata: non esiste alcun server, si modella la decisione.',
  'lab.csrf.sim': 'Simulazione',
  'lab.csrf.origin': 'Origine della richiesta',
  'lab.csrf.origin.same-site': 'Stesso sito (app reale)',
  'lab.csrf.origin.cross-site': 'Sito attaccante',
  'lab.csrf.vector': 'Vettore',
  'lab.csrf.vector.form-post': 'POST da form',
  'lab.csrf.vector.link-get': 'GET da link (navigazione)',
  'lab.csrf.defense': 'Difesa',
  'lab.csrf.def.none': 'Nessuna',
  'lab.csrf.def.csrf-token': 'Token CSRF',
  'lab.csrf.def.origin-check': 'Verifica Origin',
  'lab.csrf.def.samesite-lax': 'SameSite=Lax',
  'lab.csrf.def.samesite-strict': 'SameSite=Strict',
  'lab.csrf.predict': 'La richiesta sarà onorata con l’autorità della vittima?',
  'lab.csrf.request': 'Richiesta modellata',
  'lab.csrf.cookie': 'Cookie di sessione allegato',
  'lab.csrf.accepts': 'Il server accetta (controllo anti-CSRF)',
  'lab.csrf.verdict.vuln':
    'Vulnerabile: una richiesta cross-site forgiata viene onorata con l’autorità della vittima.',
  'lab.csrf.verdict.safe':
    'Protetta: la richiesta cross-site forgiata non viene onorata.',
  'lab.csrf.verdict.legit':
    'Richiesta legittima dallo stesso sito: è l’app che funziona, non un CSRF.',
  'lab.csrf.reason.legit-same-site':
    'La richiesta parte dall’app stessa: cookie allegato e controllo superato. È il flusso normale.',
  'lab.csrf.reason.vulnerable-no-defense':
    'Nessuna difesa: il browser allega il cookie cross-site e il server accetta senza verifiche.',
  'lab.csrf.reason.vulnerable-lax-get-gap':
    'SameSite=Lax blocca il POST cross-site ma allega comunque il cookie su una GET top-level: un endpoint di stato che accetta GET resta esposto.',
  'lab.csrf.reason.blocked-token':
    'Il token sincronizzatore non è leggibile da un altro sito (SOP): la richiesta forgiata non può includerlo e viene rifiutata.',
  'lab.csrf.reason.blocked-origin':
    'Il server confronta l’header Origin: un’origine cross-site viene rifiutata.',
  'lab.csrf.reason.blocked-samesite':
    'Il cookie ha SameSite che ne impedisce l’invio cross-site: la richiesta arriva senza autorità.',
  'lab.csrf.appropriate.yes': 'La difesa è robusta per un endpoint di stato.',
  'lab.csrf.appropriate.no':
    'Attenzione: questa difesa non è robusta da sola. Nessuna difesa espone l’endpoint; SameSite=Lax lascia scoperta la GET top-level. Usa un token CSRF o una verifica dell’Origin (e non instradare cambi di stato via GET).',
  'lab.csrf.reco': 'Difese robuste per un endpoint di stato:',
  'lab.csrf.debrief': 'Debrief',
  'lab.csrf.debrief.observed': 'Cosa hai osservato',
  'lab.csrf.observed.o1':
    'Il CSRF dipende dall’autorità ambientale: il cookie allegato in automatico, non da credenziali lette dall’attaccante.',
  'lab.csrf.observed.o2':
    'Un token o una verifica dell’Origin rifiutano la richiesta anche quando il cookie è allegato.',
  'lab.csrf.observed.o3':
    'SameSite=Lax non copre una GET top-level che cambia stato: i verbi vanno usati correttamente (niente stato via GET).',
  'lab.csrf.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.csrf.cannot.c1':
    'Che l’app sia sicura: ogni endpoint che cambia stato va protetto e verificato singolarmente.',
  'lab.csrf.cannot.c2':
    'Che il cookie sia l’unica autorità: token nel body, header o CORS possono cambiare il quadro in casi reali.',
  'lab.csrf.cannot.c3':
    'Che il comportamento modellato valga per ogni browser e configurazione: i default SameSite e le eccezioni variano.',
  'lab.csrf.limit':
    'Modello didattico su dati sintetici: riproduce le regole dei cookie e il controllo del server per un insieme chiuso di casi, non invia richieste e non sostituisce un test reale.',
  'hint.lab.traffic':
    'Scorri una cattura sintetica di due flussi e seleziona un frame: i dissettori reali decodificano i byte (DNS, SNI TLS, intestazioni HTTP) su dati inventati. Nessuna cattura e nessuna rete reale.',
  'lab.traffic.title': 'Ispettore del traffico: cosa si vede sul filo',
  'lab.traffic.intro':
    'Una vista tipo Wireshark su una cattura sintetica di due flussi. I dissettori qui sotto sono parser reali dei formati di rete (messaggio DNS, estensione SNI del TLS, intestazioni HTTP) applicati solo a dati inventati (host `.example`, indirizzi RFC 5737). Niente viene catturato né inviato: non c’è rete. L’unico ingresso sono i byte della cattura.',
  'lab.traffic.sim': 'Simulazione',
  'lab.traffic.timeline': 'Linea temporale dei frame',
  'lab.traffic.flow': 'Flusso',
  'lab.traffic.kind.dns-query': 'Query DNS',
  'lab.traffic.kind.dns-response': 'Risposta DNS',
  'lab.traffic.kind.tls-clienthello': 'TLS ClientHello',
  'lab.traffic.kind.tls-appdata': 'TLS Application Data',
  'lab.traffic.kind.http-request': 'Richiesta HTTP',
  'lab.traffic.kind.http-response': 'Risposta HTTP',
  'lab.traffic.detail': 'Dettaglio del frame',
  'lab.traffic.opaque':
    'Record cifrato: il contenuto è opaco. Da questa cattura non si può dissezionare il payload: il TLS protegge i dati applicativi.',
  'lab.traffic.computed': 'calcolato dai byte',
  'lab.traffic.given': 'metadato',
  'lab.traffic.field.dns.qname': 'Nome richiesto (QNAME)',
  'lab.traffic.field.dns.qtype': 'Tipo di record',
  'lab.traffic.field.dns.answer': 'Indirizzo risolto',
  'lab.traffic.field.dns.ttl': 'TTL',
  'lab.traffic.field.tls.sni': 'SNI (server_name)',
  'lab.traffic.field.tls.version': 'Versione TLS',
  'lab.traffic.field.tls.cipher': 'Cifrario negoziato',
  'lab.traffic.field.http.method': 'Metodo',
  'lab.traffic.field.http.target': 'Percorso richiesto',
  'lab.traffic.field.http.host': 'Host',
  'lab.traffic.field.http.cookie': 'Cookie',
  'lab.traffic.field.http.status': 'Stato',
  'lab.traffic.field.http.ctype': 'Content-Type',
  'lab.traffic.analysis': 'Cosa è osservabile per flusso',
  'lab.traffic.host': 'Host di destinazione',
  'lab.traffic.sources': 'Dove trapela il nome',
  'lab.traffic.src.dns': 'Query DNS',
  'lab.traffic.src.sni': 'SNI TLS',
  'lab.traffic.src.http-host': 'Header Host',
  'lab.traffic.scheme.https': 'HTTPS (payload cifrato)',
  'lab.traffic.scheme.http': 'HTTP in chiaro',
  'lab.traffic.payload': 'Payload leggibile dalla cattura',
  'lab.traffic.payload.yes':
    'Sì: la richiesta e la risposta sono in chiaro sul filo (percorso, header, cookie compresi).',
  'lab.traffic.payload.no':
    'No: i dati applicativi sono cifrati; si vedono solo i metadati dell’handshake (SNI, certificato).',
  'lab.traffic.predict':
    'Puoi leggere il percorso della richiesta HTTPS (flusso A) da questa cattura?',
  'lab.traffic.verdict.opaque':
    'No: il payload del flusso A è cifrato. Il nome host trapela comunque da DNS e SNI, ma percorso, header e cookie restano opachi.',
  'lab.traffic.verdict.observable':
    'Sì: in questa cattura il payload è leggibile.',
  'lab.traffic.debrief': 'Debrief',
  'lab.traffic.debrief.observed': 'Cosa hai osservato',
  'lab.traffic.observed.o1':
    'Il nome di destinazione di un flusso HTTPS è in chiaro nella query DNS e nell’SNI del ClientHello, prima che la cifratura entri in funzione.',
  'lab.traffic.observed.o2':
    'Il frame TLS Application Data è opaco: i dissettori non ricavano nulla dai byte cifrati.',
  'lab.traffic.observed.o3':
    'Sul flusso HTTP in chiaro il parser legge metodo, percorso, header e cookie direttamente dal testo del messaggio.',
  'lab.traffic.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.traffic.cannot.c1':
    'Che il TLS nasconda la destinazione: protegge il payload, non i metadati (DNS, SNI) che rivelano l’host.',
  'lab.traffic.cannot.c2':
    'Che un host nella cattura sia stato visitato di proposito: potrebbe derivare da prefetch, risorse di terze parti o traffico in background.',
  'lab.traffic.cannot.c3':
    'Che il cookie o il percorso osservati siano sensibili o validi: sono dati inventati; servono altre fonti per attribuire o valutare il rischio.',
  'lab.traffic.limit':
    'Modello didattico su byte sintetici: i dissettori parsano formati reali (DNS, SNI, HTTP) su dati inventati, non catturano traffico e non sostituiscono un’analisi su una cattura reale.',
  'hint.lab.proxy':
    'Modifica una richiesta sintetica, scegli la modalità del WAF e osserva le firme reali ispezionare i byte (grezzi o normalizzati); poi il server simulato instrada ciò che passa. Nessun server reale.',
  'lab.proxy.title': 'Console proxy e WAF: intercetta, modifica, osserva',
  'lab.proxy.intro':
    'Un proxy intercettante su un mondo chiuso. Modifichi una richiesta sintetica; un WAF con un insieme chiuso di firme reali la ispeziona (sui byte grezzi o dopo normalizzazione), poi un server simulato instrada ciò che passa. Niente viene inviato: non c’è server né rete. Le firme sono grossolane — basate su parole chiave, come nei WAF deboli — così una codifica le elude e un testo benigno con una parola chiave genera un falso positivo.',
  'lab.proxy.sim': 'Simulazione',
  'lab.proxy.presets': 'Esempi',
  'lab.proxy.preset.benign': 'Benigno',
  'lab.proxy.preset.sqli-raw': 'SQLi in chiaro',
  'lab.proxy.preset.sqli-encoded': 'SQLi codificato',
  'lab.proxy.preset.admin': 'Rotta protetta',
  'lab.proxy.request': 'Richiesta da inoltrare',
  'lab.proxy.method': 'Metodo',
  'lab.proxy.path': 'Percorso',
  'lab.proxy.auth': 'Token di sessione',
  'lab.proxy.auth.none': 'Assente',
  'lab.proxy.auth.valid': 'Valido',
  'lab.proxy.auth.invalid': 'Non valido',
  'lab.proxy.wafmode': 'Modalità WAF',
  'lab.proxy.mode.off': 'Spento',
  'lab.proxy.mode.naive': 'Grezzo',
  'lab.proxy.mode.normalizing': 'Normalizzante',
  'lab.proxy.query': 'Parametro (controllato dall’utente)',
  'lab.proxy.predict': 'Il WAF bloccherà questa richiesta?',
  'lab.proxy.inspected': 'Stringa ispezionata dal WAF:',
  'lab.proxy.matched': 'Firme attivate:',
  'lab.proxy.nomatch': 'nessuna',
  'lab.proxy.verdict.blocked': 'Bloccata dal WAF',
  'lab.proxy.verdict.allowed': 'Inoltrata al server',
  'lab.proxy.verdict.bypass': 'Inoltrata: il WAF è stato eluso',
  'lab.proxy.reason.waf-blocked':
    'Il WAF ha trovato una firma e ha restituito 403 senza inoltrare la richiesta.',
  'lab.proxy.reason.auth-required':
    'Il WAF ha lasciato passare, ma la rotta protetta richiede un token valido: il server risponde 401.',
  'lab.proxy.reason.ok':
    'Il WAF ha lasciato passare e il server ha elaborato la richiesta (200).',
  'lab.proxy.flag.bypass':
    'Evasione: il payload è realmente malevolo (struttura di attacco nella query decodificata) ma il WAF grezzo non lo ha visto. Normalizza prima di confrontare.',
  'lab.proxy.flag.fp':
    'Falso positivo: la richiesta è benigna ma una firma grossolana ha agganciato una parola chiave. Le firme a sole parole chiave sovra-bloccano.',
  'lab.proxy.flag.sink':
    'Il payload ha raggiunto il sink applicativo: il WAF non ha bloccato e dietro c’è ancora codice vulnerabile. Il WAF è una mitigazione, non una correzione.',
  'lab.proxy.debrief': 'Debrief',
  'lab.proxy.debrief.observed': 'Cosa hai osservato',
  'lab.proxy.observed.o1':
    'Un WAF a firme confronta stringhe: ciò che ispeziona (grezzo o normalizzato) decide cosa riesce a vedere.',
  'lab.proxy.observed.o2':
    'La stessa struttura d’attacco, percent-encoded, elude il confronto grezzo ma viene colta dopo la decodifica.',
  'lab.proxy.observed.o3':
    'Una firma grossolana blocca testo benigno che contiene una parola chiave (falso positivo); lasciare passare non rende l’app sicura (il sink resta vulnerabile).',
  'lab.proxy.debrief.cannot': 'Cosa NON puoi concludere',
  'lab.proxy.cannot.c1':
    'Che un 200 significhi sicurezza: il WAF non corregge il codice dietro, dove il payload può comunque fare danno.',
  'lab.proxy.cannot.c2':
    'Che un blocco provi un attacco: una firma può agganciare input legittimi; servono contesto e verifica.',
  'lab.proxy.cannot.c3':
    'Che questo WAF valga per ogni evasione: normalizzazioni, codifiche multiple e varianti di protocollo cambiano il quadro nei WAF reali.',
  'lab.proxy.limit':
    'Modello didattico su dati sintetici: firme chiuse e decodifica reali su una query inventata; non inoltra richieste, non è un WAF di produzione e non sostituisce un test reale.',
  'lab.hmac.title': 'HMAC: autenticità',
  'lab.hmac.intro':
    'Confronta HMAC-SHA-256 su messaggi e chiavi dimostrativi. Nessun segreto reale.',
  'lab.hmac.variant': 'Configurazione candidata',
  'lab.hmac.variant0': 'Messaggio e chiave identici',
  'lab.hmac.variant1': 'Messaggio modificato',
  'lab.hmac.variant2': 'Chiave differente',
  'lab.hmac.predict': 'I codici HMAC coincideranno?',
  'lab.hmac.busy': 'Calcolo in corso…',
  'lab.hmac.error': 'Calcolo non disponibile.',
  'lab.hmac.reference': 'HMAC di riferimento',
  'lab.hmac.observed': 'HMAC osservato',
  'lab.hmac.equal': 'I codici coincidono.',
  'lab.hmac.different': 'I codici differiscono.',
  'lab.hmac.limit':
    'La garanzia dipende dalla segretezza della chiave; HMAC non identifica un singolo firmatario né impedisce il replay.',
  'hint.lab.hmac':
    'Confronta HMAC-SHA-256 su messaggi e chiavi dimostrativi. Nessun segreto reale.',
  'lab.hashing.title': 'Hashing: integrità',
  'lab.hashing.intro': 'Confronta SHA-256 con un riferimento sintetico noto.',
  'lab.hashing.variant': 'Documento candidato',
  'lab.hashing.variant0': 'Identico',
  'lab.hashing.variant1': 'Un carattere modificato',
  'lab.hashing.variant2': 'Spazio finale aggiunto',
  'lab.hashing.predict': 'I digest coincideranno?',
  'lab.hashing.busy': 'Calcolo in corso…',
  'lab.hashing.error': 'Calcolo non disponibile in questo ambiente.',
  'lab.hashing.reference': 'Digest di riferimento',
  'lab.hashing.observed': 'Digest osservato',
  'lab.hashing.equal': 'Digest coincidenti.',
  'lab.hashing.different': 'Digest diversi: i dati non coincidono.',
  'lab.hashing.limit':
    'La provenienza del riferimento deve essere verificata; il digest non autentica il mittente.',
  'hint.lab.hashing': 'Confronta SHA-256 con un riferimento sintetico noto.',
  'glossary.cat.hashing': 'Hashing',
  'assess.hashing-trust.q':
    'Un digest coincide con un valore ricevuto dallo stesso mittente non verificato. È provata l’origine?',
  'assess.hashing-collision.q':
    'Quale scelta per un nuovo controllo di integrità avversariale?',
  'hint.lab.http': 'Prevedi gli avvisi Host e confrontali con il parser.',
  'lab.http.title': 'HTTP: intestazione Host',
  'lab.http.intro':
    'Modifica Host, prevedi il report e confronta con il parser reale. Nessuna richiesta viene inviata.',
  'lab.http.host': 'Intestazione Host',
  'lab.http.single': 'Singola',
  'lab.http.missing': 'Assente',
  'lab.http.duplicate': 'Duplicata',
  'lab.http.predict': 'Il parser segnalerà un problema con Host?',
  'lab.http.noWarning': 'Nessun avviso Host in questo esempio.',
  'lab.http.limit':
    'Il report non prova autenticazione, compromissione o comportamento del server.',
  'lab.http.dt.title': 'DevTools · Rete',
  'lab.http.dt.sim': 'Simulazione',
  'lab.http.dt.network': 'Rete',
  'lab.http.dt.general': 'Generale',
  'lab.http.dt.requestUrl': 'URL della richiesta',
  'lab.http.dt.requestMethod': 'Metodo della richiesta',
  'lab.http.dt.requestHeaders': 'Intestazioni della richiesta',
  'lab.http.dt.noHost': '(nessuna intestazione Host)',
  'lab.http.dt.inert':
    'Pannello illustrativo: nessuna richiesta viene inviata.',
  'glossary.cat.http': 'HTTP',
  'assess.http-host.q': 'Due header Host: quale conclusione?',
  'assess.http-framing.q':
    'Il report segnala framing ambiguo: è provato un incidente?',
  // --- sezioni ---
  'nav.sections': 'Sezioni di Hexsmith',
  'nav.subsections': 'Sottosezioni',
  'section.overview': 'Dashboard',
  'section.guide': 'Manuale',
  'section.practice': 'Pratica',
  'section.tools': 'Strumenti',
  'section.labs': 'Laboratori',
  'section.simulations': 'Simulazioni',
  'section.glossary': 'Glossario',
  'overview.how.practice.desc':
    'Strumenti locali, laboratori interattivi e simulazioni su evidenze.',
  'overview.how.glossary.desc': 'Cerca i concetti e torna ai moduli collegati.',
  'overview.progress.title': 'I tuoi progressi nella verifica',
  'overview.progress.attempted': 'Quesiti affrontati',
  'overview.progress.correct': 'Ultimi esiti corretti',
  'overview.progress.resume': 'Apri il prossimo modulo da verificare',
  'overview.progress.review': 'Rivedi la verifica',
  'practice.recommended': 'Attività consigliata',
  'practice.recommended.desc':
    'Inizia dalle trasformazioni e confronta i dati di ingresso e di uscita, poi passa ai laboratori.',
  'practice.reset': 'Azzera filtri',
  'section.assessment': 'Verifica',
  'practice.lead':
    'Seleziona un’area, cerca un’attività e aprila direttamente. Strumenti locali, laboratori interattivi e simulazioni su dati sintetici.',
  'practice.group.tools.desc':
    'Trasforma, componi e ispeziona dati reali, tutto in locale.',
  'practice.group.labs.desc':
    'Un meccanismo alla volta: prevedi, prova e confronta col motore.',
  'practice.group.sims.desc':
    'Evidenze sintetiche da leggere: decidi e motiva la scelta.',
  'practice.categories': 'Categorie di pratica',
  'practice.all': 'Tutte',
  'practice.allStages': 'Tutti gli argomenti',
  'practice.switchLab': 'Cambia laboratorio',
  'practice.open': 'Apri',
  'practice.search': 'Cerca attività',
  'practice.results': 'Risultati',
  'practice.back': 'Torna al catalogo',
  'practice.crumb': 'Area pratica',
  'hint.practice':
    'Scegli una scheda: Strumenti per trasformare e ispezionare dati, Laboratori per capire un meccanismo, Simulazioni per decidere sulle evidenze. Da ogni scheda torni qui con un clic.',
  'hint.overview':
    'Parti da qui: il percorso didattico, la copertura dei contenuti e l’accesso rapido agli strumenti.',
  'hint.glossary':
    'Termini di sicurezza web in ordine alfabetico: cerca, filtra per categoria e salta al modulo di studio collegato.',
  'hint.assessment':
    'Esercizi basati su evidenze sintetiche: scegli la risposta più giustificata, anche quando è «dati insufficienti».',
  'hint.lab.cookie':
    'Cambia un attributo alla volta, prevedi cosa farà il browser e confronta la previsione con il motore.',

  // --- panoramica ---
  'overview.title': 'Laboratorio di sicurezza web e applicativa',
  'overview.chain.title': 'Percorso didattico',
  'overview.chain.desc':
    'Ogni modulo segue la catena Guida → Strumento → Laboratorio → Simulazione → Verifica. Dove un passaggio non è ancora disponibile è indicato come pianificato, non simulato.',
  'overview.col.module': 'Modulo',
  'overview.col.guide': 'Manuale',
  'overview.col.tool': 'Strumento',
  'overview.col.lab': 'Laboratorio',
  'overview.col.sim': 'Simulazione',
  'overview.col.assess': 'Verifica',
  'overview.open': 'Apri',
  'overview.planned': 'Pianificato',
  'overview.coverage':
    '{modules} moduli di studio · {labs} laboratori · {sims} casi di simulazione · {items} esercizi di verifica.',
  'search.title': 'Ricerca',
  'search.placeholder':
    'Cerca moduli, laboratori, simulazioni, termini, strumenti…',
  'search.results': 'Risultati della ricerca',
  'search.empty': 'Nessun risultato',
  'search.emptyHint': 'Prova un altro termine o controlla l’ortografia.',
  'search.kind.module': 'Modulo',
  'search.kind.lab': 'Laboratorio',
  'search.kind.glossary': 'Glossario',
  'search.kind.tool': 'Strumento',
  'search.kind.simulation': 'Simulazione',
  'progression.title': 'Percorso di apprendimento',
  'progression.desc':
    'Un ordine didattico reale: dai dati ai protocolli, poi ai controlli di sicurezza, fino alle vulnerabilità applicative. Ogni stadio poggia sul precedente; apri moduli e laboratori nell’ordine proposto.',
  'progression.modules': 'Moduli:',
  'progression.labs': 'Laboratori:',
  'progression.stage.data': 'Dati: rappresentazione e integrità',
  'progression.stage.data.desc':
    'Come i dati sono rappresentati e trasformati (codifiche, hashing) e cosa prova davvero un digest: la base per tutto il resto.',
  'progression.stage.protocols': 'Protocolli e comunicazioni web',
  'progression.stage.protocols.desc':
    'Come viaggiano le richieste: HTTP, DNS e TLS, cosa è in chiaro sul filo e cosa è protetto.',
  'progression.stage.controls': 'Sessioni, identità e controlli',
  'progression.stage.controls.desc':
    'Cookie, token, header e policy: i meccanismi che autenticano, autorizzano e limitano ciò che il browser può fare.',
  'progression.stage.vulnerabilities': 'Vulnerabilità e artefatti',
  'progression.stage.vulnerabilities.desc':
    'Come nascono XSS, SQLi e CSRF, come si confrontano configurazioni sicure e insicure, e come si analizzano artefatti e traffico.',
  'overview.tools.title': 'Accesso rapido agli strumenti',
  'overview.privacy':
    'Nessun input lascia il browser: niente account, niente invii, niente tracciamento.',
  'overview.eyebrow': 'Hexsmith',
  'overview.subtitle':
    'Impara a leggere i dati del web, a capire cosa dimostrano davvero e quale difesa serve — tutto nel browser, con dati sintetici.',
  'overview.hero.eyebrow': 'Inizia qui',
  'overview.hero.title': 'Ti diamo il benvenuto in Hexsmith',
  'overview.hero.ctaPrimary': 'Inizia il percorso',
  'overview.hero.ctaSecondary': 'Apri la guida',
  'overview.stats': 'Copertura e progressi',
  'overview.simCases': 'Casi simulati',
  'overview.statModules': 'Moduli',
  'overview.correct': 'Risposte corrette',
  'overview.attempted': 'svolti',
  'overview.openPractice': 'Apri la pratica',
  'overview.start.eyebrow': 'Percorso consigliato',
  'overview.start.title': 'Da dove iniziare',
  'overview.start.lead': 'Se inizi ora, segui questi tre passi in ordine.',
  'overview.start.cta': 'Continua dal Manuale',
  'overview.start.word': 'Passo',
  'overview.start.studia.name': 'Studia',
  'overview.start.studia.body': 'Leggi il primo modulo e segui gli esempi.',
  'overview.start.studia.cta': 'Apri la Guida',
  'overview.start.sperimenta.name': 'Sperimenta',
  'overview.start.sperimenta.body': 'Prova gli strumenti e i laboratori.',
  'overview.start.sperimenta.cta': 'Vai alla Pratica',
  'overview.start.verifica.name': 'Verifica',
  'overview.start.verifica.body': 'Metti alla prova quello che hai imparato.',
  'overview.start.verifica.cta': 'Apri la Verifica',
  'overview.start.note': 'I progressi sono salvati solo in questo browser.',
  'overview.how.laboratori.title': 'Laboratori',
  'overview.how.laboratori.desc':
    'Verifica meccanismi e controlli con esperimenti interattivi.',
  'overview.how.title': 'Scegli cosa fare',
  'overview.how.studia.title': 'Studia',
  'overview.how.studia.desc':
    'Brevi lezioni su due livelli, collegate al glossario e a una verifica commentata.',
  'overview.how.sperimenta.title': 'Strumenti',
  'overview.how.sperimenta.desc':
    'Strumenti reali nel browser: codifiche, hash, ispettori di token e header.',
  'overview.how.simula.title': 'Simulazioni',
  'overview.how.simula.desc':
    'Casi guidati su dati sintetici: osservi richieste, risposte e artefatti reali.',
  'overview.how.verifica.title': 'Verifica',
  'overview.how.verifica.desc':
    'Esercizi che spiegano ogni opzione e il metodo di ragionamento.',
  'overview.coverageNote':
    'Alcuni moduli non hanno ancora un laboratorio dedicato: nella guida sono indicati come «pianificati», mai simulati.',

  // --- glossario ---
  'glossary.title': 'Glossario',
  'glossary.search': 'Cerca un termine',
  'glossary.placeholder': 'Es. CSP, SameSite, HMAC',
  'glossary.clear': 'Cancella la ricerca',
  'glossary.reset': 'Azzera filtri',
  'glossary.footer': '{n} termini · IT/EN',
  'glossary.index': 'Vai alla lettera',
  'glossary.category': 'Categoria',
  'glossary.all': 'Tutte',
  'glossary.cat.token': 'Token',
  'glossary.cat.cookie': 'Cookie',
  'glossary.cat.csp': 'CSP',
  'glossary.cat.cors': 'CORS',
  'glossary.cat.encoding': 'Codifiche',
  'glossary.cat.crypto': 'Crittografia',
  'glossary.cat.dns': 'DNS',
  'glossary.cat.tls': 'TLS',
  'glossary.cat.vuln': 'Vulnerabilità',
  'glossary.cat.access': 'Controllo accessi',
  'glossary.count': '{n} di {total} termini',
  'glossary.empty': 'Nessun termine trovato',
  'glossary.emptyHint':
    'Cambia la ricerca o scegli un’altra categoria per vedere più termini.',
  'glossary.related': 'Moduli collegati',
  'glossary.standards': 'Standard di riferimento',
  'glossary.openModule': 'Manuale',

  // --- laboratori ---
  'lab.intro': 'Esperimento su un solo concetto: configura, prevedi, verifica.',
  'lab.cookie.title': 'Cookie: attributi e comportamento',
  'lab.playground.title': 'Defense Playground',
  'lab.yes': 'Sì',
  'lab.no': 'No',
  'lab.openGuide': 'Manuale',
  'lab.openSim': 'Simulazione',
  'lab.openAssess': 'Verifica',
  'lab.cookie.configure': 'Configura il cookie',
  'lab.cookie.presets': 'Configurazioni di partenza',
  'lab.cookie.preset.weak': 'Debole',
  'lab.cookie.preset.hardened': 'Solida',
  'lab.cookie.secure': 'Secure',
  'lab.cookie.httpOnly': 'HttpOnly',
  'lab.cookie.sameSite': 'SameSite',
  'lab.cookie.sameSite.unset': 'Non impostato',
  'lab.cookie.sameSite.Strict': 'Strict',
  'lab.cookie.sameSite.Lax': 'Lax',
  'lab.cookie.sameSite.None': 'None',
  'lab.cookie.hostPrefix': 'Prefisso __Host-',
  'lab.cookie.domain': 'Attributo Domain',
  'lab.cookie.header': 'Header Set-Cookie costruito (sintetico)',
  'lab.cookie.dt.title': 'DevTools · Applicazione',
  'lab.cookie.dt.sim': 'Simulazione',
  'lab.cookie.dt.cookies': 'Cookie',
  'lab.cookie.dt.name': 'Nome',
  'lab.cookie.dt.value': 'Valore',
  'lab.cookie.dt.domain': 'Dominio',
  'lab.cookie.dt.path': 'Percorso',
  'lab.cookie.dt.hostOnly': '(solo host)',
  'lab.cookie.dt.rejected':
    'Il browser ha rifiutato il cookie: nessuna voce memorizzata.',
  'lab.cookie.dt.inert':
    'Pannello illustrativo: nessun cookie viene memorizzato dal browser.',
  'lab.cookie.predict': 'Prevedi cosa farà il browser',
  'lab.cookie.fact.crossSitePost':
    'Il cookie viene inviato quando un altro sito invia una POST al tuo sito?',
  'lab.cookie.fact.crossSiteLink':
    'Il cookie viene inviato quando un utente segue un link da un altro sito (navigazione GET)?',
  'lab.cookie.fact.scriptRead':
    'Uno script nella pagina può leggere il cookie con document.cookie?',
  'lab.cookie.fact.plainHttp':
    'Il cookie viene inviato anche su una connessione HTTP non cifrata?',
  'lab.cookie.fact.subdomains': 'Il cookie viene inviato anche ai sottodomini?',
  'lab.cookie.check': 'Confronta',
  'lab.cookie.reset': 'Azzera',
  'lab.cookie.needAll':
    'Rispondi a tutte le domande per confrontare la tua previsione con il motore.',
  'lab.cookie.result': 'Esito',
  'lab.cookie.yourGuess': 'Tua previsione',
  'lab.cookie.expected': 'Motore',
  'lab.cookie.match': 'Corretta',
  'lab.cookie.mismatch': 'Da rivedere',
  'lab.cookie.score': '{ok} previsioni corrette su {n}.',
  'lab.cookie.rejected.hostPrefixRules':
    'Il browser rifiuta questo cookie: il prefisso __Host- richiede Secure, Path=/ e nessun attributo Domain.',
  'lab.cookie.rejected.noneNeedsSecure':
    'Il browser rifiuta questo cookie: SameSite=None è accettato solo insieme a Secure.',
  'lab.cookie.reason.rejected':
    'Il cookie non viene memorizzato, quindi non viene mai inviato né letto.',
  'lab.cookie.reason.sameSiteNone':
    'SameSite=None: il cookie accompagna anche le richieste tra siti diversi.',
  'lab.cookie.reason.sameSiteLaxDefault':
    'SameSite assente: i browser moderni applicano Lax per impostazione predefinita (il comportamento varia per browser e versione).',
  'lab.cookie.reason.sameSiteLax':
    'SameSite=Lax: il cookie viaggia solo con navigazioni di primo livello in GET, non con POST tra siti.',
  'lab.cookie.reason.sameSiteStrict':
    'SameSite=Strict: il cookie non viene mai inviato nelle richieste provenienti da un altro sito.',
  'lab.cookie.reason.httpOnlySet':
    'HttpOnly: il cookie è nascosto a document.cookie, quindi a uno script iniettato.',
  'lab.cookie.reason.httpOnlyMissing':
    'HttpOnly assente: qualunque script eseguito nella pagina può leggere il cookie.',
  'lab.cookie.reason.secureSet': 'Secure: il cookie viaggia solo su HTTPS.',
  'lab.cookie.reason.secureMissing':
    'Secure assente: il cookie può essere inviato anche su HTTP in chiaro.',
  'lab.cookie.reason.domainSet':
    'Domain impostato: il cookie è condiviso con tutti i sottodomini.',
  'lab.cookie.reason.hostOnly':
    'Nessun Domain: il cookie resta legato al solo host che lo ha impostato.',
  'lab.cookie.note':
    'Il laboratorio descrive il comportamento dei browser moderni (RFC 6265bis); i dettagli variano per browser e versione. È una simulazione didattica: non prova la sicurezza di un’applicazione reale.',

  // --- guida (collegamenti) ---
  'study.openLab': 'Laboratorio',
  'study.openAssess': 'Verifica',
  'study.labsTitle': 'Pratica collegata',

  // --- verifica ---
  'assess.hashing-trust.o0':
    'Sì: la coincidenza dimostra che il valore proviene dal mittente',
  'assess.hashing-trust.w0': 'Il valore non autentica il mittente.',
  'assess.hashing-trust.o1':
    'È provata una modifica del contenuto durante il trasferimento',
  'assess.hashing-trust.w1': 'La coincidenza non dimostra modifica.',
  'assess.hashing-trust.o2':
    'No: la coincidenza non basta, serve verificare la provenienza del riferimento',
  'assess.hashing-trust.w2': 'Verifica la provenienza del riferimento.',
  'assess.hashing-trust.o3':
    'Sì, perché il digest è calcolato con SHA-256, un algoritmo robusto',
  'assess.hashing-trust.w3':
    'La robustezza dell’algoritmo non dice chi ha fornito il riferimento: un valore non autenticato può essere sostituito insieme al file.',
  'assess.hashing-collision.o0': 'SHA-256 con riferimento autenticato',
  'assess.hashing-collision.w0':
    'Algoritmo e riferimento sono entrambi rilevanti.',
  'assess.hashing-collision.o1': 'MD5 con riferimento autenticato',
  'assess.hashing-collision.w1': 'MD5 ha collisioni note.',
  'assess.hashing-collision.o2': 'SHA-256 senza riferimento autenticato',
  'assess.hashing-collision.w2':
    'Senza un riferimento autenticato chi altera il file può ricalcolare e sostituire anche il digest: l’algoritmo da solo non basta.',
  'assess.hashing-collision.o3': 'SHA-1 con riferimento autenticato',
  'assess.hashing-collision.w3':
    'SHA-1 ha collisioni pratiche dimostrate: non è adatto contro un avversario, anche con un riferimento autenticato.',
  'assess.http-host.o0': 'Accesso autorizzato',
  'assess.http-host.w0': 'Host non autentica.',
  'assess.http-host.o1': 'Compromissione certa',
  'assess.http-host.w1': 'Il dato non prova compromissione.',
  'assess.http-host.o2': 'Cache poisoning confermato',
  'assess.http-host.w2':
    'Host duplicati sono un indicatore da approfondire: per parlare di cache poisoning servono la risposta della cache e la chiave di cache.',
  'assess.http-host.o3': 'Richiesta non valida',
  'assess.http-host.w3': 'HTTP/1.1 richiede un solo Host.',
  'assess.http-framing.o0':
    'Sì: un framing ambiguo prova da solo che c’è stato un incidente',
  'assess.http-framing.w0': 'Manca evidenza del comportamento reale.',
  'assess.http-framing.o1':
    'Dati insufficienti: servono evidenze autorizzate su proxy e server',
  'assess.http-framing.w1': 'Servono evidenze autorizzate del proxy e server.',
  'assess.http-framing.o2':
    'No: un framing ambiguo non comporta alcun rischio per l’applicazione',
  'assess.http-framing.w2': 'Il rischio non è escluso.',
  'assess.http-framing.o3':
    'Sì: Content-Length e Transfer-Encoding insieme provano lo smuggling',
  'assess.http-framing.w3':
    'La coppia di header è un indicatore: lo smuggling richiede che proxy e server la interpretino in modo diverso, e questo va osservato.',
  'assess.cookie-httponly.o0':
    'Che un attaccante ha già rubato la sessione usando uno script iniettato.',
  'assess.cookie-httponly.w0':
    'L’header descrive una configurazione, non un evento. Per parlare di furto servono log di uso anomalo della sessione.',
  'assess.cookie-httponly.o1':
    'Che uno script nella pagina può leggere il cookie con document.cookie.',
  'assess.cookie-httponly.w1':
    'HttpOnly è assente: la configurazione espone il cookie agli script. È un’esposizione, non la prova di un furto.',
  'assess.cookie-httponly.o2':
    'Che il cookie è sicuro perché Path=/ ne limita l’uso a tutto il sito.',
  'assess.cookie-httponly.w2':
    'Path limita a quali percorsi viene inviato il cookie, ma non è un controllo di sicurezza contro lettura o intercettazione.',
  'assess.cookie-httponly.o3':
    'Che il cookie non è leggibile da JavaScript perché è un cookie di sessione.',
  'assess.cookie-httponly.w3':
    'Essere un cookie di sessione (senza Expires) riguarda la durata: senza HttpOnly document.cookie lo legge comunque.',
  'assess.cookie-secure.o0': 'HttpOnly.',
  'assess.cookie-secure.w0':
    'HttpOnly nasconde il cookie agli script; non controlla il canale su cui viene inviato.',
  'assess.cookie-secure.o1': 'SameSite=Lax.',
  'assess.cookie-secure.w1':
    'SameSite riguarda le richieste tra siti diversi, non la cifratura del canale.',
  'assess.cookie-secure.o2': 'SameSite=Strict.',
  'assess.cookie-secure.w2':
    'Strict limita l’invio nelle richieste tra siti, ma un link http:// verso lo stesso sito può ancora inviare il cookie in chiaro.',
  'assess.cookie-secure.o3': 'Secure.',
  'assess.cookie-secure.w3':
    'Secure fa inviare il cookie solo su connessioni HTTPS. Va unito a HSTS per ridurre i link in chiaro.',
  'assess.cookie-lax-post.o0':
    'No: Lax invia il cookie solo nelle navigazioni di primo livello in GET.',
  'assess.cookie-lax-post.w0':
    'Corretto. Attenzione ai limiti: un GET con effetti collaterali resta raggiungibile, quindi Lax non sostituisce i token anti-CSRF.',
  'assess.cookie-lax-post.o1':
    'Sì, SameSite=Lax invia sempre il cookie anche nelle POST di altri siti.',
  'assess.cookie-lax-post.w1':
    'Lax non invia il cookie nelle POST tra siti: è proprio ciò che riduce il rischio di CSRF.',
  'assess.cookie-lax-post.o2':
    'Dipende da HttpOnly, che controlla se il cookie accompagna le richieste.',
  'assess.cookie-lax-post.w2':
    'HttpOnly riguarda la lettura da script, non l’invio del cookie nelle richieste.',
  'assess.cookie-lax-post.o3':
    'No: Lax blocca il cookie anche nelle navigazioni GET che arrivano da un altro sito.',
  'assess.cookie-lax-post.w3':
    'Lax consente proprio le navigazioni di primo livello in GET: è il caso che resta raggiungibile.',
  'assess.cookie-host-limits.o0':
    'Che le sessioni sono al sicuro da ogni attacco, perché ogni attributo di protezione è presente.',
  'assess.cookie-host-limits.w0':
    'Una configurazione solida riduce rischi specifici; non esiste «al sicuro da ogni attacco» e un header non lo dimostra.',
  'assess.cookie-host-limits.o1':
    'Nulla: i dati sono insufficienti anche per valutare la configurazione del cookie.',
  'assess.cookie-host-limits.w1':
    'Per valutare gli attributi del cookie i dati bastano: sono tutti nell’header. Mancano invece evidenze sul resto dell’applicazione.',
  'assess.cookie-host-limits.o2':
    'Che il cookie è ben configurato, ma non si può dedurre che l’intera applicazione sia sicura.',
  'assess.cookie-host-limits.w2':
    'Corretto: la configurazione è valutabile e solida, ma non si può estendere la conclusione all’intera applicazione.',
  'assess.cookie-host-limits.o3':
    'Che il prefisso __Host- rende la sessione immune da XSS e da ogni uso non autorizzato.',
  'assess.cookie-host-limits.w3':
    '__Host- vincola Secure, Path=/ e assenza di Domain; HttpOnly limita la lettura, ma uno script iniettato può comunque agire nella sessione.',
  'assess.jwt-alg-none.o0':
    'Che il contenuto del token è cifrato e può essere letto solo dal server.',
  'assess.jwt-alg-none.w0':
    'Un JWT firmato non è cifrato: il payload è leggibile da chiunque lo possieda.',
  'assess.jwt-alg-none.o1':
    'Che è la modalità più sicura, perché non dipende dalla custodia di alcuna chiave.',
  'assess.jwt-alg-none.w1':
    'Senza firma nessuno può garantire chi ha emesso il token: è l’opposto di sicuro.',
  'assess.jwt-alg-none.o2':
    'Che il token è firmato con una chiave vuota, quindi vale solo per i test.',
  'assess.jwt-alg-none.w2':
    'Con alg=none non c’è né firma né chiave: un segreto vuoto con HS256 sarebbe un difetto diverso e andrebbe mostrato dall’header.',
  'assess.jwt-alg-none.o3':
    'Che il token non è firmato: chi lo accetta non può verificarne l’autenticità.',
  'assess.jwt-alg-none.w3':
    'Corretto. I server devono rifiutare alg=none e accettare solo gli algoritmi attesi.',
  'assess.jwt-decode-not-verify.o0':
    'Sì: se il payload si legge, il token è autentico e non è stato alterato.',
  'assess.jwt-decode-not-verify.w0':
    'Il payload è solo codificato: chiunque può leggerlo o costruirne uno uguale. Non prova l’autenticità.',
  'assess.jwt-decode-not-verify.o1':
    'No: decodificare non verifica la firma; serve la chiave dell’emittente.',
  'assess.jwt-decode-not-verify.w1':
    'Corretto. La verifica della firma è un passaggio distinto, fatto con la chiave giusta.',
  'assess.jwt-decode-not-verify.o2':
    'Solo se l’algoritmo è HS256, perché usa un segreto condiviso.',
  'assess.jwt-decode-not-verify.w2':
    'Qualunque algoritmo richiede una verifica esplicita; leggere il payload non la sostituisce mai.',
  'assess.jwt-decode-not-verify.o3':
    'Sì, se il claim iss corrisponde all’emittente che ci si aspetta.',
  'assess.jwt-decode-not-verify.w3':
    'iss lo scrive anche chi falsifica il token: senza verifica della firma non prova alcuna provenienza.',
  'assess.jwt-expired-ok.o0':
    'Che il server ignora exp: una vulnerabilità confermata dal solo codice di risposta 200.',
  'assess.jwt-expired-ok.w0':
    'Un 200 su un endpoint che potrebbe essere pubblico non dimostra che exp venga ignorato.',
  'assess.jwt-expired-ok.o1':
    'Che il token è stato rubato e riutilizzato da un attaccante dopo la scadenza.',
  'assess.jwt-expired-ok.w1':
    'Un token scaduto non indica un furto; il log non contiene alcuna prova sull’origine del token.',
  'assess.jwt-expired-ok.o2':
    'Che i dati non bastano: manca la richiesta completa e non si sa se l’endpoint richieda login.',
  'assess.jwt-expired-ok.w2':
    'Corretto: non si dichiara una vulnerabilità senza evidenze. Si indicano i dati mancanti e come verificarli in un ambiente di test.',
  'assess.jwt-expired-ok.o3':
    'Che l’endpoint usa quasi certamente una cache che risponde ignorando del tutto l’autenticazione.',
  'assess.jwt-expired-ok.w3':
    'Una cache è una spiegazione possibile, non dimostrata: il log non mostra alcun header di cache.',
  'assess.csp-unsafe-inline.o0':
    "'unsafe-inline' consente script inline, quindi molte XSS restano eseguibili.",
  'assess.csp-unsafe-inline.w0':
    'Corretto. Meglio nonce o hash per gli script inline necessari.',
  'assess.csp-unsafe-inline.o1':
    'Blocca tutti gli script della pagina, compresi quelli serviti dallo stesso sito.',
  'assess.csp-unsafe-inline.w1':
    'Gli script dello stesso sito sono permessi: la policy non li blocca.',
  'assess.csp-unsafe-inline.o2':
    "'self' consente script provenienti da qualunque dominio, anche esterno.",
  'assess.csp-unsafe-inline.w2':
    "'self' significa la sola origine della pagina, non qualunque dominio.",
  'assess.csp-unsafe-inline.o3':
    "Che 'self' impedisce anche le richieste fetch verso le API dello stesso sito.",
  'assess.csp-unsafe-inline.w3':
    "connect-src ricade su default-src 'self' e consente le richieste verso la stessa origine: non vengono bloccate.",
  'assess.csp-nonce.o0':
    'Un nonce casuale per risposta (o l’hash dello script) in script-src.',
  'assess.csp-nonce.w0':
    'Corretto: solo lo script con il nonce (o l’hash) atteso viene eseguito.',
  'assess.csp-nonce.o1':
    'Aggiungere * a script-src, così lo script inline viene eseguito.',
  'assess.csp-nonce.w1':
    '* consente script da qualsiasi origine: annulla il beneficio della policy.',
  'assess.csp-nonce.o2':
    'Disattivare la CSP su quella pagina, così lo script non viene bloccato.',
  'assess.csp-nonce.w2':
    'Senza CSP perdi un livello di difesa per l’intera pagina.',
  'assess.csp-nonce.o3':
    'Un nonce fisso scritto nell’HTML e riusato a ogni risposta della pagina.',
  'assess.csp-nonce.w3':
    'Un nonce prevedibile o riusato può essere copiato in uno script iniettato: deve essere casuale per ogni risposta.',
  'assess.csp-redirect.o0':
    'Dichiari la pagina vulnerabile a XSS, perché l’analizzatore non ha trovato alcuna CSP.',
  'assess.csp-redirect.w0':
    'L’assenza di CSP non è di per sé una vulnerabilità e qui non hai nemmeno la risposta rilevante.',
  'assess.csp-redirect.o1':
    'Ignori il segnale: gli analizzatori automatici producono molti falsi positivi.',
  'assess.csp-redirect.w1':
    'Ignorarlo non è proporzionato: il segnale va verificato, non scartato.',
  'assess.csp-redirect.o2':
    'Controlli la risposta finale HTML: la policy può trovarsi sul 200, non sul redirect.',
  'assess.csp-redirect.w2':
    'Corretto: serve l’evidenza giusta prima di concludere, poi si valuta se manca davvero la difesa.',
  'assess.csp-redirect.o3':
    'Aggiungi subito la CSP alla risposta 301 così da chiudere la segnalazione dell’analizzatore.',
  'assess.csp-redirect.w3':
    'La CSP protegge il documento HTML che il browser renderizza: su un 301 non si applica alla pagina finale.',
  'assess.cors-sop-default.o0':
    'La lettura riesce: senza header CORS tutto è permesso.',
  'assess.cors-sop-default.w0':
    'Al contrario: senza header CORS la lettura cross-origin è negata, non permessa.',
  'assess.cors-sop-default.o1':
    'Il browser blocca la lettura cross-origin: vale la Same-Origin Policy.',
  'assess.cors-sop-default.w1':
    'Corretto: la Same-Origin Policy è il default sicuro; CORS serve ad allentarla in modo esplicito.',
  'assess.cors-sop-default.o2': 'La richiesta non parte affatto.',
  'assess.cors-sop-default.w2':
    'La richiesta può partire (il server la riceve): è la lettura della risposta a essere bloccata.',
  'assess.cors-sop-default.o3':
    'La richiesta è sempre preceduta da una preflight OPTIONS che il server rifiuta.',
  'assess.cors-sop-default.w3':
    'La preflight riguarda le richieste non semplici: un GET semplice parte senza e solo la lettura viene bloccata.',
  'assess.cors-reflection.o0':
    'Nessun rischio: l’origine combacia con quella della richiesta, quindi è un’allowlist corretta.',
  'assess.cors-reflection.w0':
    'Da un solo scambio la riflessione è indistinguibile da un’allowlist: con le credenziali va evitata.',
  'assess.cors-reflection.o1':
    'Il browser ignora sempre le credenziali nelle richieste CORS, quindi non c’è esposizione.',
  'assess.cors-reflection.w1':
    'Le credenziali sono condivise proprio quando Access-Control-Allow-Credentials è true.',
  'assess.cors-reflection.o2':
    'Il rischio è teorico: il browser rifiuta ogni valore che non sia un’origine configurata.',
  'assess.cors-reflection.w2':
    'Il browser non sa come il server ha scelto il valore: accetta l’origine riflessa se coincide con quella della richiesta.',
  'assess.cors-reflection.o3':
    'Riflettere l’origine con le credenziali autorizza ogni sito a leggere risposte autenticate.',
  'assess.cors-reflection.w3':
    'Corretto: la riflessione autorizza ogni origine, perché ciascuna vede la propria rimandata indietro.',
  'assess.cors-wildcard-scope.o0':
    'Sì, sempre: il jolly è una vulnerabilità in ogni caso, anche con dati pubblici.',
  'assess.cors-wildcard-scope.w0':
    'Non è automatico: su dati pubblici il jolly senza credenziali è spesso accettabile.',
  'assess.cors-wildcard-scope.o1':
    'Dipende: senza credenziali conta la sensibilità dei dati che l’endpoint espone.',
  'assess.cors-wildcard-scope.w1':
    'Corretto: serve conoscere la sensibilità dei dati prima di concludere.',
  'assess.cors-wildcard-scope.o2':
    'No, mai: il jolly senza credenziali è sempre sicuro, qualunque dato restituisca.',
  'assess.cors-wildcard-scope.w2':
    'Non è garantito: se l’endpoint restituisce dati non pubblici il jolly li espone a chiunque.',
  'assess.cors-wildcard-scope.o3':
    'Sì: con * il browser invia comunque i cookie dell’utente verso qualsiasi sito.',
  'assess.cors-wildcard-scope.w3':
    'Con Access-Control-Allow-Origin: * il browser non consente le richieste con credenziali: la combinazione è vietata da Fetch.',
  'assess.encoding-base64.o0':
    'Sì: Base64 è una codifica reversibile e senza chiave, non cifra nulla.',
  'assess.encoding-base64.w0':
    'Corretto. Per la riservatezza serve una cifratura vera, con gestione delle chiavi.',
  'assess.encoding-base64.o1':
    'No: Base64 è una forma di cifratura, perché il testo risulta illeggibile a occhio.',
  'assess.encoding-base64.w1':
    'Base64 non usa alcuna chiave: chiunque la decodifica.',
  'assess.encoding-base64.o2':
    'Solo se è la variante URL-safe, che usa un alfabeto diverso e più sicuro.',
  'assess.encoding-base64.w2':
    'La variante URL-safe cambia l’alfabeto, non la natura della trasformazione.',
  'assess.encoding-base64.o3':
    'No: Base64 con padding corretto è una cifratura debole, simile a ROT13.',
  'assess.encoding-base64.w3':
    'Né Base64 né ROT13 sono cifrature: senza chiave non c’è riservatezza, anche se il testo sembra offuscato.',
  'assess.encoding-double.o0':
    'Un errore del database che ha restituito il testo già codificato due volte.',
  'assess.encoding-double.w0':
    'Nulla nella stringa indica un errore del database: è una sequenza percentuale riconoscibile.',
  'assess.encoding-double.o1':
    'Il testo è stato cifrato dal server prima di essere scritto nel log applicativo.',
  'assess.encoding-double.w1':
    'La codifica percentuale non cifra: è reversibile senza chiave.',
  'assess.encoding-double.o2':
    'Una SQL injection già eseguita con successo e registrata dal sistema di log.',
  'assess.encoding-double.w2':
    '%253Cb%253E si decodifica in <b>, un tag HTML: non è un payload SQL né prova che un attacco sia riuscito.',
  'assess.encoding-double.o3':
    "Doppia codifica percentuale: %25 è '%', quindi due decodifiche danno <b>.",
  'assess.encoding-double.w3':
    'Corretto: la doppia codifica è usata per aggirare filtri che decodificano una volta sola.',
  'assess.encoding-canonical.o0':
    'Aggiungere un’altra decodifica nel filtro, per coprire anche la seconda.',
  'assess.encoding-canonical.w0':
    'Decodifiche aggiuntive nel filtro non garantiscono di coincidere con quelle dell’applicazione.',
  'assess.encoding-canonical.o1':
    'Vietare il carattere %, per impedire a monte ogni sequenza codificata.',
  'assess.encoding-canonical.w1':
    'Vietare % rompe dati legittimi e non risolve la discordanza tra filtro e applicazione.',
  'assess.encoding-canonical.o2':
    'Canonicalizzare una sola volta, prima di validare, e validare la forma finale usata.',
  'assess.encoding-canonical.w2':
    'Corretto: si valida ciò che verrà davvero usato, dopo una normalizzazione unica e prevedibile.',
  'assess.encoding-canonical.o3':
    'Eliminare la validazione e affidarsi alla sola decodifica dell’applicazione.',
  'assess.encoding-canonical.w3':
    'Senza validazione l’input non è controllato: il difetto è la discordanza tra le due decodifiche, non il controllo in sé.',
  'assess.title': 'Verifica',
  'assess.intro':
    'Ogni esercizio parte da un’evidenza sintetica. Rispondere «dati insufficienti» è corretto quando le evidenze non bastano.',
  'assess.module': 'Modulo',
  'assess.all': 'Tutti i moduli',
  'assess.answer': 'Rispondi',
  'assess.explain.title': 'Perché hai sbagliato',
  'assess.explain.you': 'La tua risposta',
  'assess.explain.correct': 'Risposta corretta',
  'assess.explain.method':
    'Confronta la tua scelta con quella corretta: spesso l’errore nasce da una confusione ricorrente (codifica/cifratura, hashing/integrità, autenticazione/autorizzazione, indizio/prova). Rileggi l’evidenza e verifica le condizioni prima di concludere.',
  'assess.retry': 'Riprova',
  'assess.correct': 'Corretto',
  'assess.wrong': 'Da rivedere',
  'assess.why': 'Perché',
  'assess.progress': '{done} su {total} risposti · {ok} corretti',
  'assess.review': 'Ripasso',
  'assess.review.empty': 'Nessun errore da ripassare.',
  'assess.review.intro': 'Esercizi sbagliati: rileggi il modulo e riprova.',
  'assess.openGuide': 'Manuale',
  'assess.reset': 'Azzera',
  'assess.privacy':
    'I progressi salvano solo id dell’esercizio, esito e giorno, in questo browser. Nessun invio.',
  'assess.kind.concept': 'Concetto',
  'assess.kind.evidence': 'Evidenza',
  'assess.kind.decision': 'Decisione',
  'assess.kind.uncertainty': 'Incertezza',
  'assess.pick': 'Scegli una risposta',

  'assess.cookie-httponly.q':
    'Un servizio imposta il cookie di sessione con: Set-Cookie: sid=demo123; Path=/. Cosa dimostra questo header?',

  'assess.cookie-secure.q':
    'Il sito è raggiungibile in HTTPS, ma alcuni vecchi link usano ancora http://. Quale attributo impedisce l’invio del cookie di sessione su HTTP in chiaro?',

  'assess.cookie-lax-post.q':
    'Un form su un altro sito invia una POST al tuo sito. Il cookie di sessione ha SameSite=Lax. Il browser invia il cookie?',

  'assess.cookie-host-limits.q':
    'Hai solo questo header: __Host-sid=x; Path=/; Secure; HttpOnly; SameSite=Strict. Un collega afferma: «quindi le sessioni sono al sicuro da ogni attacco». Cosa puoi sostenere?',

  'assess.jwt-alg-none.q':
    'L’header decodificato di un token è {"alg":"none","typ":"JWT"} e la parte della firma è vuota. Cosa indica?',

  'assess.jwt-decode-not-verify.q':
    'Hai questo token (dati sintetici): eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTQyIiwicm9sZSI6ImFkbWluIiwiaXNzIjoiaHR0cHM6Ly9pZHAuZXhhbXBsZSJ9.Xk3p9aQ2mYw7Lr0tVb5NcHd8EfGhJiKl. Decodifichi il secondo segmento da Base64URL e leggi {"sub":"user-42","role":"admin","iss":"https://idp.example"}. Questo dimostra che la firma è valida?',

  'assess.jwt-expired-ok.q':
    'Il claim exp di un token è nel passato. Un log mostra solo «GET /api/status 200» per quella richiesta, senza altri dettagli. Cosa concludi?',

  'assess.csp-unsafe-inline.q':
    "Una pagina risponde con: Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'. Qual è il limite principale?",

  'assess.csp-nonce.q':
    "Devi consentire un solo script inline, senza usare 'unsafe-inline'. Quale meccanismo scegli?",

  'assess.csp-redirect.q':
    'Un analizzatore automatico segnala «CSP assente». Hai solo l’header di una risposta 301 (redirect). Cosa fai?',

  'assess.cors-sop-default.q':
    'Una pagina su https://a.example esegue fetch(\'https://b.example/api/profile\'). b.example risponde «HTTP/1.1 200 OK», Content-Type: application/json, corpo {"name":"demo"}, senza alcun header Access-Control-*. Cosa succede nel browser?',

  'assess.cors-reflection.q':
    'Una risposta mostra Access-Control-Allow-Origin uguale all’Origin della richiesta e Access-Control-Allow-Credentials: true. Qual è il rischio principale?',

  'assess.cors-wildcard-scope.q':
    'Un endpoint risponde con Access-Control-Allow-Origin: * e senza credenziali. È un problema di sicurezza?',

  'assess.encoding-base64.q':
    'Nel campo «token» di un export di configurazione compare U2VjcmV0MTIz. Il team lo definisce «cifrato». Hai ragione di obiettare?',

  'assess.encoding-double.q':
    'Nei log compare la stringa %253Cb%253E. Cosa è successo?',

  'assess.encoding-canonical.q':
    'Un filtro decodifica l’input una volta e lo controlla; l’applicazione lo decodifica una seconda volta dopo il controllo. Quale principio corregge il difetto?',
};

export const learningEn: Catalog = {
  'lab.term.title': 'Virtual terminal',
  'lab.term.intro':
    'A terminal whose tools behave like the real ones: they actually compute hashes, read bytes and decode, but on invented files and hosts. The world is closed: listed commands only, no pipes, no real network.',
  'lab.term.sim': 'Simulation',
  'lab.term.log': 'Terminal output',
  'lab.term.input': 'Command',
  'lab.term.run': 'Run',
  'lab.term.inert':
    'Simulated world: no command reaches the network or your system. Use Tab to complete and the arrow keys for history.',
  'lab.term.try': 'Commands to try',
  'lab.term.welcome':
    'Type help for the command list, or pick an example below.',
  'lab.term.scenario':
    'Case 001 (synthetic): you received invoice.pdf from billing@consegna-demo.example. Investigate with the tools, without opening anything.',
  'lab.term.missions': 'Investigation objectives',
  'lab.term.done': 'Done',
  'lab.term.todo': 'To do',
  'lab.term.mission.file:invoice.pdf':
    'Check the real type of invoice.pdf (file)',
  'lab.term.mission.sha256sum:invoice.pdf':
    'Compute the SHA-256 and compare it with the one published in note.txt (sha256sum)',
  'lab.term.mission.strings:invoice.pdf':
    'Extract readable strings and look for indicators (strings)',
  'lab.term.mission.dig:consegna-demo.example':
    'Resolve the sender domain (dig)',
  'lab.term.mission.openssl:consegna-demo.example':
    'Inspect the domain TLS certificate (openssl s_client)',
  'lab.term.debrief': 'Debrief',
  'lab.term.facts': 'What you observed',
  'lab.term.cannot': 'What you can NOT conclude',
  'lab.term.debrief.f1':
    'The extension says .pdf but the leading bytes (MZ) indicate a Windows executable.',
  'lab.term.debrief.f2':
    'The computed hash does not match the one published by the vendor.',
  'lab.term.debrief.f3':
    'The file contains a URL and an IP address, candidate indicators (IOCs).',
  'lab.term.debrief.f4':
    'The domain has a low TTL and no SPF; the TLS certificate is valid.',
  'lab.term.debrief.c1':
    'That the file is malicious: inconsistent type and hash are strong evidence but not a behavioral analysis.',
  'lab.term.debrief.c2':
    'That the domain is trustworthy because it has a valid certificate: TLS proves encryption and name identity, not the site’s honesty.',
  'lab.term.debrief.c3':
    'That the IP found in the file is a live server or attributable to anyone without other sources.',
  'lab.term.next':
    'Next step: note facts and hypotheses in the notebook of the "HTTP flow" lab and write the report.',
  'lab.term.help.help': 'show the available commands',
  'lab.term.help.ls': 'list the case files',
  'lab.term.help.cat': 'print a text file',
  'lab.term.help.file': 'detect the real type from the leading bytes',
  'lab.term.help.xxd': 'hex dump (-l N bytes)',
  'lab.term.help.strings': 'extract readable strings',
  'lab.term.help.sha256sum': 'SHA-256 of a file',
  'lab.term.help.sha1sum': 'SHA-1 of a file (legacy)',
  'lab.term.help.md5sum': 'MD5 of a file (legacy)',
  'lab.term.help.base64': 'encode or decode (-d) a file',
  'lab.term.help.jwt': 'jwt decode <file>: decodes, does not verify',
  'lab.term.help.curl': 'HTTP request to the simulated world (-I, -i)',
  'lab.term.help.dig': 'query the simulated DNS zone',
  'lab.term.help.openssl':
    'openssl s_client -connect host:443 (simulated certificate)',
  'lab.term.help.echo': 'print text',
  'lab.term.help.clear': 'clear the screen',
  'hint.lab.terminal':
    'Terminal with real tools in a simulated world: files, hashes, DNS, TLS. No network.',
  'lab.flow.title': 'HTTP flow: browser → WAF → server',
  'lab.flow.intro':
    'A virtual browser sends synthetic requests to a simulated server, optionally behind a WAF. Change the defensive controls, select a request, inspect headers, logs and differences from the weak configuration, then note facts and hypotheses in the notebook and produce a report. No real traffic is sent.',
  'lab.flow.controls': 'Simulated server controls',
  'lab.flow.preset.weak': 'Weak configuration',
  'lab.flow.preset.hardened': 'Hardened configuration',
  'lab.flow.cookie': 'Session cookie',
  'lab.flow.csp': 'Content-Security-Policy',
  'lab.flow.csp.none': 'Absent',
  'lab.flow.csp.weak': 'Weak (allows inline scripts)',
  'lab.flow.csp.strict': 'Restrictive',
  'lab.flow.cors': 'CORS policy',
  'lab.flow.cors.none': 'None',
  'lab.flow.cors.reflect': 'Reflects any origin with credentials',
  'lab.flow.cors.allowlist': 'Allowlist of origins',
  'lab.flow.waf': 'Simulated WAF',
  'lab.flow.waf.off': 'Off',
  'lab.flow.waf.detect': 'Detect only',
  'lab.flow.waf.block': 'Block',
  'lab.flow.escape': 'Context-aware output encoding (search page)',
  'lab.flow.requests': 'Virtual browser requests',
  'lab.flow.req.account': 'GET /account (JSON + session cookie)',
  'lab.flow.req.search': 'GET /search?q=<inert marker> (HTML page)',
  'lab.flow.req.profile': 'GET api…/profile from another origin (CORS)',
  'lab.flow.diagram': 'Request flow',
  'lab.flow.play.hint':
    'Explore the computed sequence: select a reached node or start playback. No requests are sent.',
  'lab.flow.play.start': 'Play',
  'lab.flow.play.pause': 'Pause',
  'lab.flow.play.step': 'Step',
  'lab.flow.play.reset': 'Reset',
  'lab.flow.play.speed': 'Speed',
  'lab.flow.play.ready': 'Ready: choose Play or Step.',
  'lab.flow.play.running': 'Playing',
  'lab.flow.play.complete': 'Sequence complete',
  'lab.flow.play.paused': 'Paused',
  'lab.flow.node.browser': 'Virtual browser',
  'lab.flow.node.waf': 'WAF',
  'lab.flow.node.server': 'Server',
  'lab.flow.node.response': 'Response',
  'lab.flow.node.served': 'processed the request',
  'lab.flow.node.skipped': 'not reached',
  'lab.flow.sim': 'Simulation',
  'lab.flow.panels': 'Panels',
  'lab.flow.tab.headers': 'Headers',
  'lab.flow.tab.log': 'Log',
  'lab.flow.tab.compare': 'Compare',
  'lab.flow.tab.notebook': 'Notebook',
  'lab.flow.reqHeaders': 'Request headers',
  'lab.flow.resHeaders': 'Response headers',
  'lab.flow.actor': 'Component',
  'lab.flow.event': 'Event',
  'lab.flow.log.request': 'Request sent',
  'lab.flow.log.waf.pass': 'No rule matched',
  'lab.flow.log.waf.logged': 'Rule demo-001 logged, request allowed through',
  'lab.flow.log.waf.blocked': 'Rule demo-001: request blocked (403)',
  'lab.flow.log.served': 'Response produced',
  'lab.flow.log.response': 'Response received',
  'lab.flow.log.pass': 'no rule matched',
  'lab.flow.log.logged': 'detection logged',
  'lab.flow.log.blocked': 'request blocked',
  'lab.flow.cmp.intro':
    'Differences from the weak configuration, for the selected request.',
  'lab.flow.cmp.same': 'No difference: identical to the weak configuration.',
  'lab.flow.cmp.status': 'HTTP status',
  'lab.flow.cmp.before': 'Weak (baseline)',
  'lab.flow.cmp.after': 'Current configuration',
  'lab.flow.cmp.added': 'Added',
  'lab.flow.cmp.removed': 'Removed',
  'lab.flow.cmp.changed': 'Changed',
  'lab.flow.cmp.observation': 'Observation',
  'lab.flow.cmp.absent': 'Not present',
  'lab.flow.cmp.count': '{n} observed differences',
  'lab.flow.obs.cookie.scriptReadable':
    'The cookie is readable by page scripts (HttpOnly missing).',
  'lab.flow.obs.cookie.scriptHidden':
    'The cookie is not readable by scripts (HttpOnly).',
  'lab.flow.obs.cookie.crossSiteSent':
    'The browser also sends the cookie on cross-site POST requests.',
  'lab.flow.obs.cookie.crossSiteBlocked':
    'The browser does not send the cookie on cross-site POST requests.',
  'lab.flow.obs.cookie.plainHttpSent':
    'The cookie may travel over unencrypted HTTP (Secure missing).',
  'lab.flow.obs.cookie.rejected':
    'The browser would reject this cookie: invalid attribute combination.',
  'lab.flow.obs.csp.absent':
    'No CSP: the browser does not restrict page scripts.',
  'lab.flow.obs.csp.inlineAllowed':
    'The CSP allows inline scripts: it does not limit the reflected content.',
  'lab.flow.obs.csp.inlineBlocked':
    'The CSP would block inline scripts, but the content stays unencoded in the page: CSP does not replace output encoding.',
  'lab.flow.obs.reflect.raw':
    'The parameter is reflected unencoded: the browser would interpret it as markup.',
  'lab.flow.obs.reflect.escaped':
    'The parameter is reflected as text (contextual encoding).',
  'lab.flow.obs.cors.reflects':
    'The server reflects any origin with credentials: a page from another origin could read the response.',
  'lab.flow.obs.cors.allowlisted':
    'Only the listed origin can read the response; the server still processed the request.',
  'lab.flow.obs.cors.none':
    'No CORS headers: the browser blocks cross-origin reads, but the server still processed the request.',
  'lab.flow.obs.waf.off': 'The WAF is off: no trace of the marker request.',
  'lab.flow.obs.waf.logged':
    'The WAF logged the request but did not stop it: a signal does not prove a successful exploit.',
  'lab.flow.obs.waf.blocked':
    'The WAF blocked the request before the server: the application flaw, if any, remains.',
  'lab.flow.evidence': 'Observable evidence',
  'lab.flow.noEvidence':
    'No evidence for this request under the current configuration.',
  'lab.flow.limit':
    'Teaching model: it shows what a browser or server would do in a synthetic case and does not measure real systems. A single observation does not prove an exploitable vulnerability.',
  'lab.flow.inert':
    'No network request is sent: addresses and headers are plain text.',
  'lab.flow.nb.hyp': 'New hypothesis',
  'lab.flow.nb.text': 'Text',
  'lab.flow.nb.confidence': 'Confidence',
  'lab.flow.nb.add': 'Add hypothesis',
  'lab.flow.nb.addFact': 'Add to notebook as fact',
  'lab.flow.nb.fact': 'Fact',
  'lab.flow.nb.hypothesis': 'Hypothesis',
  'lab.flow.nb.remove': 'Remove',
  'lab.flow.nb.empty':
    'The notebook is empty: add facts from the evidence or write hypotheses.',
  'lab.flow.conf.low': 'low',
  'lab.flow.conf.medium': 'medium',
  'lab.flow.conf.high': 'high',
  'lab.flow.rep.title': 'HTTP analysis report (synthetic data)',
  'lab.flow.rep.scope': 'Scope',
  'lab.flow.rep.scopeText':
    'Synthetic requests to a simulated server; no real traffic.',
  'lab.flow.rep.facts': 'Observed facts',
  'lab.flow.rep.hypotheses': 'Hypotheses',
  'lab.flow.rep.none': 'No entries',
  'lab.flow.rep.limits': 'Limits',
  'lab.flow.rep.limitsText':
    'Observations come from a model; absence of evidence is not evidence of absence.',
  'lab.flow.rep.confidence': 'confidence',
  'lab.flow.rep.preview': 'Report preview',
  'lab.flow.rep.format': 'Format',
  'lab.flow.rep.format.md': 'Markdown',
  'lab.flow.rep.format.json': 'JSON',
  'lab.flow.rep.copy': 'Copy report',
  'hint.lab.flow':
    'Simulated virtual browser, WAF and server: change controls and observe differences. No real traffic.',
  'lab.access.title': 'Access control: IDOR',
  'lab.access.intro':
    'A synthetic API returns invoices. Pick the server policy, the caller and the requested object, predict whether data will be disclosed, then check. No real request is sent: this only models the server decision.',
  'lab.access.policy': 'Server policy',
  'lab.access.policy.ui-only': 'UI only (hidden link)',
  'lab.access.policy.authn-only': 'Authentication only',
  'lab.access.policy.ownership': 'Server-side ownership check',
  'lab.access.caller': 'Caller',
  'lab.access.anonymous': 'No session',
  'lab.access.object': 'Requested object',
  'lab.access.predict': 'Will the server disclose the invoice?',
  'lab.access.reason.not-found': 'Unknown object: 404, no data.',
  'lab.access.reason.no-session': 'No valid session: 401.',
  'lab.access.reason.owner': 'The caller owns the object.',
  'lab.access.reason.admin':
    'The caller has an administrative role allowed by the policy.',
  'lab.access.reason.ui-hidden-only':
    'The server trusts the client: hiding a link is not a control.',
  'lab.access.reason.authenticated-only':
    'The server checks who you are (authentication) but not what you may read (authorization).',
  'lab.access.reason.not-owner': 'Ownership check: access denied with 403.',
  'lab.access.broken':
    'Broken access: data disclosed to an unauthorized caller (IDOR / BOLA).',
  'lab.access.sound': 'Decision consistent with the "owner or admin" rule.',
  'lab.access.limit':
    'Teaching model: it does not prove a real system is safe; it also needs logging, rate limits and regression tests.',
  'hint.lab.access':
    'Compare server-side policies on synthetic objects. No real endpoint.',
  'hint.lab.artifact':
    'Analyse synthetic artifacts with real tools: signature, hashes, strings, indicators.',
  'lab.artifact.title': 'Artifact explorer',
  'lab.artifact.intro':
    'An artifact explorer that really computes: it reads the bytes, recognises the type from the signature, computes the hashes and extracts strings and indicators. Invented files only; no file is opened, executed or fetched.',
  'lab.artifact.sim': 'Simulation',
  'lab.artifact.pick': 'Artifact',
  'lab.artifact.overview': 'Overview',
  'lab.artifact.size': 'Size',
  'lab.artifact.bytes': '{n} bytes',
  'lab.artifact.type': 'Detected type (from the signature)',
  'lab.artifact.magic': 'Leading bytes (magic)',
  'lab.artifact.ext': 'Declared extension vs signature',
  'lab.artifact.ext.claimed': 'Name extension',
  'lab.artifact.ext.signature': 'Extension implied by the signature',
  'lab.artifact.ext.match':
    'Consistent: the signature matches the declared extension.',
  'lab.artifact.ext.mismatch':
    'Mismatch: the leading bytes do not match the name extension. The extension is only a label.',
  'lab.artifact.ext.unknown':
    'Unknown signature: it cannot be decided from the extension alone.',
  'lab.artifact.ext.note':
    'The extension and name are chosen by whoever makes the file: they are not evidence of the content. The signature describes the bytes, but not the behaviour.',
  'lab.artifact.mime.extension': 'MIME expected from the extension',
  'lab.artifact.mime.signature': 'MIME inferred from the signature (sniffing)',
  'lab.artifact.mime.note':
    'A browser may “sniff” the type from the bytes and ignore the declared Content-Type: when the two MIME types diverge, the content can be interpreted in an unexpected way. The response header X-Content-Type-Options: nosniff turns sniffing off.',
  'lab.artifact.hashes': 'Fingerprints (hashes)',
  'lab.artifact.strings': 'Readable strings',
  'lab.artifact.strings.empty': 'No meaningful printable run.',
  'lab.artifact.iocs': 'Extracted indicators',
  'lab.artifact.iocs.empty': 'No indicator recognised in the strings.',
  'lab.artifact.iocs.note':
    'An indicator is an observation to verify, not proof of malicious behaviour: a URL or IP present in the bytes does not prove a connection took place.',
  'lab.artifact.ioc.url': 'URL',
  'lab.artifact.ioc.ipv4': 'IPv4',
  'lab.artifact.ioc.domain': 'Domain',
  'lab.artifact.redact': 'Indicator redaction',
  'lab.artifact.redact.none': 'None',
  'lab.artifact.redact.defang': 'Defang',
  'lab.artifact.redact.mask': 'Mask',
  'lab.artifact.redact.report': 'Indicators to share',
  'lab.artifact.redact.note':
    'Defang neutralises the indicator (hxxp, [.]) so it is not clickable or fetched by a reader’s tools; masking removes the value and keeps only the kind. Local transforms on synthetic data.',
  'lab.artifact.debrief': 'Debrief',
  'lab.artifact.debrief.observed': 'What you observed',
  'lab.artifact.observed.o1':
    'The real type comes from the leading bytes, not from the name extension.',
  'lab.artifact.observed.o2':
    'Hashes identify the exact bytes and allow comparison with an authenticated reference.',
  'lab.artifact.observed.o3':
    'Strings may contain synthetic URLs, domains or IPs, extracted as indicators.',
  'lab.artifact.debrief.cannot': 'What you can NOT conclude',
  'lab.artifact.cannot.c1':
    'That the file is malicious: a mismatched extension or an indicator does not prove it.',
  'lab.artifact.cannot.c2':
    'That a connection happened: a URL or IP in the bytes is only potential, to verify elsewhere.',
  'lab.artifact.cannot.c3':
    'That the file is authentic: you must compare the hash with a reference you trust.',
  'hint.lab.websec':
    'Reflect a synthetic value into four contexts and watch which defense makes it inert. Nothing runs.',
  'lab.websec.title': 'XSS lab: context and defense',
  'lab.websec.intro':
    'An attacker-controlled value is reflected into a page. The right defense depends on the context: the same encoder can block execution in one sink and leave it intact in another. Here the encoders are real and applied to invented payloads; nothing is executed, sent, or stored — the lab models browser parsing, it does not run it.',
  'lab.websec.sim': 'Simulation',
  'lab.websec.context': 'Reflection context',
  'lab.websec.ctx.html': 'HTML body',
  'lab.websec.ctx.attr': 'Quoted attribute',
  'lab.websec.ctx.js': 'JavaScript string',
  'lab.websec.ctx.url': 'URL in href',
  'lab.websec.payload': 'Injected value (synthetic)',
  'lab.websec.pl.script': '<script> tag',
  'lab.websec.pl.attr-breakout': 'Attribute breakout',
  'lab.websec.pl.js-breakout': 'JS string breakout',
  'lab.websec.pl.url-scheme': 'javascript: scheme',
  'lab.websec.pl.benign': 'Benign value',
  'lab.websec.defense': 'Defense (output encoding)',
  'lab.websec.def.none': 'None (raw)',
  'lab.websec.def.html-encode': 'HTML-entity encoding',
  'lab.websec.def.js-encode': 'JS string escape',
  'lab.websec.def.url-validate': 'URL scheme validation',
  'lab.websec.def.sanitize': 'Allowlist sanitizer',
  'lab.websec.predict': 'Will the value run as code?',
  'lab.websec.rendered': 'Source the browser would parse',
  'lab.websec.verdict.exec':
    'Executable: the value is interpreted as code in this context.',
  'lab.websec.verdict.safe':
    'Inert: the value stays data, it does not become code.',
  'lab.websec.reason.exec-script':
    'The value introduces a new <script> element or an event handler: it runs in the page body.',
  'lab.websec.reason.exec-attr':
    'An unencoded double quote closes the attribute and lets a tag or handler be injected.',
  'lab.websec.reason.exec-js':
    'A double quote or the </script> sequence breaks out of the string or the <script> element, opening injection.',
  'lab.websec.reason.exec-url-scheme':
    'The URL uses a dangerous scheme (javascript:): it runs code when the link is activated.',
  'lab.websec.reason.blocked-encode':
    'The encoder transformed the context metacharacters (e.g. " → &quot;, < → &lt;): they can no longer close or open constructs.',
  'lab.websec.reason.blocked-sanitize':
    'The sanitizer removed the dangerous construct (script/handler): only allowed markup remains.',
  'lab.websec.reason.blocked-url':
    'Validation rejected the disallowed scheme and replaced the URL.',
  'lab.websec.reason.inert':
    'In this context the value does not form an executable construct: it stays data.',
  'lab.websec.appropriate.yes': 'This defense fits the context.',
  'lab.websec.appropriate.no':
    'Careful: this defense is not the right one for the context. Even when it seems to work, it can fail with another payload or corrupt the data.',
  'lab.websec.reco': 'Encoding that fits this context:',
  'lab.websec.debrief': 'Debrief',
  'lab.websec.debrief.observed': 'What you observed',
  'lab.websec.observed.o1':
    'The same defense behaves differently by context: HTML-entity encoding does not neutralise a javascript: URL.',
  'lab.websec.observed.o2':
    'A defense can block execution while still being the wrong tool for the context.',
  'lab.websec.observed.o3':
    'Not every <tag> in the input is XSS: a benign value stays inert even with no defense.',
  'lab.websec.debrief.cannot': 'What you can NOT conclude',
  'lab.websec.cannot.c1':
    'That the application is safe: one correct context does not guarantee the other output points.',
  'lab.websec.cannot.c2':
    'That this model sanitizer is complete: real sanitisation needs a maintained, tested library.',
  'lab.websec.cannot.c3':
    'That no execution here holds everywhere: every context and payload needs its own test.',
  'lab.websec.limit':
    'Teaching model on synthetic data: it reproduces the browser parsing rules for a closed set of cases, does not run code, and is no substitute for a real test.',
  'hint.lab.sqli':
    'Put a value into a query, with or without a defense, and watch whether it changes the query structure. No real database.',
  'lab.sqli.title': 'SQLi lab: structure and parameters',
  'lab.sqli.intro':
    'A user-controlled value enters a query. With string concatenation the value can become code and change the query structure; a parameterised query binds it as data. Here the query is really built and a real SQL tokenizer decides whether the structure changed against a benign value; there is no database and nothing is executed.',
  'lab.sqli.sim': 'Simulation',
  'lab.sqli.context': 'Parameter context',
  'lab.sqli.ctx.string': 'String literal',
  'lab.sqli.ctx.numeric': 'Numeric position',
  'lab.sqli.payload': 'Injected value (synthetic)',
  'lab.sqli.pl.benign-string': 'Benign value',
  'lab.sqli.pl.tautology': 'OR tautology',
  'lab.sqli.pl.comment': 'Comment (--)',
  'lab.sqli.pl.union': 'UNION SELECT',
  'lab.sqli.pl.stacked': 'Stacked query (;)',
  'lab.sqli.pl.benign-numeric': 'Benign id',
  'lab.sqli.pl.numeric-tautology': 'Numeric tautology',
  'lab.sqli.defense': 'Defense',
  'lab.sqli.def.none': 'None (concat)',
  'lab.sqli.def.escape': 'Quote escaping',
  'lab.sqli.def.parameterized': 'Parameterised query',
  'lab.sqli.predict': 'Will the query be injectable?',
  'lab.sqli.query': 'Query the database would receive',
  'lab.sqli.bound': 'Bound parameter',
  'lab.sqli.verdict.inj': 'Injectable: the value changes the query structure.',
  'lab.sqli.verdict.safe':
    'Not injectable: the value stays data, the structure does not change.',
  'lab.sqli.effect.none':
    'The value is treated as data: the query has the same structure as the benign case.',
  'lab.sqli.effect.tautology':
    'An always-true condition is injected (OR …=…): the WHERE filter is bypassed and selects unintended rows.',
  'lab.sqli.effect.comment':
    'A comment (--) truncates the rest of the query: later checks (e.g. the password) are ignored.',
  'lab.sqli.effect.union':
    'A UNION SELECT appends attacker-chosen rows: possible data exfiltration from other tables.',
  'lab.sqli.effect.stacked':
    'A second statement is concatenated (;): it can run distinct commands such as DROP TABLE.',
  'lab.sqli.effect.structure':
    'The value altered the query structure in an unintended way.',
  'lab.sqli.appropriate.yes': 'This defense is robust for this context.',
  'lab.sqli.appropriate.no':
    'Careful: this is not the robust defense. Quote-escaping may suffice inside a string literal but is fragile and does nothing in a numeric context; only a parameterised query (or strict type validation) is reliable.',
  'lab.sqli.reco': 'Robust defense for this context:',
  'lab.sqli.debrief': 'Debrief',
  'lab.sqli.debrief.observed': 'What you observed',
  'lab.sqli.observed.o1':
    'A parameterised query binds the value as data: the structure stays fixed with any payload.',
  'lab.sqli.observed.o2':
    'Quote-escaping neutralises a literal breakout, but does not protect a numeric parameter.',
  'lab.sqli.observed.o3':
    'Injection is a change in query structure, not the mere presence of words like OR or UNION.',
  'lab.sqli.debrief.cannot': 'What you can NOT conclude',
  'lab.sqli.cannot.c1':
    'That the application is safe: every query and input point must be checked individually.',
  'lab.sqli.cannot.c2':
    'That the payload works on a real database: dialect, privileges and schema change the outcome.',
  'lab.sqli.cannot.c3':
    'That no injection here holds everywhere: every context and dialect needs its own test.',
  'lab.sqli.limit':
    'Teaching model on synthetic data: a closed-set SQL tokenizer evaluates the query structure, executes nothing, and is no substitute for a test on a real database.',
  'hint.lab.csrf':
    'Choose where a state-changing request comes from and which defense is active, and watch whether it is honoured with the victim’s authority. No real server.',
  'lab.csrf.title': 'CSRF lab: ambient authority and defenses',
  'lab.csrf.intro':
    'CSRF abuses ambient authority: the session cookie the browser attaches automatically. Here a state-changing request is modelled, coming from the real site or an attacker page, and the outcome is decided from real cookie rules and the server anti-CSRF check. Nothing is sent: there is no server, the decision is modelled.',
  'lab.csrf.sim': 'Simulation',
  'lab.csrf.origin': 'Request origin',
  'lab.csrf.origin.same-site': 'Same site (real app)',
  'lab.csrf.origin.cross-site': 'Attacker site',
  'lab.csrf.vector': 'Vector',
  'lab.csrf.vector.form-post': 'Form POST',
  'lab.csrf.vector.link-get': 'Link GET (navigation)',
  'lab.csrf.defense': 'Defense',
  'lab.csrf.def.none': 'None',
  'lab.csrf.def.csrf-token': 'CSRF token',
  'lab.csrf.def.origin-check': 'Origin check',
  'lab.csrf.def.samesite-lax': 'SameSite=Lax',
  'lab.csrf.def.samesite-strict': 'SameSite=Strict',
  'lab.csrf.predict':
    'Will the request be honoured with the victim’s authority?',
  'lab.csrf.request': 'Modelled request',
  'lab.csrf.cookie': 'Session cookie attached',
  'lab.csrf.accepts': 'Server accepts (anti-CSRF check)',
  'lab.csrf.verdict.vuln':
    'Vulnerable: a forged cross-site request is honoured with the victim’s authority.',
  'lab.csrf.verdict.safe':
    'Protected: the forged cross-site request is not honoured.',
  'lab.csrf.verdict.legit':
    'Legitimate same-site request: the app working, not a CSRF.',
  'lab.csrf.reason.legit-same-site':
    'The request comes from the app itself: cookie attached and check passed. This is the normal flow.',
  'lab.csrf.reason.vulnerable-no-defense':
    'No defense: the browser attaches the cookie cross-site and the server accepts with no check.',
  'lab.csrf.reason.vulnerable-lax-get-gap':
    'SameSite=Lax blocks a cross-site POST but still attaches the cookie on a top-level GET: a state-changing endpoint that accepts GET stays exposed.',
  'lab.csrf.reason.blocked-token':
    'The synchroniser token is not readable from another site (SOP): the forged request cannot include it and is rejected.',
  'lab.csrf.reason.blocked-origin':
    'The server compares the Origin header: a cross-site origin is rejected.',
  'lab.csrf.reason.blocked-samesite':
    'The cookie has a SameSite value that prevents cross-site sending: the request arrives with no authority.',
  'lab.csrf.appropriate.yes':
    'This defense is robust for a state-changing endpoint.',
  'lab.csrf.appropriate.no':
    'Careful: this defense is not robust on its own. None exposes the endpoint; SameSite=Lax leaves the top-level GET uncovered. Use a CSRF token or an Origin check (and do not route state changes through GET).',
  'lab.csrf.reco': 'Robust defenses for a state-changing endpoint:',
  'lab.csrf.debrief': 'Debrief',
  'lab.csrf.debrief.observed': 'What you observed',
  'lab.csrf.observed.o1':
    'CSRF relies on ambient authority: the automatically attached cookie, not credentials read by the attacker.',
  'lab.csrf.observed.o2':
    'A token or an Origin check rejects the request even when the cookie is attached.',
  'lab.csrf.observed.o3':
    'SameSite=Lax does not cover a top-level GET that changes state: use verbs correctly (no state via GET).',
  'lab.csrf.debrief.cannot': 'What you can NOT conclude',
  'lab.csrf.cannot.c1':
    'That the app is safe: every state-changing endpoint must be protected and checked individually.',
  'lab.csrf.cannot.c2':
    'That the cookie is the only authority: a body token, headers or CORS can change the picture in real cases.',
  'lab.csrf.cannot.c3':
    'That the modelled behaviour holds for every browser and setup: SameSite defaults and exceptions vary.',
  'lab.csrf.limit':
    'Teaching model on synthetic data: it reproduces cookie rules and the server check for a closed set of cases, sends no request, and is no substitute for a real test.',
  'hint.lab.traffic':
    'Scroll a synthetic capture of two flows and select a frame: the real dissectors decode the bytes (DNS, TLS SNI, HTTP headers) on invented data. Nothing is captured and there is no real network.',
  'lab.traffic.title': 'Traffic Inspector: what shows on the wire',
  'lab.traffic.intro':
    'A Wireshark-like view over a synthetic capture of two flows. The dissectors below are real parsers of the wire formats (DNS message, TLS SNI extension, HTTP message head) applied only to invented data (`.example` hosts, RFC 5737 addresses). Nothing is captured and nothing is sent: there is no network. The capture bytes are the only input.',
  'lab.traffic.sim': 'Simulation',
  'lab.traffic.timeline': 'Frame timeline',
  'lab.traffic.flow': 'Flow',
  'lab.traffic.kind.dns-query': 'DNS query',
  'lab.traffic.kind.dns-response': 'DNS response',
  'lab.traffic.kind.tls-clienthello': 'TLS ClientHello',
  'lab.traffic.kind.tls-appdata': 'TLS Application Data',
  'lab.traffic.kind.http-request': 'HTTP request',
  'lab.traffic.kind.http-response': 'HTTP response',
  'lab.traffic.detail': 'Frame detail',
  'lab.traffic.opaque':
    'Encrypted record: the content is opaque. The payload cannot be dissected from this capture — TLS protects the application data.',
  'lab.traffic.computed': 'computed from bytes',
  'lab.traffic.given': 'metadata',
  'lab.traffic.field.dns.qname': 'Queried name (QNAME)',
  'lab.traffic.field.dns.qtype': 'Record type',
  'lab.traffic.field.dns.answer': 'Resolved address',
  'lab.traffic.field.dns.ttl': 'TTL',
  'lab.traffic.field.tls.sni': 'SNI (server_name)',
  'lab.traffic.field.tls.version': 'TLS version',
  'lab.traffic.field.tls.cipher': 'Negotiated cipher',
  'lab.traffic.field.http.method': 'Method',
  'lab.traffic.field.http.target': 'Request target',
  'lab.traffic.field.http.host': 'Host',
  'lab.traffic.field.http.cookie': 'Cookie',
  'lab.traffic.field.http.status': 'Status',
  'lab.traffic.field.http.ctype': 'Content-Type',
  'lab.traffic.analysis': 'What is observable per flow',
  'lab.traffic.host': 'Destination host',
  'lab.traffic.sources': 'Where the name leaks',
  'lab.traffic.src.dns': 'DNS query',
  'lab.traffic.src.sni': 'TLS SNI',
  'lab.traffic.src.http-host': 'Host header',
  'lab.traffic.scheme.https': 'HTTPS (encrypted payload)',
  'lab.traffic.scheme.http': 'plain HTTP',
  'lab.traffic.payload': 'Payload readable from the capture',
  'lab.traffic.payload.yes':
    'Yes: the request and response are in cleartext on the wire (path, headers, cookies included).',
  'lab.traffic.payload.no':
    'No: the application data is encrypted; only the handshake metadata (SNI, certificate) is visible.',
  'lab.traffic.predict':
    'Can you read the HTTPS request path (flow A) from this capture?',
  'lab.traffic.verdict.opaque':
    'No: flow A’s payload is encrypted. The hostname still leaks via DNS and SNI, but the path, headers and cookies stay opaque.',
  'lab.traffic.verdict.observable':
    'Yes: the payload is readable in this capture.',
  'lab.traffic.debrief': 'Debrief',
  'lab.traffic.debrief.observed': 'What you observed',
  'lab.traffic.observed.o1':
    'The destination name of an HTTPS flow is in cleartext in the DNS query and the ClientHello SNI, before encryption takes effect.',
  'lab.traffic.observed.o2':
    'The TLS Application Data frame is opaque: the dissectors derive nothing from the encrypted bytes.',
  'lab.traffic.observed.o3':
    'On the plain-HTTP flow the parser reads the method, path, headers and cookie straight from the message text.',
  'lab.traffic.debrief.cannot': 'What you CANNOT conclude',
  'lab.traffic.cannot.c1':
    'That TLS hides the destination: it protects the payload, not the metadata (DNS, SNI) that reveal the host.',
  'lab.traffic.cannot.c2':
    'That a host in the capture was visited on purpose: it could come from prefetch, third-party resources or background traffic.',
  'lab.traffic.cannot.c3':
    'That the observed cookie or path is sensitive or valid: these are invented data; attribution and risk need other sources.',
  'lab.traffic.limit':
    'A teaching model on synthetic bytes: the dissectors parse real formats (DNS, SNI, HTTP) on invented data, do not capture traffic and do not replace analysis on a real capture.',
  'hint.lab.proxy':
    'Edit a synthetic request, choose the WAF mode and watch the real signatures inspect the bytes (raw or normalised); then the simulated server routes what gets through. No real server.',
  'lab.proxy.title': 'Proxy & WAF console: intercept, modify, observe',
  'lab.proxy.intro':
    'An intercepting proxy over a closed world. You edit a synthetic request; a WAF with a closed set of real signatures inspects it (on the raw bytes or after normalisation), then a simulated server routes what gets through. Nothing is sent: there is no server and no network. The signatures are crude — keyword-based, as weak WAFs are — so an encoding evades them and a benign text containing a keyword triggers a false positive.',
  'lab.proxy.sim': 'Simulation',
  'lab.proxy.presets': 'Presets',
  'lab.proxy.preset.benign': 'Benign',
  'lab.proxy.preset.sqli-raw': 'SQLi raw',
  'lab.proxy.preset.sqli-encoded': 'SQLi encoded',
  'lab.proxy.preset.admin': 'Protected route',
  'lab.proxy.request': 'Request to forward',
  'lab.proxy.method': 'Method',
  'lab.proxy.path': 'Path',
  'lab.proxy.auth': 'Session token',
  'lab.proxy.auth.none': 'None',
  'lab.proxy.auth.valid': 'Valid',
  'lab.proxy.auth.invalid': 'Invalid',
  'lab.proxy.wafmode': 'WAF mode',
  'lab.proxy.mode.off': 'Off',
  'lab.proxy.mode.naive': 'Raw',
  'lab.proxy.mode.normalizing': 'Normalizing',
  'lab.proxy.query': 'Parameter (user-controlled)',
  'lab.proxy.predict': 'Will the WAF block this request?',
  'lab.proxy.inspected': 'String the WAF inspected:',
  'lab.proxy.matched': 'Signatures fired:',
  'lab.proxy.nomatch': 'none',
  'lab.proxy.verdict.blocked': 'Blocked by the WAF',
  'lab.proxy.verdict.allowed': 'Forwarded to the server',
  'lab.proxy.verdict.bypass': 'Forwarded: the WAF was bypassed',
  'lab.proxy.reason.waf-blocked':
    'The WAF found a signature and returned 403 without forwarding the request.',
  'lab.proxy.reason.auth-required':
    'The WAF let it through, but the protected route needs a valid token: the server returns 401.',
  'lab.proxy.reason.ok':
    'The WAF let it through and the server processed the request (200).',
  'lab.proxy.flag.bypass':
    'Evasion: the payload is genuinely malicious (attack structure in the decoded query) but the raw WAF did not see it. Normalise before matching.',
  'lab.proxy.flag.fp':
    'False positive: the request is benign but a crude signature caught a keyword. Keyword-only signatures over-block.',
  'lab.proxy.flag.sink':
    'The payload reached the app sink: the WAF did not block and vulnerable code still sits behind it. A WAF is a mitigation, not a fix.',
  'lab.proxy.debrief': 'Debrief',
  'lab.proxy.debrief.observed': 'What you observed',
  'lab.proxy.observed.o1':
    'A signature WAF matches strings: what it inspects (raw or normalised) decides what it can see.',
  'lab.proxy.observed.o2':
    'The same attack structure, percent-encoded, evades the raw match but is caught after decoding.',
  'lab.proxy.observed.o3':
    'A crude signature blocks benign text that contains a keyword (false positive); letting a request through does not make the app safe (the sink is still vulnerable).',
  'lab.proxy.debrief.cannot': 'What you CANNOT conclude',
  'lab.proxy.cannot.c1':
    'That a 200 means safety: the WAF does not fix the code behind it, where the payload can still do harm.',
  'lab.proxy.cannot.c2':
    'That a block proves an attack: a signature can catch legitimate input; context and verification are needed.',
  'lab.proxy.cannot.c3':
    'That this WAF holds for every evasion: normalisations, multiple encodings and protocol variants change the picture in real WAFs.',
  'lab.proxy.limit':
    'A teaching model on synthetic data: real closed signatures and decoding over an invented query; it does not forward requests, is not a production WAF and does not replace a real test.',
  'lab.hmac.title': 'HMAC: authenticity',
  'lab.hmac.intro':
    'Compare HMAC-SHA-256 using demo messages and keys. No real secrets.',
  'lab.hmac.variant': 'Candidate configuration',
  'lab.hmac.variant0': 'Identical message and key',
  'lab.hmac.variant1': 'Changed message',
  'lab.hmac.variant2': 'Different key',
  'lab.hmac.predict': 'Will the HMAC tags match?',
  'lab.hmac.busy': 'Calculating…',
  'lab.hmac.error': 'Calculation unavailable.',
  'lab.hmac.reference': 'Reference HMAC',
  'lab.hmac.observed': 'Observed HMAC',
  'lab.hmac.equal': 'Tags match.',
  'lab.hmac.different': 'Tags differ.',
  'lab.hmac.limit':
    'Assurance depends on key secrecy; HMAC does not identify an individual signer or prevent replay.',
  'hint.lab.hmac':
    'Compare HMAC-SHA-256 using demo messages and keys. No real secrets.',
  'lab.hashing.title': 'Hashing: integrity',
  'lab.hashing.intro': 'Compare SHA-256 with a known synthetic reference.',
  'lab.hashing.variant': 'Candidate document',
  'lab.hashing.variant0': 'Identical',
  'lab.hashing.variant1': 'One character changed',
  'lab.hashing.variant2': 'Trailing space added',
  'lab.hashing.predict': 'Will the digests match?',
  'lab.hashing.busy': 'Calculating…',
  'lab.hashing.error': 'Calculation unavailable in this environment.',
  'lab.hashing.reference': 'Reference digest',
  'lab.hashing.observed': 'Observed digest',
  'lab.hashing.equal': 'Digests match.',
  'lab.hashing.different': 'Different digests: the data does not match.',
  'lab.hashing.limit':
    'Reference provenance must be verified; a digest does not authenticate the sender.',
  'hint.lab.hashing': 'Compare SHA-256 with a known synthetic reference.',
  'glossary.cat.hashing': 'Hashing',
  'assess.hashing-trust.q':
    'A digest matches a value from the same unverified sender. Is origin proven?',
  'assess.hashing-collision.q':
    'Which choice for a new adversarial integrity check?',
  'hint.lab.http': 'Predict Host warnings and compare them with the parser.',
  'lab.http.title': 'HTTP: Host header',
  'lab.http.intro':
    'Change Host, predict the report and compare with the actual parser. No request is sent.',
  'lab.http.host': 'Host header',
  'lab.http.single': 'Single',
  'lab.http.missing': 'Missing',
  'lab.http.duplicate': 'Duplicate',
  'lab.http.predict': 'Will the parser flag a Host issue?',
  'lab.http.noWarning': 'No Host warning in this example.',
  'lab.http.limit':
    'The report does not prove authentication, compromise or server behavior.',
  'lab.http.dt.title': 'DevTools · Network',
  'lab.http.dt.sim': 'Simulation',
  'lab.http.dt.network': 'Network',
  'lab.http.dt.general': 'General',
  'lab.http.dt.requestUrl': 'Request URL',
  'lab.http.dt.requestMethod': 'Request Method',
  'lab.http.dt.requestHeaders': 'Request Headers',
  'lab.http.dt.noHost': '(no Host header)',
  'lab.http.dt.inert': 'Illustrative panel: no request is sent.',
  'glossary.cat.http': 'HTTP',
  'assess.http-host.q': 'Two Host headers: what follows?',
  'assess.http-framing.q':
    'The report flags ambiguous framing: is an incident proven?',
  // --- sections ---
  'nav.sections': 'Hexsmith sections',
  'nav.subsections': 'Subsections',
  'section.overview': 'Dashboard',
  'section.guide': 'Manual',
  'section.practice': 'Practice',
  'section.tools': 'Tools',
  'section.labs': 'Labs',
  'section.simulations': 'Simulations',
  'section.glossary': 'Glossary',
  'overview.how.practice.desc':
    'Local tools, interactive labs and evidence-based simulations.',
  'overview.how.glossary.desc':
    'Find concepts and return to their related modules.',
  'overview.progress.title': 'Your assessment progress',
  'overview.progress.attempted': 'Questions attempted',
  'overview.progress.correct': 'Latest correct results',
  'overview.progress.resume': 'Open the next module to assess',
  'overview.progress.review': 'Review assessment',
  'practice.recommended': 'Recommended activity',
  'practice.recommended.desc':
    'Start with transformations and compare input and output data, then move to the labs.',
  'practice.reset': 'Reset filters',
  'section.assessment': 'Assessment',
  'practice.lead':
    'Select an area, search for an activity and open it directly. Local tools, interactive labs and simulations using synthetic data.',
  'practice.group.tools.desc':
    'Transform, compose and inspect real data, all locally.',
  'practice.group.labs.desc':
    'One mechanism at a time: predict, try and compare with the engine.',
  'practice.group.sims.desc':
    'Synthetic evidence to read: decide and justify your choice.',
  'practice.categories': 'Practice categories',
  'practice.all': 'All',
  'practice.allStages': 'All topics',
  'practice.switchLab': 'Switch lab',
  'practice.open': 'Open',
  'practice.search': 'Search activities',
  'practice.results': 'Results',
  'practice.back': 'Back to catalogue',
  'practice.crumb': 'Practice workspace',
  'hint.practice':
    'Pick a card: Tools to transform and inspect data, Labs to understand a mechanism, Simulations to decide on evidence. Every card brings you back here with one click.',
  'hint.overview':
    'Start here: the learning path, content coverage and quick access to the tools.',
  'hint.glossary':
    'Web security terms in alphabetical order: search, filter by category and jump to the linked study module.',
  'hint.assessment':
    'Exercises built on synthetic evidence: pick the best-justified answer, even when it is "insufficient data".',
  'hint.lab.cookie':
    'Change one attribute at a time, predict what the browser will do and compare your prediction with the engine.',

  // --- overview ---
  'overview.title': 'Web & application security lab',
  'overview.chain.title': 'Learning path',
  'overview.chain.desc':
    'Each module follows the chain Guide → Tool → Lab → Simulation → Assessment. Where a step is not available yet it is marked as planned, not simulated.',
  'overview.col.module': 'Module',
  'overview.col.guide': 'Manual',
  'overview.col.tool': 'Tool',
  'overview.col.lab': 'Lab',
  'overview.col.sim': 'Simulation',
  'overview.col.assess': 'Assessment',
  'overview.open': 'Open',
  'overview.planned': 'Planned',
  'overview.coverage':
    '{modules} study modules · {labs} labs · {sims} simulation cases · {items} assessment exercises.',
  'search.title': 'Search',
  'search.placeholder': 'Search modules, labs, simulations, terms, tools…',
  'search.results': 'Search results',
  'search.empty': 'No results',
  'search.emptyHint': 'Try another term or check the spelling.',
  'search.kind.module': 'Module',
  'search.kind.lab': 'Lab',
  'search.kind.glossary': 'Glossary',
  'search.kind.tool': 'Tool',
  'search.kind.simulation': 'Simulation',
  'progression.title': 'Learning path',
  'progression.desc':
    'A real teaching order: from data to protocols, then security controls, up to application vulnerabilities. Each stage builds on the previous one; open the modules and labs in the order shown.',
  'progression.modules': 'Modules:',
  'progression.labs': 'Labs:',
  'progression.stage.data': 'Data: representation and integrity',
  'progression.stage.data.desc':
    'How data is represented and transformed (encodings, hashing) and what a digest actually proves: the foundation for everything else.',
  'progression.stage.protocols': 'Protocols and web communication',
  'progression.stage.protocols.desc':
    'How requests travel: HTTP, DNS and TLS, what is in cleartext on the wire and what is protected.',
  'progression.stage.controls': 'Sessions, identity and controls',
  'progression.stage.controls.desc':
    'Cookies, tokens, headers and policies: the mechanisms that authenticate, authorise and limit what the browser can do.',
  'progression.stage.vulnerabilities': 'Vulnerabilities and artifacts',
  'progression.stage.vulnerabilities.desc':
    'How XSS, SQLi and CSRF arise, how secure and insecure configurations compare, and how to analyse artifacts and traffic.',
  'overview.tools.title': 'Quick access to the tools',
  'overview.privacy':
    'No input leaves the browser: no accounts, no uploads, no tracking.',
  'overview.eyebrow': 'Hexsmith',
  'overview.subtitle':
    'Learn to read the data of the web, to understand what it really proves and which defence it takes — all in the browser, with synthetic data.',
  'overview.hero.eyebrow': 'Start here',
  'overview.hero.title': 'Welcome to Hexsmith',
  'overview.hero.ctaPrimary': 'Start the path',
  'overview.hero.ctaSecondary': 'Open the guide',
  'overview.stats': 'Coverage and progress',
  'overview.simCases': 'Simulated cases',
  'overview.statModules': 'Modules',
  'overview.correct': 'Correct answers',
  'overview.attempted': 'attempted',
  'overview.openPractice': 'Open practice',
  'overview.start.eyebrow': 'Recommended path',
  'overview.start.title': 'Where to start',
  'overview.start.lead': 'New here? Follow these three steps in order.',
  'overview.start.cta': 'Continue with the manual',
  'overview.start.word': 'Step',
  'overview.start.studia.name': 'Study',
  'overview.start.studia.body':
    'Read the first module and follow its examples.',
  'overview.start.studia.cta': 'Open the guide',
  'overview.start.sperimenta.name': 'Experiment',
  'overview.start.sperimenta.body': 'Try the tools and the labs.',
  'overview.start.sperimenta.cta': 'Go to Practice',
  'overview.start.verifica.name': 'Check',
  'overview.start.verifica.body': 'Test what you have learned.',
  'overview.start.verifica.cta': 'Open the assessment',
  'overview.start.note': 'Progress is stored only in this browser.',
  'overview.how.laboratori.title': 'Labs',
  'overview.how.laboratori.desc':
    'Verify mechanisms and controls through interactive experiments.',
  'overview.how.title': 'Choose an activity',
  'overview.how.studia.title': 'Study',
  'overview.how.studia.desc':
    'Short lessons on two levels, linked to the glossary and a commented assessment.',
  'overview.how.sperimenta.title': 'Tools',
  'overview.how.sperimenta.desc':
    'Real tools in the browser: encodings, hashes, token and header inspectors.',
  'overview.how.simula.title': 'Simulations',
  'overview.how.simula.desc':
    'Guided cases on synthetic data: inspect real requests, responses and artifacts.',
  'overview.how.verifica.title': 'Check',
  'overview.how.verifica.desc':
    'Exercises that explain every option and the reasoning method.',
  'overview.coverageNote':
    'Some modules do not yet have a dedicated lab: in the guide they are marked as "planned", never simulated.',

  // --- glossary ---
  'glossary.title': 'Glossary',
  'glossary.search': 'Search for a term',
  'glossary.placeholder': 'E.g. CSP, SameSite, HMAC',
  'glossary.clear': 'Clear the search',
  'glossary.reset': 'Reset filters',
  'glossary.footer': '{n} terms · IT/EN',
  'glossary.index': 'Jump to letter',
  'glossary.category': 'Category',
  'glossary.all': 'All',
  'glossary.cat.token': 'Tokens',
  'glossary.cat.cookie': 'Cookies',
  'glossary.cat.csp': 'CSP',
  'glossary.cat.cors': 'CORS',
  'glossary.cat.encoding': 'Encodings',
  'glossary.cat.crypto': 'Cryptography',
  'glossary.cat.dns': 'DNS',
  'glossary.cat.tls': 'TLS',
  'glossary.cat.vuln': 'Vulnerabilities',
  'glossary.cat.access': 'Access control',
  'glossary.count': '{n} of {total} terms',
  'glossary.empty': 'No term found',
  'glossary.emptyHint':
    'Change the search or pick another category to see more terms.',
  'glossary.related': 'Related modules',
  'glossary.standards': 'Reference standards',
  'glossary.openModule': 'Manual',

  // --- labs ---
  'lab.intro': 'An experiment on a single concept: configure, predict, check.',
  'lab.cookie.title': 'Cookies: attributes and behavior',
  'lab.playground.title': 'Defense Playground',
  'lab.yes': 'Yes',
  'lab.no': 'No',
  'lab.openGuide': 'Manual',
  'lab.openSim': 'Simulation',
  'lab.openAssess': 'Assessment',
  'lab.cookie.configure': 'Configure the cookie',
  'lab.cookie.presets': 'Starting configurations',
  'lab.cookie.preset.weak': 'Weak',
  'lab.cookie.preset.hardened': 'Hardened',
  'lab.cookie.secure': 'Secure',
  'lab.cookie.httpOnly': 'HttpOnly',
  'lab.cookie.sameSite': 'SameSite',
  'lab.cookie.sameSite.unset': 'Not set',
  'lab.cookie.sameSite.Strict': 'Strict',
  'lab.cookie.sameSite.Lax': 'Lax',
  'lab.cookie.sameSite.None': 'None',
  'lab.cookie.hostPrefix': '__Host- prefix',
  'lab.cookie.domain': 'Domain attribute',
  'lab.cookie.header': 'Constructed Set-Cookie header (synthetic)',
  'lab.cookie.dt.title': 'DevTools · Application',
  'lab.cookie.dt.sim': 'Simulation',
  'lab.cookie.dt.cookies': 'Cookies',
  'lab.cookie.dt.name': 'Name',
  'lab.cookie.dt.value': 'Value',
  'lab.cookie.dt.domain': 'Domain',
  'lab.cookie.dt.path': 'Path',
  'lab.cookie.dt.hostOnly': '(host-only)',
  'lab.cookie.dt.rejected': 'The browser rejected the cookie: no entry stored.',
  'lab.cookie.dt.inert': 'Illustrative panel: the browser stores no cookie.',
  'lab.cookie.predict': 'Predict what the browser will do',
  'lab.cookie.fact.crossSitePost':
    'Is the cookie sent when another site submits a POST to your site?',
  'lab.cookie.fact.crossSiteLink':
    'Is the cookie sent when a user follows a link from another site (GET navigation)?',
  'lab.cookie.fact.scriptRead':
    'Can a script on the page read the cookie through document.cookie?',
  'lab.cookie.fact.plainHttp':
    'Is the cookie also sent over an unencrypted HTTP connection?',
  'lab.cookie.fact.subdomains': 'Is the cookie also sent to subdomains?',
  'lab.cookie.check': 'Compare',
  'lab.cookie.reset': 'Reset',
  'lab.cookie.needAll':
    'Answer every question to compare your prediction with the engine.',
  'lab.cookie.result': 'Result',
  'lab.cookie.yourGuess': 'Your prediction',
  'lab.cookie.expected': 'Engine',
  'lab.cookie.match': 'Correct',
  'lab.cookie.mismatch': 'Review',
  'lab.cookie.score': '{ok} of {n} predictions correct.',
  'lab.cookie.rejected.hostPrefixRules':
    'The browser rejects this cookie: the __Host- prefix requires Secure, Path=/ and no Domain attribute.',
  'lab.cookie.rejected.noneNeedsSecure':
    'The browser rejects this cookie: SameSite=None is only accepted together with Secure.',
  'lab.cookie.reason.rejected':
    'The cookie is not stored, so it is never sent or read.',
  'lab.cookie.reason.sameSiteNone':
    'SameSite=None: the cookie also accompanies cross-site requests.',
  'lab.cookie.reason.sameSiteLaxDefault':
    'SameSite is absent: modern browsers apply Lax by default (behavior varies by browser and version).',
  'lab.cookie.reason.sameSiteLax':
    'SameSite=Lax: the cookie only travels with top-level GET navigations, not with cross-site POSTs.',
  'lab.cookie.reason.sameSiteStrict':
    'SameSite=Strict: the cookie is never sent on requests coming from another site.',
  'lab.cookie.reason.httpOnlySet':
    'HttpOnly: the cookie is hidden from document.cookie, so from an injected script.',
  'lab.cookie.reason.httpOnlyMissing':
    'HttpOnly is absent: any script running in the page can read the cookie.',
  'lab.cookie.reason.secureSet': 'Secure: the cookie only travels over HTTPS.',
  'lab.cookie.reason.secureMissing':
    'Secure is absent: the cookie may also be sent over plain HTTP.',
  'lab.cookie.reason.domainSet':
    'Domain is set: the cookie is shared with every subdomain.',
  'lab.cookie.reason.hostOnly':
    'No Domain: the cookie stays bound to the host that set it.',
  'lab.cookie.note':
    'The lab describes modern browser behavior (RFC 6265bis); details vary by browser and version. It is an educational simulation: it does not prove the security of a real application.',

  // --- guide (links) ---
  'study.openLab': 'Lab',
  'study.openAssess': 'Assessment',
  'study.labsTitle': 'Linked practice',

  // --- assessment ---
  'assess.hashing-trust.o0':
    'Yes: the match proves the value came from the sender',
  'assess.hashing-trust.w0': 'The value does not authenticate the sender.',
  'assess.hashing-trust.o1':
    'A modification of the content in transit is proven',
  'assess.hashing-trust.w1': 'A match does not prove modification.',
  'assess.hashing-trust.o2':
    'No: a match is not enough, the reference’s provenance must be verified',
  'assess.hashing-trust.w2': 'Verify reference provenance.',
  'assess.hashing-trust.o3':
    'Yes, because the digest is computed with SHA-256, a strong algorithm',
  'assess.hashing-trust.w3':
    'A strong algorithm says nothing about who supplied the reference: an unauthenticated value can be replaced together with the file.',
  'assess.hashing-collision.o0': 'SHA-256 with an authenticated reference',
  'assess.hashing-collision.w0': 'Algorithm and reference both matter.',
  'assess.hashing-collision.o1': 'MD5 with an authenticated reference',
  'assess.hashing-collision.w1': 'MD5 has known collisions.',
  'assess.hashing-collision.o2': 'SHA-256 without an authenticated reference',
  'assess.hashing-collision.w2':
    'Without an authenticated reference, whoever alters the file can also recompute and replace the digest: the algorithm alone is not enough.',
  'assess.hashing-collision.o3': 'SHA-1 with an authenticated reference',
  'assess.hashing-collision.w3':
    'SHA-1 has demonstrated practical collisions: it is unsuitable against an adversary, even with an authenticated reference.',
  'assess.http-host.o0': 'Authorized access',
  'assess.http-host.w0': 'Host does not authenticate.',
  'assess.http-host.o1': 'Confirmed compromise',
  'assess.http-host.w1': 'This does not prove compromise.',
  'assess.http-host.o2': 'Confirmed cache poisoning',
  'assess.http-host.w2':
    'Duplicate Host headers are an indicator worth investigating: cache poisoning needs the cached response and the cache key.',
  'assess.http-host.o3': 'Invalid request',
  'assess.http-host.w3': 'HTTP/1.1 requires exactly one Host.',
  'assess.http-framing.o0':
    'Yes: ambiguous framing alone proves an incident occurred',
  'assess.http-framing.w0': 'Actual behavior is not observed.',
  'assess.http-framing.o1':
    'Insufficient data: authorised evidence from proxy and server is needed',
  'assess.http-framing.w1': 'Authorized proxy and server evidence is needed.',
  'assess.http-framing.o2':
    'No: ambiguous framing carries no risk for the application',
  'assess.http-framing.w2': 'Risk is not ruled out.',
  'assess.http-framing.o3':
    'Yes: Content-Length plus Transfer-Encoding proves smuggling',
  'assess.http-framing.w3':
    'The header pair is an indicator: smuggling needs the proxy and the server to interpret it differently, and that must be observed.',
  'assess.cookie-httponly.o0':
    'That an attacker has already stolen the session using an injected script.',
  'assess.cookie-httponly.w0':
    'The header describes a configuration, not an event. Talking about theft requires logs of unusual session use.',
  'assess.cookie-httponly.o1':
    'That a script running in the page can read the cookie via document.cookie.',
  'assess.cookie-httponly.w1':
    'HttpOnly is missing: the configuration exposes the cookie to scripts. It is an exposure, not proof of theft.',
  'assess.cookie-httponly.o2':
    'That the cookie is safe because Path=/ restricts its use to the whole site.',
  'assess.cookie-httponly.w2':
    'Path limits which paths receive the cookie, but it is not a security control against reading or interception.',
  'assess.cookie-httponly.o3':
    'That the cookie cannot be read by JavaScript because it is a session cookie.',
  'assess.cookie-httponly.w3':
    'Being a session cookie (no Expires) is about lifetime: without HttpOnly, document.cookie can still read it.',
  'assess.cookie-secure.o0': 'HttpOnly.',
  'assess.cookie-secure.w0':
    'HttpOnly hides the cookie from scripts; it does not control the channel it is sent on.',
  'assess.cookie-secure.o1': 'SameSite=Lax.',
  'assess.cookie-secure.w1':
    'SameSite concerns cross-site requests, not channel encryption.',
  'assess.cookie-secure.o2': 'SameSite=Strict.',
  'assess.cookie-secure.w2':
    'Strict limits cross-site sending, but an http:// link to the same site can still send the cookie in clear.',
  'assess.cookie-secure.o3': 'Secure.',
  'assess.cookie-secure.w3':
    'Secure makes the cookie travel only over HTTPS. Combine it with HSTS to reduce plain-text links.',
  'assess.cookie-lax-post.o0':
    'No: Lax sends the cookie only on top-level GET navigations.',
  'assess.cookie-lax-post.w0':
    'Correct. Mind the limits: a GET with side effects is still reachable, so Lax does not replace anti-CSRF tokens.',
  'assess.cookie-lax-post.o1':
    'Yes, SameSite=Lax always sends the cookie, even on POSTs from other sites.',
  'assess.cookie-lax-post.w1':
    'Lax does not send the cookie on cross-site POSTs: that is exactly what reduces CSRF risk.',
  'assess.cookie-lax-post.o2':
    'It depends on HttpOnly, which controls whether the cookie accompanies requests.',
  'assess.cookie-lax-post.w2':
    'HttpOnly concerns reading by scripts, not sending the cookie with requests.',
  'assess.cookie-lax-post.o3':
    'No: Lax withholds the cookie even on GET navigations coming from another site.',
  'assess.cookie-lax-post.w3':
    'Lax allows exactly top-level GET navigations: that is the case that stays reachable.',
  'assess.cookie-host-limits.o0':
    'That sessions are safe from every attack, because every protective attribute is present.',
  'assess.cookie-host-limits.w0':
    'A solid configuration reduces specific risks; there is no "safe from every attack" and a header does not prove it.',
  'assess.cookie-host-limits.o1':
    'Nothing: the data is insufficient even to assess the cookie’s configuration.',
  'assess.cookie-host-limits.w1':
    'The data is enough to assess the cookie attributes: they are all in the header. What is missing is evidence about the rest of the application.',
  'assess.cookie-host-limits.o2':
    'That the cookie is well configured, but nothing shows the whole application is secure.',
  'assess.cookie-host-limits.w2':
    'Correct: the configuration can be assessed and is solid, but the conclusion cannot be extended to the whole application.',
  'assess.cookie-host-limits.o3':
    'That the __Host- prefix makes the session immune to XSS and any unauthorised use.',
  'assess.cookie-host-limits.w3':
    '__Host- enforces Secure, Path=/ and no Domain; HttpOnly limits reading, but an injected script can still act within the session.',
  'assess.jwt-alg-none.o0':
    'That the token content is encrypted and can only be read by the server holding the key.',
  'assess.jwt-alg-none.w0':
    'A signed JWT is not encrypted: the payload is readable by anyone who holds it.',
  'assess.jwt-alg-none.o1':
    'That it is the safest mode, because it depends on no key being kept safe by the issuer.',
  'assess.jwt-alg-none.w1':
    'Without a signature nobody can vouch for who issued the token: it is the opposite of safe.',
  'assess.jwt-alg-none.o2':
    'That the token is signed with an empty key, so it is only valid for tests.',
  'assess.jwt-alg-none.w2':
    'With alg=none there is neither signature nor key: an empty secret with HS256 would be a different flaw, and the header would show it.',
  'assess.jwt-alg-none.o3':
    'That the token is unsigned: whoever accepts it cannot verify its authenticity.',
  'assess.jwt-alg-none.w3':
    'Correct. Servers must reject alg=none and accept only the expected algorithms.',
  'assess.jwt-decode-not-verify.o0':
    'Yes: if the payload is readable, the token is authentic and unaltered.',
  'assess.jwt-decode-not-verify.w0':
    'The payload is merely encoded: anyone can read it or build an identical one. It does not prove authenticity.',
  'assess.jwt-decode-not-verify.o1':
    'No: decoding does not verify the signature; the issuer’s key is needed.',
  'assess.jwt-decode-not-verify.w1':
    'Correct. Signature verification is a separate step, done with the right key.',
  'assess.jwt-decode-not-verify.o2':
    'Only if the algorithm is HS256, because it uses a shared secret.',
  'assess.jwt-decode-not-verify.w2':
    'Every algorithm needs an explicit verification; reading the payload never replaces it.',
  'assess.jwt-decode-not-verify.o3':
    'Yes, if the iss claim matches the issuer that is expected.',
  'assess.jwt-decode-not-verify.w3':
    'iss is also written by whoever forges the token: without signature verification it proves no provenance.',
  'assess.jwt-expired-ok.o0':
    'That the server does not check exp: a vulnerability confirmed by the 200 response alone.',
  'assess.jwt-expired-ok.w0':
    'A 200 on an endpoint that may be public does not prove exp is ignored.',
  'assess.jwt-expired-ok.o1':
    'That the token was stolen and replayed by an attacker after the expiry time had passed.',
  'assess.jwt-expired-ok.w1':
    'An expired token does not indicate theft; the log holds no evidence about where the token came from.',
  'assess.jwt-expired-ok.o2':
    'That the data is not enough: the full request and the endpoint’s authentication needs are unknown.',
  'assess.jwt-expired-ok.w2':
    'Correct: a vulnerability is not declared without evidence. You list the missing data and how to check it in a test environment.',
  'assess.jwt-expired-ok.o3':
    'That the endpoint almost certainly uses a cache that answers requests regardless of authentication.',
  'assess.jwt-expired-ok.w3':
    'A cache is one possible explanation, not a proven one: the log shows no cache headers.',
  'assess.csp-unsafe-inline.o0':
    "'unsafe-inline' allows inline scripts, so many injected XSS stay executable.",
  'assess.csp-unsafe-inline.w0':
    'Correct. Prefer a nonce or hash for the inline scripts you really need.',
  'assess.csp-unsafe-inline.o1':
    'It blocks every script on the page, including those served by the same site.',
  'assess.csp-unsafe-inline.w1':
    'Scripts from the same site are allowed: the policy does not block them.',
  'assess.csp-unsafe-inline.o2':
    "'self' allows scripts coming from any domain, including external ones.",
  'assess.csp-unsafe-inline.w2':
    "'self' means the page’s own origin only, not any domain.",
  'assess.csp-unsafe-inline.o3':
    "That 'self' also blocks fetch requests to the same site’s APIs.",
  'assess.csp-unsafe-inline.w3':
    "connect-src falls back to default-src 'self' and allows requests to the same origin: they are not blocked.",
  'assess.csp-nonce.o0':
    'A random per-response nonce (or the script’s hash) in script-src.',
  'assess.csp-nonce.w0':
    'Correct: only the script carrying the expected nonce (or hash) runs.',
  'assess.csp-nonce.o1':
    'Adding * to script-src, so the inline script gets executed.',
  'assess.csp-nonce.w1':
    '* allows scripts from any origin: it cancels the benefit of the policy.',
  'assess.csp-nonce.o2':
    'Turning off the CSP on that page, so the script is not blocked.',
  'assess.csp-nonce.w2':
    'Without CSP you lose a defense layer for the whole page.',
  'assess.csp-nonce.o3':
    'A fixed nonce written in the HTML and reused on every response of the page.',
  'assess.csp-nonce.w3':
    'A predictable or reused nonce can be copied into an injected script: it must be random per response.',
  'assess.csp-redirect.o0':
    'You declare the page vulnerable to XSS, because the scanner found no CSP header at all.',
  'assess.csp-redirect.w0':
    'A missing CSP is not a vulnerability by itself, and here you do not even hold the relevant response.',
  'assess.csp-redirect.o1':
    'You ignore the finding: automated scanners produce many false positives.',
  'assess.csp-redirect.w1':
    'Ignoring it is not proportionate: the signal should be verified, not dismissed.',
  'assess.csp-redirect.o2':
    'You check the final HTML response: the policy may sit on the 200, not on the redirect.',
  'assess.csp-redirect.w2':
    'Correct: get the right evidence before concluding, then judge whether the defense is really missing.',
  'assess.csp-redirect.o3':
    'You immediately add the CSP to the 301 response to close the scanner’s finding.',
  'assess.csp-redirect.w3':
    'CSP protects the HTML document the browser renders: on a 301 it does not apply to the final page.',
  'assess.cors-sop-default.o0':
    'The read succeeds: without CORS headers everything is allowed.',
  'assess.cors-sop-default.w0':
    'The opposite: without CORS headers the cross-origin read is denied, not allowed.',
  'assess.cors-sop-default.o1':
    'The browser blocks the cross-origin read: the Same-Origin Policy applies.',
  'assess.cors-sop-default.w1':
    'Correct: the Same-Origin Policy is the safe default; CORS exists to relax it explicitly.',
  'assess.cors-sop-default.o2': 'The request never leaves at all.',
  'assess.cors-sop-default.w2':
    'The request can leave (the server receives it): it is reading the response that is blocked.',
  'assess.cors-sop-default.o3':
    'The request is always preceded by an OPTIONS preflight that the server rejects.',
  'assess.cors-sop-default.w3':
    'Preflight applies to non-simple requests: a simple GET is sent without it and only the reading is blocked.',
  'assess.cors-reflection.o0':
    'No risk: the origin matches the request’s, so it is a proper allowlist.',
  'assess.cors-reflection.w0':
    'From a single exchange reflection is indistinguishable from an allowlist: with credentials it must be avoided.',
  'assess.cors-reflection.o1':
    'The browser always ignores credentials in CORS requests, so nothing is exposed.',
  'assess.cors-reflection.w1':
    'Credentials are shared precisely when Access-Control-Allow-Credentials is true.',
  'assess.cors-reflection.o2':
    'The risk is theoretical: the browser rejects any value that is not a configured origin.',
  'assess.cors-reflection.w2':
    'The browser cannot know how the server chose the value: it accepts the reflected origin when it matches the request’s.',
  'assess.cors-reflection.o3':
    'Reflecting the origin with credentials lets every site read authenticated responses.',
  'assess.cors-reflection.w3':
    'Correct: reflection authorizes every origin, because each one sees its own echoed back.',
  'assess.cors-wildcard-scope.o0':
    'Yes, always: the wildcard is a vulnerability in every case, even with public data.',
  'assess.cors-wildcard-scope.w0':
    'Not automatic: on public data a wildcard without credentials is often acceptable.',
  'assess.cors-wildcard-scope.o1':
    'It depends: without credentials, what matters is how sensitive the returned data is.',
  'assess.cors-wildcard-scope.w1':
    'Correct: you need to know the data sensitivity before concluding.',
  'assess.cors-wildcard-scope.o2':
    'No, never: the wildcard without credentials is always safe, whatever data it returns.',
  'assess.cors-wildcard-scope.w2':
    'Not guaranteed: if the endpoint returns non-public data the wildcard exposes it to anyone.',
  'assess.cors-wildcard-scope.o3':
    'Yes: with * the browser still sends the user’s cookies to any requesting site.',
  'assess.cors-wildcard-scope.w3':
    'With Access-Control-Allow-Origin: * the browser does not allow credentialed requests: Fetch forbids that combination.',
  'assess.encoding-base64.o0':
    'Yes: Base64 is a reversible, keyless encoding; it encrypts nothing.',
  'assess.encoding-base64.w0':
    'Correct. Confidentiality needs real encryption, with key management.',
  'assess.encoding-base64.o1':
    'No: Base64 is a form of encryption, because the text looks unreadable at a glance.',
  'assess.encoding-base64.w1': 'Base64 uses no key: anyone can decode it.',
  'assess.encoding-base64.o2':
    'Only for the URL-safe variant, which uses a different and safer alphabet.',
  'assess.encoding-base64.w2':
    'The URL-safe variant changes the alphabet, not the nature of the transformation.',
  'assess.encoding-base64.o3':
    'No: Base64 with correct padding is weak encryption, similar to ROT13.',
  'assess.encoding-base64.w3':
    'Neither Base64 nor ROT13 is encryption: without a key there is no confidentiality, even if the text looks obscured.',
  'assess.encoding-double.o0':
    'A database error that returned the text already encoded twice.',
  'assess.encoding-double.w0':
    'Nothing in the string points to a database error: it is a recognisable percent sequence.',
  'assess.encoding-double.o1':
    'The text was encrypted by the server before being written to the application log.',
  'assess.encoding-double.w1':
    'Percent-encoding does not encrypt: it is reversible without a key.',
  'assess.encoding-double.o2':
    'An SQL injection that already succeeded and was recorded by the logging system.',
  'assess.encoding-double.w2':
    '%253Cb%253E decodes to <b>, an HTML tag: it is not an SQL payload nor proof that an attack succeeded.',
  'assess.encoding-double.o3':
    "Double percent-encoding: %25 is '%', so two decodings yield <b>.",
  'assess.encoding-double.w3':
    'Correct: double encoding is used to slip past filters that decode only once.',
  'assess.encoding-canonical.o0':
    'Add one more decoding step in the filter, to cover the second one too.',
  'assess.encoding-canonical.w0':
    'Extra decoding steps in the filter do not guarantee matching the application’s own decoding.',
  'assess.encoding-canonical.o1':
    'Ban the % character, to stop any encoded sequence upstream.',
  'assess.encoding-canonical.w1':
    'Forbidding % breaks legitimate data and does not fix the mismatch between filter and application.',
  'assess.encoding-canonical.o2':
    'Canonicalize once, before validating, and validate the final form that will be used.',
  'assess.encoding-canonical.w2':
    'Correct: you validate what will really be used, after a single, predictable normalisation.',
  'assess.encoding-canonical.o3':
    'Drop validation and rely only on the application’s own decoding step.',
  'assess.encoding-canonical.w3':
    'Without validation the input is unchecked: the flaw is the mismatch between the two decodings, not the check itself.',
  'assess.title': 'Assessment',
  'assess.intro':
    'Every exercise starts from synthetic evidence. Answering "insufficient data" is correct when the evidence is not enough.',
  'assess.module': 'Module',
  'assess.all': 'All modules',
  'assess.answer': 'Answer',
  'assess.explain.title': 'Why you were wrong',
  'assess.explain.you': 'Your answer',
  'assess.explain.correct': 'Correct answer',
  'assess.explain.method':
    'Compare your choice with the correct one: mistakes often come from a recurring confusion (encoding/encryption, hashing/integrity, authentication/authorisation, indicator/proof). Re-read the evidence and check the conditions before concluding.',
  'assess.retry': 'Retry',
  'assess.correct': 'Correct',
  'assess.wrong': 'Review',
  'assess.why': 'Why',
  'assess.progress': '{done} of {total} answered · {ok} correct',
  'assess.review': 'Review',
  'assess.review.empty': 'No mistakes to review.',
  'assess.review.intro':
    'Exercises you got wrong: reread the module and retry.',
  'assess.openGuide': 'Manual',
  'assess.reset': 'Reset',
  'assess.privacy':
    'Progress only stores the exercise id, the outcome and the day, in this browser. Nothing is sent.',
  'assess.kind.concept': 'Concept',
  'assess.kind.evidence': 'Evidence',
  'assess.kind.decision': 'Decision',
  'assess.kind.uncertainty': 'Uncertainty',
  'assess.pick': 'Choose an answer',

  'assess.cookie-httponly.q':
    'A service sets its session cookie with: Set-Cookie: sid=demo123; Path=/. What does this header demonstrate?',

  'assess.cookie-secure.q':
    'The site is reachable over HTTPS, but some old links still use http://. Which attribute prevents the session cookie from being sent over plain HTTP?',

  'assess.cookie-lax-post.q':
    'A form on another site submits a POST to your site. The session cookie has SameSite=Lax. Does the browser send the cookie?',

  'assess.cookie-host-limits.q':
    'You only have this header: __Host-sid=x; Path=/; Secure; HttpOnly; SameSite=Strict. A colleague says: "so sessions are safe from every attack". What can you support?',

  'assess.jwt-alg-none.q':
    'The decoded header of a token is {"alg":"none","typ":"JWT"} and the signature part is empty. What does this indicate?',

  'assess.jwt-decode-not-verify.q':
    'You have this token (synthetic data): eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTQyIiwicm9sZSI6ImFkbWluIiwiaXNzIjoiaHR0cHM6Ly9pZHAuZXhhbXBsZSJ9.Xk3p9aQ2mYw7Lr0tVb5NcHd8EfGhJiKl. You decode the second segment from Base64URL and read {"sub":"user-42","role":"admin","iss":"https://idp.example"}. Does that prove the signature is valid?',

  'assess.jwt-expired-ok.q':
    'A token’s exp claim is in the past. A log only shows "GET /api/status 200" for that request, with no other detail. What do you conclude?',

  'assess.csp-unsafe-inline.q':
    "A page replies with: Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'. What is the main limitation?",

  'assess.csp-nonce.q':
    "You must allow one inline script without using 'unsafe-inline'. Which mechanism do you choose?",

  'assess.csp-redirect.q':
    'An automatic scanner reports "CSP missing". You only have the header of a 301 (redirect) response. What do you do?',

  'assess.cors-sop-default.q':
    'A page on https://a.example runs fetch(\'https://b.example/api/profile\'). b.example answers “HTTP/1.1 200 OK”, Content-Type: application/json, body {"name":"demo"}, with no Access-Control-* header at all. What happens in the browser?',

  'assess.cors-reflection.q':
    'A response shows Access-Control-Allow-Origin equal to the request Origin and Access-Control-Allow-Credentials: true. What is the main risk?',

  'assess.cors-wildcard-scope.q':
    'An endpoint responds with Access-Control-Allow-Origin: * and no credentials. Is it a security problem?',

  'assess.encoding-base64.q':
    'The “token” field of a configuration export contains U2VjcmV0MTIz. The team calls it “encrypted”. Are you right to object?',

  'assess.encoding-double.q':
    'The string %253Cb%253E appears in the logs. What happened?',

  'assess.encoding-canonical.q':
    'A filter decodes the input once and checks it; the application decodes it a second time after the check. Which principle fixes the flaw?',
};
