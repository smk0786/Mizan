# MIZAN — Requirements and Approved Decisions

The full original brief is the owner's master prompt (Parts 1–23). It is kept in this project at
`docs/MASTER_PROMPT.md` and remains the source of truth for features. This file records
**decisions approved on top of that brief**, as well as clarifications.

## Product
- Name **MIZAN**, credit **by AWF & Co.**, tagline **Your Money. Your Balance. Your Control.**
- One user, one device, Android + iPhone, offline-first PWA, hosted on GitHub Pages, shared by WhatsApp link.
- Tech: HTML5, CSS3, vanilla JavaScript (ES modules), IndexedDB, Service Worker, Web App Manifest. No framework, no build step.

## Approved decisions (owner answers, 2026-12-10)
| # | Topic | Decision |
|---|---|---|
| D1 | GST | **Non-GST invoices only in v1.** GST invoice support is kept in the design (`gstEnabled` setting, GST fields reserved) but not built now. |
| D2 | Safe-to-Spend period | **Default: until month end.** User can change it in Settings (options: month end, next 30 days). |
| D3 | Credit cards | **Simple mode.** "Card" is a payment method on a bank account; the bank is reduced on the transaction date. No card liability accounts. |
| D4 | Forgotten PIN | Offer **"Erase data and restore from backup"**. |
| D6 | Quick record buttons (owner request) | Home shows **Money in**, **Money out** and **Transfer** buttons directly under the balance. They open the Add screen pre-set: `#/add/in`, `#/add/out`, `#/add/transfer`. Phase 2 must honour these routes. |
| D7 | GitHub upload timing | Upload to GitHub Pages **after Phase 2**, when the app can record real entries and is worth testing on phones. Claude tells the owner when it's time. |
| D5 | Recovery code (owner request) | When a PIN is set, MIZAN shows a one-time **secret recovery code** to write down. Entering it resets the PIN **without losing data**. Stored only as a hash. Never in backups. Built in Phase 7. |

## Decisions from the architecture review (accepted with approval)
| # | Topic | Decision |
|---|---|---|
| A1 | Money storage | All amounts are integer **paise**. |
| A2 | Balances | Never stored. Always computed: opening + in − out (± transfers). |
| A3 | Transfers | One record with `accountId` (from) and `toAccountId` (to). Excluded from income/expense. |
| A4 | Non-income receipts | "Loan received" and "Personal contribution" use category kind `receipt`: they raise balance but are **not income**. |
| A5 | Categories | One shared list for expenses and budgets. "Food" added. "Loan repayment" merged into **"EMI / Loan repayment"** (expense kind). |
| A6 | EMI in budgets | EMIs are tracked as **commitments**, not as a budget line. This prevents counting them twice in Safe-to-Spend. |
| A7 | Invoice numbering | Number assigned when issued (drafts have none). Unique per financial year (April–March). Max 16 characters. Issued invoices can be **cancelled, never deleted**. |
| A8 | Restore | **Replace only** in v1. An automatic safety backup is taken before replacing. |
| A9 | Reminders | In-app reminders + **"Add to Calendar" (.ics)** per commitment. No server push. |
| A10 | Encryption | Not in v1. A PIN is a lock screen, not encryption (explained in the app). |
| A11 | PDF ₹ symbol | Embed a font containing ₹ for PDFs. |

## Storage limits (must be shown to the user)
- Data lives only on this phone, in the browser's storage.
- Clearing browser/site data, deleting the home-screen app, or losing the phone **deletes records**.
- MIZAN asks for persistent storage, but this is **not a guarantee**.
- Regular backups (reminder every 7 days by default) are the only real protection.

## Not in v1 (Part 15)
Cloud sync, multi-user, bank integration, inventory, full accounting, GST filing, payroll, AI adviser, online payments, subscriptions, CRM, ERP.
