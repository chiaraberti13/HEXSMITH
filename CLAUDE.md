# Istruzioni Claude Code

@./AGENTS.md
@./docs/COMPETENZE.md

Cerca e analizza le roadmap preesistenti prima di modificarle. Se non esistono, genera `docs/ROADMAP.md` dopo l’assessment; altrimenti consolida e aggiorna la roadmap nel percorso canonico. Applica il protocollo di inizializzazione e sviluppo di AGENTS.md. Non limitarti a pianificare: implementa, verifica e pubblica progressivamente su main. Mantieni la roadmap aggiornata. Comunica in italiano. Le istruzioni specifiche del progetto compatibili con questo protocollo devono essere preservate.

A ogni sessione riesamina tutte le attività residue, applica i criteri di chiusura e continua con le attività indipendenti in caso di blocco. Non creare una roadmap vuota prima dell’analisi. Non dichiarare concluso il progetto prima della validazione finale.

**Vincolo di pubblicazione (obbligatorio):** ogni tranche verificata va SEMPRE pubblicata su `main` (`git push origin HEAD:main`), mai solo su un branch di lavoro. Nessun force push; se il push su `main` è rifiutato, integrare senza perdere modifiche e riportare l'impedimento senza dichiarare la pubblicazione riuscita. Dopo ogni push verificare lo SHA su `origin/main`.

**Vincolo sulle simulazioni (obbligatorio):** le simulazioni devono usare STRUMENTI REALI in un MONDO FINTO. L'interfaccia deve riprodurre fedelmente strumenti veri (terminale con `file`, `xxd`, `strings`, `sha256sum`, `curl`, `dig`, `openssl`; DevTools; ispettori di rete e di artefatti), con il formato di output e il comportamento degli originali. I calcoli sui dati devono essere reali (hash, magic bytes, decodifica, parsing, confronto di policy) e applicati solo a dati sintetici (domini `.example`, indirizzi RFC 5737, file, certificati e token inventati). Non sono ammessi quiz con cornice, screenshot statici né output pre-scritti al posto di un calcolo reale. Resta vietato qualsiasi accesso a reti, sistemi o shell reali: comandi a insieme chiuso, niente pipe/redirect/sostituzioni, nessuna persistenza dell'input. Ogni superficie va etichettata «Simulazione». Ogni nuova simulazione ha obiettivi verificabili dagli eventi reali del tool, un debrief con «cosa hai osservato» e «cosa NON puoi concludere», test unitari del motore e un E2E con controllo «nessuna richiesta esterna».

@./docs/DESIGN_SYSTEM_CANONICO.md

**Obbligatorio:** consultare il prototipo HTML canonico indicato nel mandato prima di modificare UI/UX.
