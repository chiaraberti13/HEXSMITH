# Design system — Hexsmith (WEBFANG)

## Studio Design System condiviso (DS-01)

Dal 2026-12-04 la presentazione di Hexsmith (WEBFANG) usa il design system condiviso della famiglia Studio (riferimento: COMPTIA-SECURITY-SY0-701), vendorizzato in `src/design-system.css` (identico negli altri repository; si modifica solo in modo coordinato).

- **Token** `--ds-*` (canvas, surface, ink, accent, primary, stroke, focus, feedback, raggi, ombre, spaziature, font). Night è il default; Day si attiva con `data-theme="light"` su `<html>`; `.ds-theme-day` forza Day su un sottoalbero (usato per le simulazioni che replicano un'app reale chiara).
- **Componenti** `.ds-header`, `.ds-brand`, `.ds-tabs`/`.ds-tab`, `.ds-seg` (lingua IT/EN e tema sole|luna con `aria-pressed`), `.ds-btn`/`.ds-btn-primary`, focus visibile uniforme (`outline: 2px solid var(--ds-focus)`).
- **Tipografia**: Inter e JetBrains Mono variable, self-hosted via `@fontsource-variable` (solo subset latin/latin-ext, `font-src 'self'` invariato: nessuna richiesta a terze parti).
- **Colore**: primario cyan-700 `#155e75` con testo bianco (≥ 4,5:1 in Day e Night); gli accenti chiari di Night non sono mai usati come riempimento con testo chiaro. Day e Night verificati con axe (WCAG 2.2 AA).
- **Integrazione**: i token storici del progetto sono alias di `--ds-*` in `src/index.css`; import del design system non layerato.
- **Ordine controlli header**: lingua IT|EN, poi tema sole|luna; etichette Day/Night localizzate nel catalogo i18n.
- **Verifiche**: test unitari 178/178, e2e 26/26 (Chromium, axe AA a 320 px Day/Night e gate privacy inclusi), `tsc`, `eslint` e `prettier --check` puliti.
- **Limiti dichiarati**: nessuna revisione di un designer umano né test con utenti reali; stampa e `forced-colors` non verificati sistematicamente.
