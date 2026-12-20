# Graph Report - ResearchQ-by-Zy  (2026-12-20)

## Corpus Check
- 198 files · ~126,527 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .webmanifest 1)

## Summary
- 1300 nodes · 4127 edges · 67 communities (50 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `02f7b05a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Reports.tsx
- common.cjs
- finance.ts
- wallets.ts
- finance.ts
- index.tsx
- periods.ts
- storage.ts
- pending.ts
- Business.tsx
- Component Architecture
- sample.ts
- Budgets.tsx
- video-tools-setup.sh
- with
- useI18n
- Modal
- dataset.ts
- 20261124000000_chat_channel.sql
- ExportDialog.tsx
- auth/supabaseBackend.ts
- Transactions
- importer.ts
- recurring.test.ts
- analytics.ts
- package.json
- UserData
- compilerOptions
- 4. Functional requirements
- ChatLinkCard.tsx
- data/supabaseBackend.ts
- 20261121000000_initial_finance_schema.sql
- Dashboard.tsx
- chat_channel.sql
- provider.ts
- public.chat_process
- Cinematic redesign (black + emerald)
- public.profiles
- MyFi — My Financial
- types.ts
- MyFi — Brand basics
- User Flows
- claude-mem-setup.sh
- scripts
- dependencies
- main.tsx
- public.chat_find_wallets
- public.chat_parse
- vite.config.ts
- motion.ts
- MyFi — Product & UI/UX audit (v2)
- Database Schema
- idbKV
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
- `Fixed in this round` --references--> `parseNumber()`  [INFERRED]
  docs/AUDIT.md → app/src/lib/money.ts
- `Smart Insights` --references--> `buildInsights()`  [INFERRED]
  docs/FEATURE_ARCHITECTURE.md → app/src/pages/Dashboard.tsx
- `Export pipeline` --references--> `buildWorkbook()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/workbook.ts
- `Export pipeline` --references--> `buildDataset()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/dataset.ts
- `Subscription Tracker` --references--> `Subscription`  [INFERRED]
  docs/FEATURE_ARCHITECTURE.md → app/src/data/future.ts

## Import Cycles
- None detected.

## Communities (67 total, 17 thin omitted)

### Community 0 - "Reports.tsx"
Cohesion: 0.08
Nodes (33): CashflowChart(), money(), DonutChart(), DonutSlice, FlowAreaChart(), money(), RankedBars(), RankItem (+25 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (42): BASE, { chromium, devices }, BASE, boot(), { chromium, devices }, digits(), done(), ok() (+34 more)

### Community 2 - "finance.ts"
Cohesion: 0.18
Nodes (28): Budget, BudgetPeriod, budgetHistory(), BudgetRow, budgetRow(), budgetRows(), BudgetTotals, budgetTotals() (+20 more)

### Community 3 - "wallets.ts"
Cohesion: 0.26
Nodes (14): WalletType, effectOn(), walletBalance(), Bucket, FlowPoint, balanceSeries(), netWorthSeries(), runningBalances() (+6 more)

### Community 4 - "finance.ts"
Cohesion: 0.15
Nodes (25): ExchangeRate, buildDataset(), out(), BusinessSummary, businessSummary(), KEYS, budgetLines(), categoryTotals() (+17 more)

### Community 5 - "index.tsx"
Cohesion: 0.29
Nodes (8): EmptyState(), en, MessageKey, id, Ctx, dictionaries, ICON, Recurring()

### Community 6 - "periods.ts"
Cohesion: 0.38
Nodes (13): parseLocal(), addDays(), autoBuckets(), buildBuckets(), CHART_RANGES, dailyBuckets(), daysBetween(), flowByBucket() (+5 more)

### Community 8 - "pending.ts"
Cohesion: 0.12
Nodes (19): journalFor(), applyChange(), Change, changeSet(), isEmptyChange(), merge(), sameData(), sameKeyed() (+11 more)

### Community 9 - "Business.tsx"
Cohesion: 0.11
Nodes (41): AmountInput(), CategoryForm(), submit(), useConfirm(), BudgetForm(), submit(), TransactionForm(), fail() (+33 more)

### Community 10 - "Component Architecture"
Cohesion: 0.40
Nodes (4): Component Architecture, Export pipeline, State, Testing

### Community 11 - "sample.ts"
Cohesion: 0.22
Nodes (7): isSampleId(), LEGACY, SAMPLE_MARK, sampleIds(), TEXT, USD_IN, vitest

### Community 12 - "Budgets.tsx"
Cohesion: 0.13
Nodes (26): Hit, SearchDialog(), TxDetail(), TxRow(), categoryLabel(), BY_KEY, BY_WALLET, categoryIcon() (+18 more)

### Community 15 - "with"
Cohesion: 0.05
Nodes (46): concurrency, cancel-in-progress, group, env, runs-on, services, steps, timeout-minutes (+38 more)

### Community 18 - "useI18n"
Cohesion: 0.06
Nodes (75): Accounts, App(), Budgets, Business, Categories, ExportHub, Gate(), ImportPage (+67 more)

### Community 21 - "Modal"
Cohesion: 0.12
Nodes (19): CATEGORY_COLORS, CATEGORY_NAME_MAX, Confirm, ConfirmOptions, Ctx, Modal(), apply(), onDown() (+11 more)

### Community 28 - "dataset.ts"
Cohesion: 0.06
Nodes (54): BillingCycle, CalendarEvent, CalendarEventKind, GoalContribution, ReceiptScan, SavingsGoal, Subscription, CurrencyCode (+46 more)

### Community 32 - "20261124000000_chat_channel.sql"
Cohesion: 0.09
Nodes (11): chat_inbox_process, chat_inbox_user_idx, public.chat_cleanup(), public.chat_inbox, public.chat_inbox_before(), public.chat_keywords, public.chat_link_codes, public.chat_match_category() (+3 more)

### Community 34 - "ExportDialog.tsx"
Cohesion: 0.18
Nodes (17): RangePicker(), CURRENCIES, ExportContext, ExportButton(), ExportDialog(), generate(), ExportIconButton(), Phase (+9 more)

### Community 36 - "auth/supabaseBackend.ts"
Cohesion: 0.06
Nodes (37): AuthProvider(), AuthValue, clearAuthParams(), Ctx, readKey(), urlFlags(), AuthBackend, AuthError (+29 more)

### Community 40 - "Transactions"
Cohesion: 0.10
Nodes (31): FilterSheet(), apply(), reset(), TYPES, TxType, ExportOptions, ExportDefaults, DateRange (+23 more)

### Community 42 - "importer.ts"
Cohesion: 0.07
Nodes (39): uid(), buildImport(), cell(), findCategory(), text(), CAT_COLORS, Cell, ColumnMap (+31 more)

### Community 44 - "recurring.test.ts"
Cohesion: 0.21
Nodes (13): Frequency, RecurringRule, addDays(), addPeriod(), daysIn(), fmt(), generateDue(), MAX_CATCH_UP (+5 more)

### Community 45 - "analytics.ts"
Cohesion: 0.20
Nodes (15): categoryBreakdown(), CategoryChange, CategorySlice, clampToToday(), compareCategories(), comparisonSpan(), monthlyComparison(), MonthRow (+7 more)

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, playwright@1.63.0, @types/node@^22.9.0, @types/react@^18.3.12, @types/react-dom@^18.3.1, typescript@^5.6.3, vite@^5.4.11, vitest@^2.1.8 (+9 more)

### Community 50 - "UserData"
Cohesion: 0.13
Nodes (3): UserData, SyncEngine, SyncHooks

### Community 51 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 54 - "4. Functional requirements"
Cohesion: 0.06
Nodes (30): Alur, Belum bisa diuji dari sini (cek setelah setup), Catat lewat WhatsApp (chat channel), Risiko, Setup (urutan), Yang diuji, 1. Purpose, 2. Target users (+22 more)

### Community 55 - "ChatLinkCard.tsx"
Cohesion: 0.21
Nodes (16): ChatLinkCard(), start(), stop(), chatDeepLink(), chatEnabled, ChatMessage, chatNumber, createLinkCode() (+8 more)

### Community 59 - "data/supabaseBackend.ts"
Cohesion: 0.18
Nodes (19): saveErrorFrom(), budgetFrom(), budgetTo(), categoryFrom(), categoryTo(), chunks(), createSupabaseBackend(), fetchAll() (+11 more)

### Community 61 - "20261121000000_initial_finance_schema.sql"
Cohesion: 0.24
Nodes (14): public.budgets, public.categories, public.exchange_rates, public.notification_reads, public.seed_default_categories(), public.transactions, public.wallets, transactions_category_idx (+6 more)

### Community 63 - "Dashboard.tsx"
Cohesion: 0.17
Nodes (21): Ctx, EyeToggle(), PrivacyValue, usePrivacy(), useQuickAdd(), RangeTabs(), SegmentBar(), SegPart (+13 more)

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

### Community 81 - "types.ts"
Cohesion: 0.12
Nodes (27): DEFAULT_CATEGORIES, Category, Transaction, Wallet, composeNotes(), DEBT_KEYS, debtLedger(), dueOf() (+19 more)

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
Cohesion: 0.15
Nodes (9): DataBackend, isTransientError(), SaveError, dataBackend, localBackend, defaultKV, KV, memoryKV() (+1 more)

### Community 132 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): graphify, MyFi (ResearchQ-by-Zy), Skill routing (use automatically, do not wait to be asked), Video tools (installed every session by `.claude/hooks/video-tools-setup.sh`)

## Knowledge Gaps
- **3 isolated node(s):** `PATH`, `PATH`, `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 432 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `common.cjs` to `package.json`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `PATH` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reports.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Component Architecture` connect `Component Architecture` to `useI18n`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Why does `useI18n()` connect `useI18n` to `Reports.tsx`, `ExportDialog.tsx`, `finance.ts`, `index.tsx`, `Transactions`, `Business.tsx`, `importer.ts`, `Budgets.tsx`, `Modal`, `ChatLinkCard.tsx`, `Dashboard.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `finance.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14516129032258066 - nodes in this community are weakly interconnected._