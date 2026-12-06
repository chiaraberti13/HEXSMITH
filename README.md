<p align="center"><img src="assets/project-icon.svg" alt="HEXSMITH project icon" width="48"></p>
<p align="center"><sub>Icon: <a href="https://fontawesome.com/">Font Awesome Free</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · color adapted</sub></p>

<p align="center">
  <img src="assets/banner.svg" alt="Hexsmith — Offensive Web Toolkit; context → transformation → defense; in development" width="100%">
</p>

<p align="center"><a href="README.md">🇬🇧 English</a> · <a href="README.it.md">🇮🇹 Italiano</a></p>

<p align="center">
  <img src="https://img.shields.io/badge/status-in%20development-F2C94C?style=flat-square" alt="Project status: in development">
  <img src="https://img.shields.io/badge/category-OFFENSIVE%20WEB%20SECURITY-D73A4A?style=flat-square" alt="Category: offensive web security">
  <img src="https://img.shields.io/badge/stack-TypeScript-8B949E?style=flat-square" alt="Stack: TypeScript">
  <img src="https://img.shields.io/badge/runtime-client--side-22D3EE?style=flat-square" alt="Runtime: client-side">
  <img src="https://img.shields.io/badge/docs-EN%20%7C%20IT-8B5CF6?style=flat-square" alt="Documentation: English and Italian">
  <img src="https://img.shields.io/badge/licence-GPL--3.0-2EA043?style=flat-square" alt="GPL-3.0 licence">
</p>

# Hexsmith

> Transform a string, understand what changes, and learn which defense fits the
> right context.
>
> A client-side "offensive web" toolkit that binds every transformation to its
> **context of use** and its **defensive countermeasure** — usable by experts
> and beginners alike.

<p align="center"><a href="https://hexsmith-eta.vercel.app/"><strong>Live demo</strong></a> · <a href="docs/ROADMAP.md"><strong>Roadmap</strong></a> · <a href="SECURITY.md">Security</a> · <a href="CONTRIBUTING.md">Contributing</a> · <a href="descrizione.md">Project description</a> · <a href="LICENSE">Licence</a> · <a href="https://github.com/chiaraberti13/hexsmith/issues">Issues</a></p>

> Hexsmith is in development. See the [roadmap](docs/ROADMAP.md) for feature
> status and the checks planned for the first stable release.

<p align="center">
  <img src="assets/screenshot.png" alt="Hexsmith running in the browser: a plain-language intro, the Transform workbench encoding a string to Base64, and the context-and-defense panel" width="100%">
</p>

## Quick navigation

