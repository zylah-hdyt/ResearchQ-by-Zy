# Product Requirements Document — MyFi (My Financial)

> **Visual identity:** black and emerald (`#000000`, `#191919`, `#232323`, `#20C975`, `#20C9B4`), see `REDESIGN.md`.
>
> **Branding status:** name **MyFi** (*My Financial*) and the **"Flow M" logo** are chosen (see `BRAND.md`). Author credit "Developed by Zy" is shown
> on the sign-in page, the sidebar and Account settings → About. Still pending: trademark/domain/store availability checks and marketing material.

## 1. Purpose
A bilingual (Bahasa Indonesia / English) web app that helps individuals track income, expenses,
transfers, budgets and multiple wallets/accounts, understand their cashflow, and export their
financial data to professionally formatted Microsoft Excel workbooks.

## 2. Target users
- Individuals in Indonesia and abroad managing personal money across bank accounts, cash and e-wallets.
- Users holding more than one currency (e.g. IDR + USD savings).
- Users who need their records in Excel for tax, reimbursement, or personal analysis.

## 3. Languages
| Requirement | Detail |
|---|---|
| Supported languages | Bahasa Indonesia (`id`), English (`en`) |
| Default | **Indonesian for everyone** (also on the sign-in page); switch to English any time — before sign-in, in the account menu, or in Settings |
| Per user | Stored in the profile (`language`), applied instantly across UI, number/date formats, and Excel exports |
| Coverage | Every UI string, category names, greetings, notifications, export dialog and **Excel sheet names, headers and notes** |

## 4. Functional requirements

### 4.1 Authentication & profile (NEW)
- Sign up (full name, email, password ≥ 8 chars), sign in, sign out, **reset password** (email link → set a new password; the answer never reveals whether an email is registered).
- Profile fields: full name, preferred display name, profile photo, email (read-only), phone, country, date of birth.
- Preferences: preferred currency (**Rupiah by default**), language (Indonesian by default), appearance (**dark by default** — the black-and-emerald identity — light, or follow system), week start, budget alerts, exchange rates, change password.
- **Rupiah first:** Rupiah is always written "Rp 1.250.000" in both languages; amount fields group digits live ("1.250.000") and accept either separator style.
- **Charts:** colour-blind-safe (income blue, expense orange), tooltips on hover and keyboard focus, table view for every chart, ranked bars for category breakdowns, month-to-date change versus the same period last month.
- **Welcome story:** on the first visit, three full-screen slides (all your finances in one place, budgets you can keep, reports ready for Excel) with skip and an ID/EN switch, ending in Get started / Sign in; shown once per browser.
- **Themes:** two themes, dark (default) and light, switchable in one tap (sign-in page, dashboard header, top bar, account menu).
- **Legal & consent:** public Terms of Service and Privacy Policy pages (Indonesian/English); sign-up requires accepting them (version and time stored on the profile); existing users are asked to accept again when the version changes.
- **Delete account:** Settings → Delete account (type the confirmation word); permanently removes the account and all data.
- **Account menu** (⋮ or avatar) on every page: Profile, Settings, language, theme, **Sign out** — reachable on phones.
- Profile photo upload: images ≤ 8 MB, centre-cropped and resized to 256×256 JPEG.
- **Initials avatar** when no photo: up to two initials from the full name, deterministic calm background colour.

### 4.2 Personalized dashboard (NEW)
Hierarchy (top → bottom), each section in this exact order:
1. **Greeting & identity** — greeting from local time, display name, avatar/initials (links to profile), notification bell.
2. **Total balance** — all active wallets converted to the preferred currency.
3. **Income & expense summary** — income, expenses and net cashflow for a selectable range (7D, 1M, 3M, 6M, 1Y) with the change versus the previous equal period; balance can be hidden with one tap.
4. **Cashflow visualization** — income vs expense bars for the selected range, with a table view.
5. **Budget overview** — top budgets by utilisation with progress bars.
6. **Recent transactions** — latest 6.
7. **Financial insights** — top category, month-over-month change, savings rate, exceeded budgets.

