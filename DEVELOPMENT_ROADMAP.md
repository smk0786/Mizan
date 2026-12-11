# MIZAN — Development Roadmap

| Phase | Scope | Status | Version |
|---|---|---|---|
| 1 | Architecture, docs, PWA shell, IndexedDB | ✅ Complete | 0.1.0 |
| 2 | Account setup, opening balances, all 7 transaction types, payment methods (UPI → bank), categories, history + filters, edit/delete, balance service | ✅ Complete | 0.2.0 |
| 3 | Dashboard figures, daily cash closing (calculated vs counted), financial position by date | ⏳ Next | 0.3.0 |
| 4 | Invoice settings, clients, non-GST invoices, numbering, PDF (jsPDF) + share, statuses, partial payments, linked payments | Pending | 0.4.0 |
| 5 | Monthly plan, category budgets + warnings, expected income, commitments + dues, in-app reminders + .ics, Safe-to-Spend | Pending | 0.5.0 |
| 6 | 12 reports, filters, PDF + CSV export | Pending | 0.6.0 |
| 7 | Backup (with attachments), validated restore (replace + safety backup), backup reminder, PIN lock, **secret recovery code**, erase-and-restore | Pending | 0.7.0 |
| 8 | Real-phone testing (owner), offline, persistence, PDF, backup; polish; release docs; GitHub Pages guide | Pending | 1.0.0 |

Rule: do not start a phase while critical problems remain in an earlier one.

## Phase 3 task order
1. Daily cash closing screen + `cashClosings` save (counted vs calculated)
2. Financial position by date (all balances on a chosen date)
3. Home polish: budget/commitment/invoice slots stay hidden until those phases
4. Tests, docs, v0.3.0, handover ZIP