- [Architecture Diagram](#-architecture-diagram)
- [What is Hexsmith?](#what-is-hexsmith)
- [What exists today?](#what-exists-today)
- [Development setup](#development-setup)
- [Security and privacy principles](#security-and-privacy-principles)
- [Documentation and roadmap](#documentation-and-roadmap)
- [Licence](#licence)

## What is Hexsmith?

Hexsmith is a "Swiss-army knife" for offensive web security that runs **entirely
in the browser**. Its identity is not "many operations": it is a single idea —
**context → transformation → defense**. For every step the tool always shows
four things:

1. **What** the transformation does.
2. **Where** it is relevant and which prerequisites it needs.
3. **What it does _not_ prove** (a generated payload is not proof of a vulnerability).
4. **How to defend**, with a safe example and a CWE/OWASP reference.

A bug-bounty hunter or a pentester composes a **chain of transformations**
(encode/decode, hashing, didactic payload generation), **saves it in a shareable
URL** and reuses it daily. A back-end developer decodes a JWT and copies the
correct fix into their stack. A beginner uses the guided mode and the
"Suggest" wizard.

## What exists today?

- **Transformations** between text and bytes, including Base64, URL encoding, HTML entities, hex, Unicode escapes, hashing (MD5, SHA-1/256/384/512) and HMAC.
- **Composable recipes** with undo/redo and import and export in Hexsmith format, plus CyberChef recipe import for the supported transforms.
- **Local inspection** of JWTs, the `Set-Cookie` and `Content-Security-Policy` headers, and raw HTTP requests (no traffic is sent).
- **Format auto-detect** that suggests the likely decoding, applied only on manual confirmation.
- **Guided workflows** with defense panels, a sanitized HTML preview, and a regular expression tester.
- **Interactive tool mockups**: guided scenarios (JWT, cookies, CSP, encoding) on synthetic-only data. Pick a preset case or edit the input and parameters, read the inert simulated command line, and launch a simulated execution that runs the real tool locally and explains what you observe, what it means and — above all — what you cannot conclude. No commands, network or file access.
- **Seven sections** (Overview, Guide, Tools, Labs, Simulations, Glossary, Assessment) with shareable deep links (`#/labs/cookie`); legacy links such as `#study` or `#recipe=…` keep working.
- **Cookie Lab**: predict the effect of each `Set-Cookie` attribute, then compare with the real local inspector. Synthetic data only, no network.
- **Assessment**: scenario-based exercises with an explanation for every option and a review list; only the exercise id, outcome and day are stored locally.
- **Multi-level study guide** (`Guide` section): Base/Advanced tracks per module, operational checklists (including "what not to infer"), an inline glossary, and two-way links to the matching simulation.

## 🗺️ Architecture Diagram

```mermaid
flowchart TD
    vite["Vite"] --> pwa["Installable PWA"]
    vite --> file["Standalone HTML file"]
    pwa --> app["React interface"]
    file --> app
    app --> transforms["Transformations and reports"]
    app --> recipes["Recipe engine"]
    app --> regex["Regex worker"]
```

Vite builds a PWA and a standalone HTML file from the same React app. The browser processes transformations, recipes, and reports locally. A separate worker evaluates regular expressions.

## Development setup

Install Git, an accepted Node.js line (**22.x or 24.x**) and **pnpm 10.28.0**
(via `corepack`). The recommended exact Node version is in [`.nvmrc`](.nvmrc);
the accepted range is in [`package.json`](package.json).

```bash
git clone https://github.com/chiaraberti13/hexsmith.git
cd hexsmith
corepack enable
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
```

To run the app locally or produce the two build variants:

```bash
pnpm dev                 # local dev server
pnpm build               # production build (PWA, offline-capable)
pnpm build:singlefile    # single HTML file, runnable from file://
```

Dependency lifecycle scripts are disabled by default (see [`.npmrc`](.npmrc)).

## Security and privacy principles

Input, tokens and keys are processed **locally**; the app does not transmit them
to remote services. No third-party font, script or asset is loaded at runtime.
The UI **never executes** payloads: they are rendered as text; HTML is sanitized
with DOMPurify only where a live preview is genuinely required. A generated
payload is didactic and inert — **it is not proof of a vulnerability**.

Use only on systems, files and accounts you own or are explicitly authorized to
test. Read [security scope and reporting](SECURITY.md).

## Documentation and roadmap

The project document and phased plan live in [`docs/ROADMAP.md`](docs/ROADMAP.md);
a bilingual, CV-oriented description is in [`descrizione.md`](descrizione.md).
The shared interface standard (tokens, header, Light/Dark themes) is in
[`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

Public documentation is available in English and Italian. The runtime UI is
bilingual IT/EN by design; the roadmap document is authored in Italian.

Contributions use dedicated branches and pull requests. Consult
[CONTRIBUTING.md](CONTRIBUTING.md) before changing code or documentation.

## Licence

Hexsmith is distributed under the **GNU GPL-3.0 License**. See [`LICENSE`](LICENSE)
for the full terms. Third-party dependencies remain subject to their own licences.

## Community and collaboration

- [Contributing](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security reports](SECURITY.md)
- [Accessibility and verification limits](ACCESSIBILITY.md)
- [Report a problem or propose an improvement](https://github.com/chiaraberti13/hexsmith/issues/new/choose)
- [Project license](LICENSE)
