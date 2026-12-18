# Graph Report - ResearchQ-by-Zy  (2026-12-18)

## Corpus Check
- 197 files · ~123,995 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .webmanifest 1)

## Summary
- 1296 nodes · 4124 edges · 70 communities (55 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c88509d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Reports.tsx
- common.cjs
- finance.ts
- WalletDetail.tsx
- money.ts
- index.tsx
- dataset.ts
- Business.tsx
- sync.test.ts
- useData
- createSupabaseAuth
- types.ts
- Budgets.tsx
- KV
- with
- useI18n
- Modal
- workbook.ts
- 20261124000000_chat_channel.sql
- ExportDialog.tsx
- auth/supabaseBackend.ts
- Transactions
- pending.test.ts
- importer.ts
- recurring.test.ts
- periods.ts
- package.json
- UserData
- compilerOptions
- 4. Functional requirements
- ChatLinkCard.tsx
- data/supabaseBackend.ts
- 20261121000000_initial_finance_schema.sql
- debts.ts
- Dashboard.tsx
- chat_channel.sql
- provider.ts
- public.chat_process
- Cinematic redesign (black + emerald)
- public.profiles
- MyFi — My Financial
- vitest
- MyFi — Brand basics
- User Flows
- claude-mem-setup.sh
- scripts
- dependencies
- main.tsx
- CurrencyCode
- public.chat_find_wallets
- public.chat_parse
- vite.config.ts
- motion.ts
- MyFi — Product & UI/UX audit (v2)
- Database Schema
- idbKV
- README.md
- MyFi — Audit (22 Nov 2026)
- Information Architecture
- Development Roadmap
- vitest
- e2e/README.md
- vite-env.d.ts
- CLAUDE.md
- .claude/CLAUDE.md
- tests/README.md
- graphify-setup.sh

## God Nodes (most connected - your core abstractions)
1. `useI18n()` - 116 edges
2. `useAuth()` - 59 edges
3. `useData()` - 55 edges
4. `react` - 47 edges
5. `categoryLabel()` - 46 edges
6. `CurrencyCode` - 44 edges
7. `formatMoney()` - 44 edges
8. `Dashboard()` - 41 edges
9. `Transaction` - 39 edges
10. `Modal()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `Smart Insights` --references--> `buildInsights()`  [INFERRED]
  docs/FEATURE_ARCHITECTURE.md → app/src/pages/Dashboard.tsx
- `Fixed in this round` --references--> `parseNumber()`  [INFERRED]
  docs/AUDIT.md → app/src/lib/money.ts
- `Export pipeline` --references--> `buildWorkbook()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/workbook.ts
- `Export pipeline` --references--> `buildDataset()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/dataset.ts
- `Subscription Tracker` --references--> `Subscription`  [INFERRED]
  docs/FEATURE_ARCHITECTURE.md → app/src/data/future.ts

## Import Cycles
- None detected.

## Communities (70 total, 15 thin omitted)

### Community 0 - "Reports.tsx"
Cohesion: 0.10
Nodes (27): CashflowChart(), money(), DonutChart(), DonutSlice, FlowAreaChart(), money(), RankedBars(), RankItem (+19 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (42): BASE, { chromium, devices }, BASE, boot(), { chromium, devices }, digits(), done(), ok() (+34 more)

### Community 2 - "finance.ts"
Cohesion: 0.21
Nodes (21): budgetHistory(), BudgetRow, budgetRow(), budgetRows(), BudgetTotals, budgetTotals(), monthSpan(), Pace (+13 more)

### Community 3 - "WalletDetail.tsx"
Cohesion: 0.16
Nodes (22): WalletType, buildDataset(), out(), categoryBreakdown(), effectOn(), inRange(), monthRange(), walletBalance() (+14 more)

### Community 4 - "money.ts"
Cohesion: 0.26
Nodes (10): AmountInput(), FilterSheet(), apply(), TYPES, FREQ, Frequency, decimalsOf(), parseAmount() (+2 more)

### Community 5 - "index.tsx"
Cohesion: 0.21
Nodes (10): EmptyState(), RecurringForm(), submit(), en, MessageKey, id, Ctx, dictionaries (+2 more)

### Community 6 - "dataset.ts"
Cohesion: 0.23
Nodes (13): buildFile(), BuiltFile, toArrayBuffer(), CurrencyBlock, ExportDataset, exportFileName(), generateFile(), inWorker() (+5 more)

### Community 7 - "Business.tsx"
Cohesion: 0.26
Nodes (13): composeNotes(), DEBT_KEYS, toLocalDateTime(), Business(), DebtForm(), submit(), Debts(), PaymentForm() (+5 more)

### Community 8 - "sync.test.ts"
Cohesion: 0.21
Nodes (8): applyChange(), merge(), Journal, SyncState, ids(), setup(), state(), tx()

### Community 9 - "useData"
Cohesion: 0.12
Nodes (25): CATEGORY_COLORS, CATEGORY_NAME_MAX, CategoryForm(), TransactionForm(), fail(), submit(), WALLET_COLORS, WALLET_TYPES (+17 more)

### Community 10 - "createSupabaseAuth"
Cohesion: 0.23
Nodes (4): createSupabaseAuth(), loadProfile(), profileFrom(), clearOfflineData()

### Community 11 - "types.ts"
Cohesion: 0.16
Nodes (28): Budget, Category, CurrencyCode, ExchangeRate, RecurringRule, Transaction, Wallet, ExportRow (+20 more)

### Community 12 - "Budgets.tsx"
Cohesion: 0.14
Nodes (32): submit(), TxDetail(), TxRow(), ExportButton(), categoryLabel(), pace(), BY_KEY, BY_WALLET (+24 more)

### Community 15 - "with"
Cohesion: 0.05
Nodes (46): concurrency, cancel-in-progress, group, env, runs-on, services, steps, timeout-minutes (+38 more)

### Community 18 - "useI18n"
Cohesion: 0.06
Nodes (76): Accounts, App(), Budgets, Business, Categories, ExportHub, Gate(), ImportPage (+68 more)

### Community 21 - "Modal"
Cohesion: 0.12
Nodes (18): Confirm, ConfirmOptions, Ctx, useConfirm(), BudgetForm(), submit(), Modal(), apply() (+10 more)

### Community 28 - "workbook.ts"
Cohesion: 0.19
Nodes (19): borderCell(), buildWorkbook(), flowSheet(), Col, colLetter(), COLORS, currencyFormat(), describeFilters() (+11 more)

### Community 32 - "20261124000000_chat_channel.sql"
Cohesion: 0.09
Nodes (11): chat_inbox_process, chat_inbox_user_idx, public.chat_cleanup(), public.chat_inbox, public.chat_inbox_before(), public.chat_keywords, public.chat_link_codes, public.chat_match_category() (+3 more)

### Community 34 - "ExportDialog.tsx"
Cohesion: 0.16
Nodes (21): RangePicker(), ExportContext, ExportOptions, ExportDefaults, ExportDialog(), generate(), ExportIconButton(), Phase (+13 more)

### Community 36 - "auth/supabaseBackend.ts"
Cohesion: 0.06
Nodes (35): AuthProvider(), AuthValue, clearAuthParams(), Ctx, readKey(), urlFlags(), AuthBackend, AuthError (+27 more)

### Community 40 - "Transactions"
Cohesion: 0.13
Nodes (25): reset(), useMedia(), activeCount(), applyFilters(), baseAmount(), DayGroup, defaultFilters(), groupByDay() (+17 more)

### Community 41 - "pending.test.ts"
Cohesion: 0.28
Nodes (5): journalFor(), isEmptyChange(), data(), tx(), w()

### Community 42 - "importer.ts"
Cohesion: 0.07
Nodes (39): uid(), buildImport(), cell(), findCategory(), text(), CAT_COLORS, Cell, ColumnMap (+31 more)

### Community 44 - "recurring.test.ts"
Cohesion: 0.25
Nodes (11): addDays(), addPeriod(), daysIn(), fmt(), generateDue(), MAX_CATCH_UP, pad(), ruleTxId() (+3 more)

### Community 45 - "periods.ts"
Cohesion: 0.14
Nodes (35): CategoryChange, CategorySlice, clampToToday(), compareCategories(), comparisonSpan(), monthlyComparison(), MonthRow, collapse() (+27 more)

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, playwright@1.63.0, @types/node@^22.9.0, @types/react@^18.3.12, @types/react-dom@^18.3.1, typescript@^5.6.3, vite@^5.4.11, vitest@^2.1.8 (+9 more)

### Community 50 - "UserData"
Cohesion: 0.12
Nodes (5): UserData, changeSet(), slice(), SyncEngine, SyncHooks

### Community 51 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 54 - "4. Functional requirements"
Cohesion: 0.06
Nodes (30): Alur, Belum bisa diuji dari sini (cek setelah setup), Catat lewat WhatsApp (chat channel), Risiko, Setup (urutan), Yang diuji, 1. Purpose, 2. Target users (+22 more)

### Community 55 - "ChatLinkCard.tsx"
Cohesion: 0.23
Nodes (15): ChatLinkCard(), start(), stop(), chatDeepLink(), ChatMessage, chatNumber, createLinkCode(), linkedPhone() (+7 more)

### Community 59 - "data/supabaseBackend.ts"
Cohesion: 0.18
Nodes (19): saveErrorFrom(), budgetFrom(), budgetTo(), categoryFrom(), categoryTo(), chunks(), createSupabaseBackend(), fetchAll() (+11 more)

### Community 61 - "20261121000000_initial_finance_schema.sql"
Cohesion: 0.24
Nodes (14): public.budgets, public.categories, public.exchange_rates, public.notification_reads, public.seed_default_categories(), public.transactions, public.wallets, transactions_category_idx (+6 more)

### Community 62 - "debts.ts"
Cohesion: 0.29
Nodes (6): debtLedger(), dueOf(), noteWithoutDue(), partyKey(), cats, w

### Community 63 - "Dashboard.tsx"
Cohesion: 0.12
Nodes (29): Money(), Ctx, EyeToggle(), maskAmount(), PrivacyValue, usePrivacy(), useQuickAdd(), RangeTabs() (+21 more)

### Community 64 - "chat_channel.sql"
Cohesion: 0.16
Nodes (8): public.chat_links, auth.users, fx, pg_temp.chk(), pg_temp.denied(), pg_temp.last_tx(), pg_temp.p(), pg_temp.txs()

### Community 65 - "provider.ts"
Cohesion: 0.28
Nodes (9): db, reply(), constantTimeEqual(), first(), Inbound, normalizePhone(), parseInbound(), readBody() (+1 more)

### Community 71 - "Cinematic redesign (black + emerald)"
Cohesion: 0.40
Nodes (4): Cinematic redesign (black + emerald), Kept on purpose, Limits, What changed

### Community 77 - "public.profiles"
Cohesion: 0.20
Nodes (6): on_auth_user_created, public.handle_new_user(), public.profiles, public.handle_new_user(), public.delete_my_account(), public.handle_new_user()

### Community 80 - "MyFi — My Financial"
Cohesion: 0.40
Nodes (5): Backend: Supabase (free), Deploy to Netlify (free), Documentation, MyFi — My Financial, Run

### Community 81 - "vitest"
Cohesion: 0.14
Nodes (15): DEFAULT_CATEGORIES, buildCsv(), opts, withBizAndDebts(), opts, fixture(), profile, tx() (+7 more)

### Community 82 - "MyFi — Brand basics"
Cohesion: 0.40
Nodes (4): Colour, MyFi — Brand basics, Status, Usage

### Community 83 - "User Flows"
Cohesion: 0.20
Nodes (9): Edge cases, UF-1 First run & identity setup, UF-2 Returning user greeting, UF-3 Edit profile & preferences, UF-4 Record transactions, UF-5 Export to Excel (desktop), UF-6 Export on mobile, UF-7 Budget alert (+1 more)

### Community 86 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:e2e, dev, e2e, preview, preview:e2e, test (+1 more)

### Community 91 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, exceljs@^4.4.0, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @supabase/supabase-js@^2.119.2, react-dom (+1 more)

### Community 95 - "CurrencyCode"
Cohesion: 0.14
Nodes (16): BillingCycle, CalendarEvent, CalendarEventKind, GoalContribution, ReceiptScan, SavingsGoal, Subscription, Feature architecture: prepared modules (+8 more)

### Community 98 - "vite.config.ts"
Cohesion: 0.22
Nodes (3): @vitejs/plugin-react@^4.3.4, serviceWorker(), @vitejs/plugin-react

### Community 100 - "motion.ts"
Cohesion: 0.33
Nodes (3): installSegmentedIndicators(), reducedMotion(), useCountUp()

### Community 102 - "MyFi — Product & UI/UX audit (v2)"
Cohesion: 0.29
Nodes (6): 1. What already works (kept, not rebuilt), 2. Financial logic — verified, 3. Findings (rendered, not guessed), 4. Plan (phases, each tested on a phone viewport before the next), 5. Results (22 Nov 2026), MyFi — Product & UI/UX audit (v2)

### Community 103 - "Database Schema"
Cohesion: 0.29
Nodes (7): Authorization (verified), Database Schema, How writes work, Key calculations, Migrations, Operational notes (free plan), Tables

### Community 105 - "README.md"
Cohesion: 0.24
Nodes (4): Component Architecture, Export pipeline, State, Testing

### Community 113 - "MyFi — Audit (22 Nov 2026)"
Cohesion: 0.29
Nodes (7): Data-viz and UI polish pass (dashboard, reports, charts), Fixed in this round, Known limitations, Later (P2), Launch blockers (P0) — status, MyFi — Audit (22 Nov 2026), Still missing — product (P1)

### Community 114 - "Information Architecture"
Cohesion: 0.33
Nodes (5): Content model (labels), Identity component usage, Information Architecture, Navigation, Site map

### Community 119 - "Development Roadmap"
Cohesion: 0.40
Nodes (5): Acceptance checklist for this update, Audit, Development Roadmap, Launch readiness, Password reset — setup on the owner's side

### Community 121 - "vitest"
Cohesion: 0.19
Nodes (8): DataBackend, isTransientError(), SaveError, dataBackend, localBackend, defaultKV, memoryKV(), withOfflineCache()

### Community 132 - "CLAUDE.md"
Cohesion: 0.50
Nodes (3): graphify, MyFi (ResearchQ-by-Zy), Skill routing (use automatically, do not wait to be asked)

## Knowledge Gaps
- **2 isolated node(s):** `PATH`, `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 429 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `common.cjs` to `package.json`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reports.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09581646423751687 - nodes in this community are weakly interconnected._
- **Why does `useI18n()` connect `useI18n` to `Reports.tsx`, `ExportDialog.tsx`, `WalletDetail.tsx`, `money.ts`, `index.tsx`, `Business.tsx`, `Transactions`, `useData`, `importer.ts`, `types.ts`, `Budgets.tsx`, `Modal`, `ChatLinkCard.tsx`, `Dashboard.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Why does `CurrencyCode` connect `types.ts` to `Reports.tsx`, `ExportDialog.tsx`, `finance.ts`, `auth/supabaseBackend.ts`, `money.ts`, `dataset.ts`, `WalletDetail.tsx`, `Transactions`, `useData`, `importer.ts`, `periods.ts`, `Modal`, `data/supabaseBackend.ts`, `workbook.ts`, `CurrencyCode`, `Dashboard.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `useData` be split into smaller, more focused modules?**
  _Cohesion score 0.12298387096774194 - nodes in this community are weakly interconnected._