# MIZAN — Business Rules and Calculations

Status column: **Defined** (rule decided), **Coded** (in code), **Tested** (automated test passed).

## Money
| Rule | Status |
|---|---|
| Amounts stored as integer paise. Input accepts digits, commas, `₹`, ≤ 2 decimals. Negative input rejected. | Coded, Tested |
| Display uses Indian grouping: ₹12,34,567.89 | Coded, Tested |

## Mandatory financial rules (brief Part 5)
| # | Rule | How MIZAN enforces it | Status |
|---|---|---|---|
| 1–3 | Transfers (cash↔bank, bank↔bank) are not income/expense | Transfer types have `kind: transfer`; reports filter them out | Coded, Tested |
| 4 | UPI is a method, not an account | `paymentMethod: 'upi'` requires a **bank** `accountId`; no UPI account type exists | Coded, Tested |
| 5 | Invoice creation doesn't change balances | Invoices live in `invoices` store; balances read only `transactions` | Coded, Tested |
| 6 | Only real receipts/payments affect balances | Balance = opening + transactions only | Coded, Tested |
| 7–8 | Partial payments reduce outstanding; each payment linked | Payment = transaction with `invoiceId`; paid = Σ linked transactions | Coded, Tested |
| 9 | Edit/delete of linked payment updates invoice | Paid/status are **computed**, never stored, so they update automatically | Coded, Tested |
| 10 | Opening balance ≠ income | Opening balance is a field on the account, not a transaction | Defined |
| 11–13 | Expected income, budgets, unpaid EMIs are not actual | Separate stores (`expectedIncome`, `budgets`, `commitmentDues`); never read by the balance service | Defined |
| 14 | No duplicate scheduled payments | `commitmentDues` unique on commitment+date; a due links to max one transaction | Defined (index Tested) |
| 15 | No duplicate submissions | Every save button uses `guardSubmit()`; multi-record saves use `atomic()` | Coded; atomic rollback Tested |

## Balance formula (Phase 2)
```
balance(account, upToDate) =
    account.openingBalance                       (if openingDate ≤ upToDate)
  + Σ amount  where type in (cash_in, bank_in) and accountId = account
  − Σ amount  where type in (cash_out, bank_out) and accountId = account
  − Σ amount  where kind = transfer and accountId = account      (money leaves)
  + Σ amount  where kind = transfer and toAccountId = account    (money arrives)
  (only transactions with date ≤ upToDate)
```
A transaction dated before an account's opening date is rejected (prevents double counting with the opening balance).

## Category kinds
| Kind | Counts as | Examples |
|---|---|---|
| income | Income reports | Salary, Business income, Customer payment, Commission, Interest, Other income |
| receipt | Money in, **not income** | Loan received, Personal contribution |
| expense | Expense reports + budgets | Household, Food, Purchases, Rent, Salary paid, Travel, Personal, Medical, Education, EMI / Loan repayment, Other |

## Invoices (Phase 4)
- outstanding = total − Σ linked payments. Status: Draft (not issued) / Cancelled / Paid (outstanding = 0) / Partially Paid / Unpaid; shown as **Overdue** when unpaid/partial and due date < today.
- A payment larger than the outstanding amount is blocked. An advance before an invoice is recorded as a normal receipt and can be **linked** later. No second receipt is created.
- Number format: `PREFIX-NNNN` per financial year, unique on `fyNumber`.

## Budgets (Phase 5)
- Actual = Σ expense-kind transactions in the category for the month.
- Warnings: ≥75% Approaching, ≥90% Caution, ≥100% Exceeded.

## Safe-to-Spend (Phase 5)
```
safeToSpend = total available (cash + all active banks, today)
            − Σ unpaid commitment dues with dueDate from today to period end
period end = month end (default) or today + 30 days (setting)
```
Paid dues are excluded, so nothing is subtracted twice. Budgets are **not** subtracted. Shown as an estimate with its full breakdown.

## Daily cash closing (Phase 3)
Opening cash = cash balance at end of previous day. Closing = opening + cash receipts − cash payments (transfers included as cash movement). A counted amount is stored separately; difference = counted − calculated.

## Phase 2 rules (Coded, Tested)
- One Cash account; any number of banks. Entry type is derived from mode + account(s).
- Cash accounts accept methods Cash/Other; banks accept UPI, Bank transfer, Card, Cheque, Other.
- Transfers: no category, method optional; cash→cash impossible.
- Entries dated before an account's opening date are rejected.
- Deactivate only at ₹0 balance; delete only if never used; Cash can't be deactivated/deleted.
- Opening date can't be moved after the account's first entry. Account type can't change.
- Built-in categories: hide only. Custom: rename/hide; delete only if unused.
