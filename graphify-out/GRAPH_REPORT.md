# Graph Report - ResearchQ-by-Zy  (2026-12-29)

## Corpus Check
- 199 files · ~127,103 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .webmanifest 1)

## Summary
- 1307 nodes · 4133 edges · 85 communities (70 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a8a59553`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Charts.tsx
- common.cjs
- finance.ts
- wallets.ts
- finance.ts
- index.tsx
- periods.ts
- useData
- pending.ts
- Forms.tsx
- Component Architecture
- sample.ts
- Budgets.tsx
- video-tools-setup.sh
- types.ts
- with
- useAuth
- future.ts
- Auth.tsx
- App.tsx
- Business.tsx
- Transactions.tsx
- build.ts
- Profile.tsx
- sync.test.ts
- Serah terima sesi (24 Des 2026)
- useI18n
- gen.ts
- workbook.ts
- auth/localBackend.ts
- importFile.ts
- data/index.ts
- 20261124000000_chat_channel.sql
- createSupabaseAuth
- ExportDialog.tsx
- AuthProvider.tsx
- auth/supabaseBackend.ts
- legal.ts
- uid
- features.ts
- txFilter.ts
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
- README.md
- public.profiles
- MyFi — My Financial
- importer.test.ts
- MyFi — Brand basics
- User Flows
- claude-mem-setup.sh
- scripts
- dependencies
- public.chat_find_wallets
- public.chat_parse
- vite.config.ts
- motion.ts
- MyFi — Product & UI/UX audit (v2)
- Database Schema
- idbKV
- Development Roadmap
- MyFi — Audit (22 Nov 2026)
- Information Architecture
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
- `Identity components` --references--> `greetingName()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/auth/AuthProvider.tsx
- `Identity components` --references--> `dayPart()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/lib/greeting.ts
- `Export pipeline` --references--> `buildWorkbook()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/workbook.ts

## Import Cycles
- None detected.

## Communities (85 total, 15 thin omitted)

### Community 0 - "Charts.tsx"
Cohesion: 0.10
Nodes (20): CashflowChart(), money(), DonutSlice, FlowAreaChart(), money(), RankItem, smooth(), TrendChart() (+12 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (42): BASE, { chromium, devices }, BASE, boot(), { chromium, devices }, digits(), done(), ok() (+34 more)

### Community 2 - "finance.ts"
Cohesion: 0.22
Nodes (21): budgetHistory(), BudgetRow, budgetRow(), budgetRows(), BudgetTotals, budgetTotals(), monthSpan(), Pace (+13 more)

### Community 3 - "wallets.ts"
Cohesion: 0.15
Nodes (23): WalletType, buildDataset(), out(), BusinessSummary, businessSummary(), KEYS, effectOn(), inRange() (+15 more)

### Community 4 - "finance.ts"
Cohesion: 0.24
Nodes (15): CategoryTotal, monthsIn(), PeriodSummary, localeOf(), LOCALES, monthKey(), pad(), parseLocal() (+7 more)

### Community 5 - "index.tsx"
Cohesion: 0.17
Nodes (15): Ctx, PrivacyValue, RangeTabs(), SegmentBar(), SegPart, en, MessageKey, id (+7 more)

### Community 6 - "periods.ts"
Cohesion: 0.19
Nodes (19): MonthRow, collapse(), summarize(), autoBuckets(), Bucket, buildBuckets(), CHART_RANGES, ChartRange (+11 more)

### Community 7 - "useData"
Cohesion: 0.18
Nodes (15): CATEGORY_COLORS, CATEGORY_NAME_MAX, CategoryForm(), submit(), Ctx, Show, ToastAction, useToast() (+7 more)

### Community 8 - "pending.ts"
Cohesion: 0.26
Nodes (10): applyChange(), changeSet(), merge(), sameData(), sameKeyed(), Slice, slice(), data() (+2 more)

### Community 9 - "Forms.tsx"
Cohesion: 0.13
Nodes (23): AmountInput(), submit(), TransactionForm(), fail(), submit(), WALLET_COLORS, WALLET_TYPES, WalletForm() (+15 more)

### Community 10 - "Component Architecture"
Cohesion: 0.33
Nodes (5): Component Architecture, Export pipeline, Identity components, State, Testing

### Community 11 - "sample.ts"
Cohesion: 0.22
Nodes (7): isSampleId(), LEGACY, SAMPLE_MARK, sampleIds(), TEXT, USD_IN, vitest

### Community 12 - "Budgets.tsx"
Cohesion: 0.21
Nodes (16): Hit, SearchDialog(), TxDetail(), TxRow(), categoryLabel(), BY_KEY, BY_WALLET, categoryIcon() (+8 more)

### Community 14 - "types.ts"
Cohesion: 0.21
Nodes (17): Category, CurrencyCode, Wallet, CurrencyBlock, ExportDataset, ExportRow, debtLedger(), DebtSide (+9 more)

### Community 15 - "with"
Cohesion: 0.05
Nodes (46): concurrency, cancel-in-progress, group, env, runs-on, services, steps, timeout-minutes (+38 more)

### Community 16 - "useAuth"
Cohesion: 0.23
Nodes (20): greetingName(), useAuth(), AccountMenu(), SearchButton(), EXTRA, Layout(), NAV, Shell() (+12 more)

### Community 17 - "future.ts"
Cohesion: 0.14
Nodes (16): BillingCycle, CalendarEvent, CalendarEventKind, GoalContribution, ReceiptScan, SavingsGoal, Subscription, Feature architecture: prepared modules (+8 more)

### Community 18 - "Auth.tsx"
Cohesion: 0.20
Nodes (17): Credit(), LogoMark(), Wordmark(), Aurora(), BarsObject(), CardObject(), Float(), AuthPage() (+9 more)

### Community 19 - "App.tsx"
Cohesion: 0.14
Nodes (19): Accounts, App(), Budgets, Business, Categories, ExportHub, Gate(), ImportPage (+11 more)

### Community 20 - "Business.tsx"
Cohesion: 0.26
Nodes (13): composeNotes(), DEBT_KEYS, toLocalDateTime(), Business(), DebtForm(), submit(), Debts(), PaymentForm() (+5 more)

### Community 21 - "Transactions.tsx"
Cohesion: 0.09
Nodes (28): Confirm, ConfirmOptions, ConfirmProvider(), Ctx, useConfirm(), FilterSheet(), apply(), reset() (+20 more)

### Community 22 - "build.ts"
Cohesion: 0.31
Nodes (8): buildFile(), BuiltFile, toArrayBuffer(), exportFileName(), generateFile(), inWorker(), WorkerReply, XLSX_MIME

### Community 23 - "Profile.tsx"
Cohesion: 0.19
Nodes (12): Avatar(), avatarColor(), initialsOf(), PALETTE, resizeImage(), DayPart, dayPart(), toMinor() (+4 more)

### Community 24 - "sync.test.ts"
Cohesion: 0.36
Nodes (5): SyncState, ids(), setup(), state(), tx()

### Community 25 - "Serah terima sesi (24 Des 2026)"
Cohesion: 0.33
Nodes (5): Aturan dari user, Konteks, Serah terima sesi (24 Des 2026), Status, Yang TIDAK ikut ke chat baru

### Community 26 - "useI18n"
Cohesion: 0.25
Nodes (14): EmptyState(), Fallback(), BudgetForm(), ExportButton(), useI18n(), tintTile(), Budgets(), card() (+6 more)

### Community 27 - "gen.ts"
Cohesion: 0.23
Nodes (6): DEFAULT_CATEGORIES, storage, UserAccount, makeData(), pad(), rng()

### Community 28 - "workbook.ts"
Cohesion: 0.19
Nodes (19): borderCell(), buildWorkbook(), flowSheet(), Col, colLetter(), COLORS, currencyFormat(), describeFilters() (+11 more)

### Community 29 - "auth/localBackend.ts"
Cohesion: 0.21
Nodes (6): defaultCurrency(), createLocalAuth(), enc, hashPassword(), newSalt(), toHex()

### Community 30 - "importFile.ts"
Cohesion: 0.19
Nodes (8): Cell, MAX_BYTES, parseCsv(), Table, ImportFileError, readTable(), toText(), pick()

### Community 31 - "data/index.ts"
Cohesion: 0.25
Nodes (8): @supabase/supabase-js@^2.119.2, dataBackend, localBackend, isCloud, key, supabase, url, @supabase/supabase-js

### Community 32 - "20261124000000_chat_channel.sql"
Cohesion: 0.09
Nodes (11): chat_inbox_process, chat_inbox_user_idx, public.chat_cleanup(), public.chat_inbox, public.chat_inbox_before(), public.chat_keywords, public.chat_link_codes, public.chat_match_category() (+3 more)

### Community 33 - "createSupabaseAuth"
Cohesion: 0.25
Nodes (3): createSupabaseAuth(), loadProfile(), clearOfflineData()

### Community 34 - "ExportDialog.tsx"
Cohesion: 0.18
Nodes (20): TYPES, RangePicker(), TxType, ExportContext, ExportOptions, ExportDefaults, ExportDialog(), generate() (+12 more)

### Community 35 - "AuthProvider.tsx"
Cohesion: 0.36
Nodes (9): AuthProvider(), clearAuthParams(), Ctx, readKey(), urlFlags(), authBackend, detectLanguage(), I18nProvider() (+1 more)

### Community 36 - "auth/supabaseBackend.ts"
Cohesion: 0.15
Nodes (12): AuthValue, AuthBackend, AuthError, EMAIL_RE, SignUpResult, profileFrom(), Row, defaultKV (+4 more)

### Community 37 - "legal.ts"
Cohesion: 0.31
Nodes (8): CONTACT_EMAIL, contactLine(), EN(), ID(), LegalDoc, legalDocs(), LegalSection, TERMS_VERSION

### Community 38 - "uid"
Cohesion: 0.31
Nodes (7): uid(), findCategory(), buildSampleData(), add(), mk(), s(), rng()

### Community 39 - "features.ts"
Cohesion: 0.40
Nodes (3): FeatureKey, FEATURES, passwordResetEnabled

### Community 40 - "txFilter.ts"
Cohesion: 0.23
Nodes (12): applyFilters(), baseAmount(), DayGroup, groupByDay(), ListTotals, matchesQuery(), summarizeList(), ctx (+4 more)

### Community 42 - "importer.ts"
Cohesion: 0.13
Nodes (25): buildImport(), cell(), text(), CAT_COLORS, ColumnMap, Field, ImportReason, ImportResult (+17 more)

### Community 44 - "recurring.test.ts"
Cohesion: 0.14
Nodes (20): QuickAddValue, Budget, ExchangeRate, Frequency, RecurringRule, Transaction, addDays(), addPeriod() (+12 more)

### Community 45 - "analytics.ts"
Cohesion: 0.17
Nodes (21): DonutChart(), RankedBars(), categoryBreakdown(), CategoryChange, CategorySlice, clampToToday(), compareCategories(), comparisonSpan() (+13 more)

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, playwright@1.63.0, @types/node@^22.9.0, @types/react@^18.3.12, @types/react-dom@^18.3.1, typescript@^5.6.3, vite@^5.4.11, vitest@^2.1.8 (+9 more)

### Community 50 - "UserData"
Cohesion: 0.12
Nodes (5): UserData, journalFor(), isEmptyChange(), SyncEngine, SyncHooks

### Community 51 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 54 - "4. Functional requirements"
Cohesion: 0.06
Nodes (30): Alur, Belum bisa diuji dari sini (cek setelah setup), Catat lewat WhatsApp (chat channel), Risiko, Setup (urutan), Yang diuji, 1. Purpose, 2. Target users (+22 more)

### Community 55 - "ChatLinkCard.tsx"
Cohesion: 0.33
Nodes (11): ChatLinkCard(), start(), stop(), chatDeepLink(), ChatMessage, chatNumber, createLinkCode(), linkedPhone() (+3 more)

### Community 59 - "data/supabaseBackend.ts"
Cohesion: 0.18
Nodes (19): saveErrorFrom(), budgetFrom(), budgetTo(), categoryFrom(), categoryTo(), chunks(), createSupabaseBackend(), fetchAll() (+11 more)

### Community 61 - "20261121000000_initial_finance_schema.sql"
Cohesion: 0.24
Nodes (14): public.budgets, public.categories, public.exchange_rates, public.notification_reads, public.seed_default_categories(), public.transactions, public.wallets, transactions_category_idx (+6 more)

### Community 63 - "Dashboard.tsx"
Cohesion: 0.16
Nodes (21): Money(), EyeToggle(), maskAmount(), usePrivacy(), GOOD_UP, ICON, Stat, StatTiles() (+13 more)

### Community 64 - "chat_channel.sql"
Cohesion: 0.16
Nodes (8): public.chat_links, auth.users, fx, pg_temp.chk(), pg_temp.denied(), pg_temp.last_tx(), pg_temp.p(), pg_temp.txs()

### Community 65 - "provider.ts"
Cohesion: 0.28
Nodes (9): db, reply(), constantTimeEqual(), first(), Inbound, normalizePhone(), parseInbound(), readBody() (+1 more)

### Community 71 - "README.md"
Cohesion: 0.24
Nodes (4): Cinematic redesign (black + emerald), Kept on purpose, Limits, What changed

### Community 77 - "public.profiles"
Cohesion: 0.20
Nodes (6): on_auth_user_created, public.handle_new_user(), public.profiles, public.handle_new_user(), public.delete_my_account(), public.handle_new_user()

### Community 80 - "MyFi — My Financial"
Cohesion: 0.40
Nodes (5): Backend: Supabase (free), Deploy to Netlify (free), Documentation, MyFi — My Financial, Run

### Community 81 - "importer.test.ts"
Cohesion: 0.21
Nodes (10): buildCsv(), opts, withBizAndDebts(), opts, fixture(), profile, tx(), U (+2 more)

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
Nodes (9): dependencies, exceljs@^4.4.0, @fontsource-variable/geist@^5.3.0, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @fontsource-variable/geist (+1 more)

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

### Community 105 - "Development Roadmap"
Cohesion: 0.40
Nodes (5): Acceptance checklist for this update, Audit, Development Roadmap, Launch readiness, Password reset — setup on the owner's side

### Community 113 - "MyFi — Audit (22 Nov 2026)"
Cohesion: 0.29
Nodes (7): Data-viz and UI polish pass (dashboard, reports, charts), Fixed in this round, Known limitations, Later (P2), Launch blockers (P0) — status, MyFi — Audit (22 Nov 2026), Still missing — product (P1)

### Community 114 - "Information Architecture"
Cohesion: 0.33
Nodes (5): Content model (labels), Identity component usage, Information Architecture, Navigation, Site map

### Community 121 - "vitest"
Cohesion: 0.14
Nodes (6): DataBackend, isTransientError(), SaveError, KV, memoryKV(), withOfflineCache()

### Community 132 - "CLAUDE.md"
Cohesion: 0.33
Nodes (5): graphify, MyFi (ResearchQ-by-Zy), Skill routing (use automatically, do not wait to be asked), Text and subtitles (user rule, 2026-12-29), Video tools (installed every session by `.claude/hooks/video-tools-setup.sh`)

## Knowledge Gaps
- **3 isolated node(s):** `PATH`, `PATH`, `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 438 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `common.cjs` to `package.json`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `PATH` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Charts.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10114942528735632 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Transactions.tsx` to `Charts.tsx`, `index.tsx`, `useData`, `Forms.tsx`, `Budgets.tsx`, `useAuth`, `Auth.tsx`, `App.tsx`, `Business.tsx`, `Profile.tsx`, `useI18n`, `ExportDialog.tsx`, `AuthProvider.tsx`, `analytics.ts`, `package.json`, `ChatLinkCard.tsx`, `Dashboard.tsx`, `dependencies`, `main.tsx`, `motion.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Should `wallets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._
- **Should `Forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._