Greeting rules:
| Local time | English | Indonesian |
|---|---|---|
| 05:00–11:59 | Good morning, {name} | Selamat pagi, {name} |
| 12:00–16:59 | Good afternoon, {name} | Selamat siang, {name} |
| 17:00–20:59 | Good evening, {name} | Selamat sore, {name} |
| 21:00–04:59 | Good night, {name} | Selamat malam, {name} |

- `{name}` = preferred display name → first word of full name → email local part. **Never hardcoded.**
- Subtitle: "Here's your financial overview." / "Berikut ringkasan keuangan Anda."
- Typography: 1.3rem desktop / 1.12rem mobile, weight 600 — natural and unobtrusive; the balance figure remains the visual focus.
- Updates every minute (crossing 12:00 changes the greeting without reload).

### 4.3 Identity consistency
The same `Avatar` component and name rules are used on: dashboard greeting, top bar profile chip,
Profile page identity card, Account Settings identity card.

### 4.4 Wallets & accounts
Types: cash, bank, e-wallet, credit card, savings, investment, other (custom). Each wallet has one currency, a starting
balance, colour and archive flag. Wallets with transactions cannot be deleted (archive instead). The wallets page groups by
type with a net-worth total and composition bar; each wallet has a detail page (balance trend, per-wallet history with
running balance, transfer and export shortcuts).

### 4.5 Transactions
Types: income, expense, transfer. Transfers have source and destination wallets; cross-currency
transfers record both the sent and received amounts. Search and filter by period, type, wallet, category.

### 4.6 Budgets
Monthly or weekly limit per expense category, in any currency (week start follows the profile setting). Status: on track
(< 80%), near limit (80–100%), exceeded (> 100%). Shows pace for the running period, projected end-of-period spend, a daily
allowance, a 6-period history and budget vs actual; a budget links to its filtered transactions.

### 4.7 Analytics & reports
Period picker; KPI strip (income, expense, net, saving rate) with change versus the previous comparable period (calendar-aligned
for whole months); written summary; net-worth trend; cashflow chart; spending and income by category; category comparison
against the previous period; six-month comparison table; wallet movement (opening, inflow, outflow, closing).

### 4.8 Notifications
In-app, derived from data: budget ≥ 80% and budget exceeded (current month, if enabled), welcome prompt
when no wallets exist. Unread badge, mark-as-read, mark-all-as-read.

### 4.9 Excel export (NEW — mandatory core feature)
**Entry points:** Transactions, Analytics & Reports, Wallets & Accounts, Budgets — a single
"Export" button with a download icon in each page header (no extra clutter). Each entry point
pre-fills sensible defaults (e.g. Transactions passes its current filters; Budgets passes the month).

**Options:** date range (presets + custom), transaction type (All/Income/Expense/Transfer), category,
wallet/account, currency (original currencies, or convert to a chosen currency), format (XLSX; CSV for
transactions only).

**Flow:** Export → choose data → preview summary (period, count, totals per currency, sheets, warnings)
→ generate (loading state) → download `.xlsx` (success state; error state with retry).
On mobile, the success screen offers **Share / save** through the native share sheet (Web Share API Level 2:
Files, Drive, WhatsApp, email…) with a download fallback.

**Workbook structure** (sheet names localised):
| # | Sheet (EN / ID) | Contents |
|---|---|---|
| 1 | Financial Summary / Ringkasan Keuangan | Owner, period, generation time, currency mode, filters; per-currency total income, total expenses, net cashflow, opening and closing balance; category summary (amount, count, share with data bars); account balances (opening, inflow, outflow, closing); explanatory notes |
| 2 | All Transactions / Semua Transaksi | Transaction ID, Date, Time, Description, Transaction Type, Category, Account, Amount, Currency, Notes; per-currency net cashflow formulas |
| 3 | Income / Pemasukan | Date, Description, Income Category, Account, Amount, Currency, Notes; per-currency totals |
| 4 | Expenses / Pengeluaran | Date, Description, Expense Category, Account, Amount, Currency, Notes; per-currency totals |
| 5 | Transfers / Transfer | Date, Source Account, Destination Account, Amount, Currency, Amount Received, Received Currency, Notes |
| 6 | Budget Report / Laporan Anggaran | Category, Budget Amount, Actual Spending, Remaining Budget (formula), Utilization (formula), Budget Status, Currency; totals |

