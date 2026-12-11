# MIZAN — Database Schema

IndexedDB database **`mizan`**, version **1**. Code: `js/database/schema.js` (stores + indexes), `migrations.js` (upgrades), `db.js` (access).
Every record has `id` (string, key), `createdAt`, `updatedAt` (ISO timestamps, set automatically by `put`).
Dates are `YYYY-MM-DD` local strings. Money is **integer paise**.

## Stores
### settings (single record, id `"app"`)
`setupComplete`, `appVersion`, `financialYearStartMonth` (4), `safeToSpendPeriod` ('month-end' | 'next-30-days'), `cardMode` ('simple'), `gstEnabled` (false), `backupReminderDays` (7), `lastBackupAt`, `invoicePrefix` ('INV'),
`pin` (null | `{hash, salt}`; Phase 7), `recoveryCode` (null | `{hash, salt}`; Phase 7),
`business` {name, address, phone, email, gstin, logoDataUrl, bankDetails, upiId, paymentTerms}.
**`pin` and `recoveryCode` are never exported in backups.**

### accounts. Indexes: type, active
`name`, `type` ('cash' | 'bank'), `openingBalance` (paise), `openingDate`, `active` (bool), `sortOrder`.

### categories. Indexes: kind
`name`, `kind` ('income' | 'receipt' | 'expense' | 'repayment'), `isDefault`, `active`. 19 defaults seeded with fixed ids (`cat_*`).

### transactions. Indexes: date, type, accountId, toAccountId, categoryId, invoiceId, commitmentDueId
`type` (cash_in, cash_out, bank_in, bank_out, cash_to_bank, bank_to_cash, bank_to_bank), `amount` (paise, > 0), `date`, `time`,
`accountId` (source/the account), `toAccountId` (transfers only), `categoryId` (null for transfers), `paymentMethod`,
`description`, `partyName`, `reference`, `notes`, `invoiceId` (nullable), `commitmentDueId` (nullable), `attachmentIds` [].

### attachments. Indexes: transactionId
`transactionId`, `mimeType`, `dataUrl` (compressed image), `sizeBytes`.

### clients. Indexes: name
`name`, `address`, `phone`, `email`, `gstin`.

### invoices. Indexes: clientId, date, status, fyNumber (unique)
`status` ('draft' | 'issued' | 'cancelled'; payment status is computed), `number`, `fy`, `fyNumber` ("2026-27|INV-0001", absent on drafts),
`date`, `dueDate`, `clientId`, `clientSnapshot`, `businessSnapshot`, `type` ('non-gst' | 'gst'),
`items` [{description, hsnSac, qty, rate, amount, gstRate}], `discount`, `subtotal`, `taxTotal`, `total`, `paymentTerms`, `notes`.

### budgets. Indexes: monthCategory (unique), month
`month` ('YYYY-MM'), `categoryId`, `monthCategory` ('YYYY-MM|cat_x'), `limit` (paise). Monthly plan totals use categoryId `_plan_income`, `_plan_expense`, `_plan_savings`.

### expectedIncome. Indexes: date
`date`, `amount`, `categoryId`, `description`, `receivedTransactionId` (nullable).

### commitments. Indexes: active
`name`, `type` (home_loan, personal_loan, vehicle_loan, credit_card, rent, insurance, subscription, other), `amount`, `startDate`, `frequency` ('monthly' | 'quarterly' | 'half-yearly' | 'yearly' | 'weekly' | 'once'), `dayOfMonth`, `accountId`, `reminderDaysBefore`, `description`, `active`.

### commitmentDues. Indexes: commitmentId, dueDate, commitmentDate (unique)
`commitmentId`, `dueDate`, `commitmentDate` ('commitId|YYYY-MM-DD'), `amount`, `status` ('unpaid' | 'paid' | 'skipped'), `transactionId` (nullable, at most one).

### cashClosings. Indexes: date (unique)
`date`, `countedAmount` (paise), `calculatedAmount` (snapshot at save time, for reference only), `note`.

## Migrations
| Version | Change |
|---|---|
| 1 | Initial schema: all 12 stores and indexes |

Rule: never edit a shipped migration; add a new one and bump `DB_VERSION` in `js/config.js`.

## Backup format (Phase 7, planned)
JSON: `{ format: "mizan-backup", formatVersion: 1, appVersion, dbVersion, createdAt, counts: {store: n}, data: {store: [records]} }`. Attachments included as data URLs. Settings exported **without** `pin` and `recoveryCode`.
