# Yojana Saathi

An **unofficial, educational welfare-information prototype**. Explore a bundled catalog of seven Indian welfare schemes, compare entries, and use a local keyword-based roadmap. This version is intentionally a no-key demo, not an official government service, eligibility checker, fraud detector, or production citizen-data system.

## Run locally

Requirements: Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173). The Express demo API listens on loopback only at http://127.0.0.1:5000. To run a production-style static bundle:

```sh
npm run build
NODE_ENV=production npm start
```

Then open http://127.0.0.1:5000. On PowerShell set `$env:NODE_ENV = 'production'` before `npm start`. The browser planner and scam indicator checker run locally and need no backend. Once a page and its assets are loaded, planner lookups work without a network connection; a cold offline page load is not supported (no service worker). The optional API exposes the same deterministic logic. `PORT` may override the API port; no provider keys are required or used.

## What actually works

- Static multilingual scheme catalog and side-by-side comparison. Catalog counts reflect the selected state and type; topic browsing never requests age, income or identity information. The comparison, detail pages and Unicode text checklist exports explicitly present conservative sourced reference scopes, not verified requirements or co-claim advice. The roadmap searches a small bundled catalog using English, Hindi, Tamil, Telugu and Bengali keywords and filters state entries by an explicit state. Its output consists of possible catalog leads and verification steps, not personalized eligibility or real-time official facts. Confirm all dates, entitlements and links independently on the relevant government website.
- **Welfare Action Workspace**: save catalog entries directly from browse or detail, mark six preparation steps per scheme, revisit after reload, reset, remove or download a Unicode text checklist. All five supported languages have translated controls and scheme-specific questions. Data is restricted to known scheme IDs and fixed checkbox IDs in browser localStorage; no account, cloud sync, encryption, personal data or document uploads. Shared-browser users can see saved entries; clear the workspace when finished. Storage denial falls back to session-only; download the checklist before leaving.
- Source registry: official reference portals manually reviewed **30 December 2026** (not verified current eligibility, amounts, dates or application availability). The catalog, comparison, planner and detail use the conservative reference scopes, not older benefit figures or document requirements. PMAY Urban 2.0 is not rural housing, MUDRA is credit not a grant, NSP hosts separate scholarships, Rajasthan Jan Awas 2021 is historical/unconfirmed. Sources are listed on detail and workspace cards. For wider current scheme coverage and eligibility discovery use [official myScheme](https://www.myscheme.gov.in/faqs); Yojana complements it as a local preparation aid. It is not a government service or official application mechanism.
- Offline scam-pattern review: credentials/payment/urgency/link patterns, without a numerical probability score, domain verification or a safe/unsafe guarantee.
- A fictional household dashboard and form simulation. Do not enter, upload or paste real Aadhaar, PAN, bank details, OTPs, passwords, citizen documents, health information or other personal data. Demo forms are not submitted to government services. Planner conversation is session-memory only and can be cleared (including its draft) at any screen width. Planner responses can be downloaded as Unicode text; raw input is excluded from the downloaded responses. Preferences/sample badges may be saved locally.
- Public demo API: `GET /api/health`, `POST /api/ai/planner` with a general `prompt` (1–2000 characters, optional `lang`, `state`), and `POST /api/ai/scam-scan` with a redacted `message` (1–5000 characters). API routes never connect to a database or provider, and never trust caller-provided account IDs. For privacy, use the browser's local workflows rather than submitting sensitive inputs to an API.

## Security and scope

Actual registration/login/recovery/OTP/identity verification, remote memory, paid AI and audio inference, and public provider diagnostic endpoints are disabled/removed. Previous legacy implementations were prototypes that did not provide adequate access control or privacy. They are not part of this release. No existing database or deployed account was accessed during preparation of this offline revision.

**Owner action:** any previously exposed credentials must be treated as compromised; revoke/rotate them in the originating Alchemyst and Mem0 accounts, check access/usage and billing and remove stale deployment environment values. Removing the tracked environment file in this revision does not erase its contents from previous Git commits or existing copies. Do not reuse exposed keys or put new secrets in Git or `VITE_*` environment variables. No history rewrite has been performed.

Before building a real-service version, implement a verified authentication/session flow, server-side authorization and isolated per-user data handling, explicit consent, least-privilege access, privacy-preserving logging, abuse/rate limits, secure credential storage, and verified provider/contracts and official catalog data. Keep fictional demo data separate. Public deployments must stay demo-only until those steps have been independently tested. Verify the deployed version independently; the hosted URL alone does not establish that a particular revision has deployed. Do not test previously exposed provider credentials against live services.

## Validate

```sh
npm test
npm run build
node scripts/check-repo-safety.mjs
```

Tests verify real HTTP demo entry points, multilingual catalog matching, explicit state filtering, source-aware text exports and route IDs, limited inputs, fail-closed identity/speech and diagnostic endpoints, and cautious scam indicators without invoking real providers or using personal information. CI performs a clean lockfile install, tests, build with synthetic credential sentinels and tracked environment checks. This is not a full security audit.

## First-visit accessibility checks

The navigation has keyboard-operable language/state selectors, skip-to-main link, visible keyboard focus, focus on route changes, labeled form controls and focus-managed mobile navigation/filter/compare dialogs. The planner has visible clear and download controls at every width, full-text responses (rather than character-by-character live announcements), and no fake attachment or voice buttons. Decorative hero video can be paused and respects the reduced-motion preference.

Manual validation: start the production server as above; use keyboard Tab/Shift+Tab/Enter/Escape to navigate Home → Planner and Home → Catalog → Workspace; exercise clear, download and focus return. At 1440, 390, and 320px, enter only generic topics (housing, pension) after blocking network, verify a catalog lead / no-match result, download responses, clear the conversation and draft. Do not enter personal identifiers or upload documents. These smoke checks are not a full WCAG conformance audit, screen-reader evaluation, or a usability study with independent users.