> A Currency column is added to Income/Expenses and a received-amount column to Transfers because
> rule 6 (no mixing currencies) cannot be honoured without them.

**Formatting:** column widths per column, bold white-on-dark headers, Calibri 10/11 throughout,
currency formats with symbol per row's currency (`"Rp "#,##0;[Red]-"Rp "#,##0`), dates as real Excel dates
(`dd/mm/yyyy` ID, `yyyy-mm-dd` EN), time as Excel time, negatives in red, frozen header rows, auto filters,
zebra banding, conditional formatting (budget rows red/amber by status, utilisation and category-share
data bars), summary totals (`SUMIFS` per currency with cached results), landscape fit-to-width print setup.

**Financial rules (enforced in `app/src/export/dataset.ts`, covered by tests):**
1. Transfers are excluded from income and expense totals.
2. Duplicate transactions (same ID) are removed.
3. Only transactions with date within the inclusive range are included.
4. Amounts are stored as integer minor units — no floating point drift.
5. Each amount carries its currency; totals are per currency.
6. Different currencies are never summed without conversion; missing rates are reported, not guessed.
7. Opening balance = starting balance + all movements before the range; closing = opening + inflow − outflow
   (transfers included per wallet). Balances are shown only when the type and category filters are "All".
8. Files are generated with **ExcelJS 4.4** (styles, freeze panes, filters, conditional formatting), loaded lazily.

**Authorization:** the dataset builder filters every record by the authenticated `userId`; the server
version enforces the same with row-level security (see `DATABASE_SCHEMA.md`). Raw database structures
are never exported — only labelled, user-facing columns.

### 4.10 Record by chat (WhatsApp)
Users link one WhatsApp number in Settings (one-time 6-digit code, 10 minutes) and then record by message: expense / income
("makan siang 25rb", "gaji 5jt"), transfers between wallets of the same currency, and the commands `saldo`, `hari ini`,
`bulan ini`, `anggaran`, `batal` (undo the last chat entry), `bantuan`. Replies follow the account language. Unclear messages
(no amount, two different amounts, wrong wallet names) are never recorded; the user is asked. The card appears in Settings only
when a chat number is configured. Raw messages are stored first and processed inside the database; recorded data appears in the web app
live, and Settings shows the latest messages and whether each was understood. Details, risks and setup: [CHAT_WHATSAPP.md](CHAT_WHATSAPP.md).

### 4.11 Business & Loans (NEW)
A page (`/business`) for small-business trading and for debts and receivables. Everything is stored as ordinary transactions, so wallet balances, reports, the Excel export and the cloud database need no extra tables.
- **Debts and receivables:** "I borrowed" / "I lent" with the person, amount, wallet, date, optional due date and note; one card per person with remaining, progress, due or overdue date, a repayment button (defaults to the remaining amount), history, and a Settled section. Categories: Loan received, Debt repayment, Loan given, Receivable collected. The person is the transaction description; the due date is a `Jatuh tempo: YYYY-MM-DD` / `Due:` line in the notes.
- **Buy & sell:** quick actions for a sale, a stock purchase and a business cost (the transaction form opens with the category set); sales, costs, profit and margin per month with a month navigator and a six-month table.
- **Reminders:** the notification bell lists open balances due within 3 days or overdue and opens the page.
- **Excel:** "Debts & Receivables" and "Business" sheets (live formulas), added only when there is such data.

