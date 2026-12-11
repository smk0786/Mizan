# MIZAN — Changelog

## 0.2.0 — 2026-12-11 — Phase 2: Accounts and transactions
### Added
- `services/balance-service.js` (pure, tested), `services/transaction-service.js` (DB saves)
- Modules: accounts.js (setup + manage), transactions.js (add/edit form), entries.js (list + details), categories.js
- Components: form.js, modal.js (confirm dialog); utils/image.js (receipt compression); `navigate()` helper
- Home shows real balances, today's totals, recent entries; account rows open filtered entries
- Tests: 32 calculation + 28 browser (full UI flows)
### Fixed
- After first-time setup, the screen didn't redraw when returning to the same address
- Add (+) icon invisible when Add tab active
### Structure
- Entries list lives in `modules/entries.js` (brief listed only transactions.js); DB writes in `services/transaction-service.js`

## 0.1.1 — 2026-12-10
### Added
- Home: **Money in / Money out / Transfer** quick buttons under the balance (owner request D6). They link to `#/add/in|out|transfer`; the Add form itself arrives in Phase 2.
- Browser test for the quick buttons.

## 0.1.0 — 2026-12-10 — Phase 1: Foundation
### Added
- PWA shell (`index.html`, `manifest.json`, `service-worker.js`), app icons, bottom navigation, Settings status screen.
- IndexedDB layer: `schema.js` (12 stores), `migrations.js` (v1), `db.js` (get/put/add/remove/atomic, settings, seeding, persistent storage).
- Utilities: money (paise), dates (FY, month end), ids, DOM helpers (escapeHtml, toast, guardSubmit).
- Design system: light grey ground, charcoal ink, emerald/red/gold accents, balance-scale mark.
- Tests: `tests/run-tests.js` (14), `tests/browser-tests.cjs` (11).
- Documentation set and `scripts/create-handover.py`.
### Decisions
- Owner answers D1–D5 and architecture decisions A1–A11 recorded in REQUIREMENTS.md.
### Structure changes from the brief
- Added `vendor/` (offline libraries), `package.json` (test scripts only, no build), `docs/MASTER_PROMPT.md`.
- `tests/test-plan.md` replaced by `TESTING.md`; `tests/test-data.js` will be added in Phase 2.
- Module files are created in the phase that builds them, not as empty placeholders.
