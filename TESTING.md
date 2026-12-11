# MIZAN — Testing

## How to run
From the `MIZAN` folder:
- **Calculation tests** (Node 18+, no installs): `node tests/run-tests.js`
- **Browser tests** (needs Python 3 and Playwright with Chromium): `node tests/browser-tests.cjs`

## Latest results: 2026-12-11, v0.2.0 (Phase 2)
Executed here: Linux, Node 22, Chromium via Playwright, 390×844 phone viewport.
- Calculation tests: **32 passed, 0 failed** (balances, transfers, UPI rule, edit/delete effects, validation, search/filters)
- Browser tests: **28 passed, 0 failed**. These drive the real screens: setup, money in/out, all 3 transfers, UPI rules, double-tap = one entry, validation messages, edit, delete with cancel/confirm, search + filters, receipt photo save/cleanup, deactivate blocked when money remains, add bank, custom category, reload persistence, offline launch, no console errors.

## Brief Part 18 checklist
| # | Test | Status |
|---|---|---|
| 1–8 | Opening balance, multi-bank, 3 transfers, UPI, edit, delete | **Passed** (unit + real UI in Chromium) |
| 9–14 | Invoices and linked payments | Pending (Phase 4) |
| 15–18 | Budgets, EMI, Safe-to-Spend | Pending (Phase 5) |
| 19 | PDF generation | Pending (Phase 4) |
| 20–21 | Backup / restore | Pending (Phase 7) |
| 22 | Offline launch | **Passed in Chromium** (desktop engine). Real phones pending. |
| 23 | Persistence after reopen | **Passed in Chromium** (reload). Real phones pending. |
| 24 | Android install | **Cannot be tested here.** Owner to test (see checklist below). |
| 25 | iPhone install | **Cannot be tested here.** Owner to test. |

## Cannot be tested in this environment
Real Android/iPhone install, iOS Safari storage behaviour, the native share sheet / WhatsApp, and real phone offline behaviour.

## Manual phone checklist (owner)
1. Open the GitHub Pages link. **Android: Chrome. iPhone: Safari.**
2. Install: Android, ⋮ menu → *Add to Home screen / Install app*. iPhone, Share → *Add to Home Screen*.
3. Open MIZAN from the home-screen icon. Go to Settings: "Installed on home screen" should say **Yes**.
4. Close the app fully, turn on **Airplane mode**, and reopen. The app should open with the "Offline" note.
5. Settings → "Works offline" should say **Yes**.
6. Report results (phone model + OS version) so they can be recorded here.