### 4.12 Own categories (NEW)
`/categories` (account menu and sidebar). Built-in categories are listed and read-only. Users add categories of their own (name up to 40 characters, income or expense, colour), rename and recolour them, and delete them: a category in use asks where to move its transactions, and its budgets are removed with it. A "New" tile in the transaction form creates one inline and selects it. Names must be unique per type, also against the built-in labels.

### 4.13 Saving and sync (NEW)
- Changes are applied at once and saved as "last state on the server → what is on screen", so a change that could not be saved is never forgotten.
- A lost connection or a busy server keeps the data on screen, shows an "unsaved" bar, retries with backoff (2 s doubling, up to 30 s) and on demand (Try again, back online, tab back in front), and keeps the difference on the device so a reload or closed tab does not lose it. Only a refusal from the server rolls the screen back, with a message.
- Changes made on another device appear when the tab returns to the front (at most every 15 s); a refresh never replaces unsaved changes.

### 4.14 Offline use (NEW)
- A service worker keeps the app's own files (not the spreadsheet library until first used), so the installed app opens with no connection. `sw.js` is never cached by the browser; every deploy stamps a new build id so the offline copy is replaced.
- The last loaded data and profile are kept in IndexedDB on the device (unencrypted; disclosed in the privacy policy). When the server cannot be reached, the app opens with that copy, shows "Offline. Showing the data from your last visit." and refreshes by itself when the connection returns. Changes made meanwhile follow 4.13.
- The copy is removed on sign-out and account deletion.

### 4.15 Import from CSV / Excel (NEW)
- Import page (from the export hub): pick a .csv/.txt/.xlsx (max 5 MB, 20,000 rows; Excel library loads only then), or download an example file.
- Column names are matched in Indonesian and English, including the app's own export headers. Date and amount are required; type, category, account, currency, notes and time are optional. Without a type column the sign of the amount decides; Debit/Credit columns are understood.
- Lenient reading: dates (2026-11-21, 21/11/2026, Excel serials), amounts (1.250.000, Rp 25.000,50, $1,234.56, (500)). Transfers use "A -> B" in the account column, same currency only.
- Preview before saving: rows ready / already in MyFi (skipped, matched one for one on date, type, account, amount, description) / unreadable with the reason and row number. Unknown categories can be created. One step adds everything and one Undo removes it all.

### 4.16 Repeating transactions (NEW)
- Page `#/recurring` (button on Transactions): income, expense or same-currency transfer that repeats weekly, monthly or yearly, with a first date, optional end date, pause and delete.
- A rule is turned into ordinary transactions (id `tx_r_<rule>_<date>`) when the app opens, returns to the front, or a rule changes. Missed dates are caught up (up to 120 per run). Fixed ids make two devices write the same records; a transaction you delete stays deleted because the rule has moved past that date.
- Monthly/yearly rules keep their day (a 31st clamps to short months and returns). A rule whose account or category is gone waits; a rule past its end date switches itself off. Rules sync like other data (table `recurring_rules`, RLS owner policy) and ride the offline queue.

## 5. Non-functional requirements
- Responsive from 320 px; floating bottom navigation on mobile with quick-add in the header (nothing floats over content); bottom-sheet dialogs.
- Dark (default) and light themes; text contrast ≥ 4.5:1 and control borders ≥ 3:1 in both.
- Accessibility: labelled controls, `role="dialog"`, Esc closes dialogs, live regions for export state.
- Performance: ExcelJS (~270 kB gzip) is code-split and only loaded when exporting.
- Privacy: passwords hashed (PBKDF2-SHA256, 150k iterations) in the local adapter; server adapter uses managed auth.

## 6. Out of scope (this iteration)
Bank sync, recurring transactions, shared/family accounts, live FX rates. Prepared but not built (see `FEATURE_ARCHITECTURE.md`): savings goals, subscription tracker, financial calendar, smart insights, receipt OCR.

## 7. Success metrics
- ≥ 90% of exports complete without error; export time < 3 s for 10k transactions.
- Dashboard first meaningful paint < 1.5 s on mid-range mobile.
- ≥ 60% of new users set a display name or photo in week 1.
