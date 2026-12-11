# MIZAN — Project Status

- **Current version:** 0.2.0
- **Current phase:** Phase 2 (Accounts and transactions): **COMPLETE**
- **Next phase:** Phase 3 (Dashboard and daily cash closing)
- **Last updated:** 2026-12-11

## Last completed milestone
Phase 2: account setup, all 7 entry types, UPI linked to banks, transfers, categories, entries list with search/filters, edit/delete, receipt photos, real balances on Home. 60 automated tests pass.

## Completed and working (tested in Chromium)
- Installable PWA shell: manifest, icons (192/512/maskable/Apple), service worker (cache-first, versioned)
- App opens offline after the first visit; offline banner
- Bottom navigation (Home, Entries, Add, Invoices, Reports) + Settings
- Home quick buttons: Money in / Money out / Transfer (open the Add form pre-set)
- IndexedDB: 12 stores, indexes, unique constraints, migration runner, `atomic()` multi-record writes
- First-run seeding of settings + 19 categories (idempotent)
- Persistent-storage request; Settings shows install/offline/storage status
- Money utilities (paise, Indian format), date utilities (FY, month end), duplicate-submit guard

## Phase 2 features (tested in Chromium)
- First-run setup (Cash + banks with opening balances; bank name quick-picks)
- Accounts: list with balances, add bank, edit, deactivate (only at ₹0), delete (only if unused)
- Add/Edit entry: Money in / Money out / Transfer; type derived automatically; UPI/Card/Cheque only on banks; optional UPI app; receipt photo (compressed)
- Duplicate protection: button guard + pre-assigned id (double tap = one entry)
- Entries: search, quick ranges, date/account/category/method/type filters, details, delete with confirmation
- Categories: add custom, rename, hide/show, delete unused
- Home: total, cash/bank split, per-account balances, received/paid today, recent entries

## Partially completed
- Invoices / Reports: placeholder screens

## Pending
Phases 3–8 (see DEVELOPMENT_ROADMAP.md).

## Known bugs
None known.

## Current limitations
See KNOWN_ISSUES.md (jsPDF not yet bundled, real-phone tests pending).

## Exact next task
1. **Owner:** upload to GitHub Pages and test on real phones (README.md → "Put it online", TESTING.md → phone checklist).
2. **Phase 3, step 1:** `js/modules/cash-closing.js`: Daily Cash Closing screen (pick a date → opening cash, cash receipts, cash payments, calculated closing; optional counted cash stored in `cashClosings`, show difference). Then the Financial Position screen (balances on any chosen date). Use `accountBalance(acc, txns, date)` from balance-service.js.
