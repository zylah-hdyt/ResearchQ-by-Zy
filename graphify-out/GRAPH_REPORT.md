# Graph Report - ResearchQ-by-Zy  (2026-12-29)

## Corpus Check
- 200 files · ~127,160 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .webmanifest 1)

## Summary
- 1308 nodes · 4133 edges · 76 communities (60 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ffcbbf0a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Charts.tsx
- common.cjs
- finance.ts
- wallets.ts
- Dashboard.tsx
- index.tsx
- periods.ts
- useData
- Business.tsx
- Forms.tsx
- README.md
- sample.ts
- TxRow.tsx
- video-tools-setup.sh
- App.tsx
- with
- formatDate
- future.ts
- Auth.tsx
- types.ts
- Business.tsx
- Modal
- useAuth
- gen.ts
- AuthProvider.tsx
- Serah terima sesi (24 Des 2026)
- legal.ts
- finance.test.ts
- dataset.ts
- features.ts
- earshot-listen.sh
- 20261124000000_chat_channel.sql
- ExportDialog.tsx
- auth/supabaseBackend.ts
- txFilter.ts
- importer.ts
- recurring.test.ts
- Accounts.tsx
- package.json
- UserData
- compilerOptions
- 4. Functional requirements
- data/supabaseBackend.ts
- 20261121000000_initial_finance_schema.sql
- chat_channel.sql
- provider.ts
- public.chat_process
- Cinematic redesign (black + emerald)
- public.profiles
- MyFi — My Financial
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
- `Export pipeline` --references--> `buildWorkbook()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/workbook.ts
- `Export pipeline` --references--> `buildDataset()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/dataset.ts

## Import Cycles
- None detected.

## Communities (76 total, 16 thin omitted)

### Community 0 - "Charts.tsx"
Cohesion: 0.11
Nodes (19): CashflowChart(), money(), DonutSlice, FlowAreaChart(), money(), RankItem, smooth(), TrendChart() (+11 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (42): BASE, { chromium, devices }, BASE, boot(), { chromium, devices }, digits(), done(), ok() (+34 more)

### Community 2 - "finance.ts"
Cohesion: 0.16
Nodes (33): BudgetPeriod, budgetHistory(), BudgetRow, budgetRow(), budgetRows(), BudgetTotals, budgetTotals(), monthSpan() (+25 more)

### Community 3 - "wallets.ts"
Cohesion: 0.23
Nodes (17): RangeTabs(), WalletType, categoryTotals(), effectOn(), inRange(), walletBalance(), walletPeriods(), balanceSeries() (+9 more)

### Community 4 - "Dashboard.tsx"
Cohesion: 0.18
Nodes (17): buildDataset(), out(), BusinessSummary, businessSummary(), KEYS, collapse(), monthRange(), summarize() (+9 more)

### Community 5 - "index.tsx"
Cohesion: 0.30
Nodes (6): Hit, en, MessageKey, id, Ctx, dictionaries

### Community 6 - "periods.ts"
Cohesion: 0.13
Nodes (34): categoryBreakdown(), CategoryChange, CategorySlice, clampToToday(), comparisonSpan(), MonthRow, monthsIn(), LOCALES (+26 more)

### Community 7 - "useData"
Cohesion: 0.24
Nodes (12): CATEGORY_COLORS, CATEGORY_NAME_MAX, CategoryForm(), submit(), TxDetail(), categoryLabel(), categoryIcon(), Categories() (+4 more)

### Community 8 - "Business.tsx"
Cohesion: 0.13
Nodes (20): EmptyState(), stack, Ctx, Show, ToastAction, CURRENCIES, DEBT_KEYS, debtLedger() (+12 more)

### Community 9 - "Forms.tsx"
Cohesion: 0.14
Nodes (27): AmountInput(), useConfirm(), FilterSheet(), apply(), TYPES, BudgetForm(), submit(), TransactionForm() (+19 more)

### Community 10 - "README.md"
Cohesion: 0.24
Nodes (4): Component Architecture, Export pipeline, State, Testing

### Community 11 - "sample.ts"
Cohesion: 0.16
Nodes (13): uid(), buildSampleData(), add(), mk(), s(), isSampleId(), LEGACY, rng() (+5 more)

### Community 12 - "TxRow.tsx"
Cohesion: 0.21
Nodes (10): TxRow(), BY_KEY, BY_WALLET, fillTile(), TRANSFER_COLOR, transferIcon, formatTime(), card() (+2 more)

### Community 14 - "App.tsx"
Cohesion: 0.14
Nodes (19): Accounts, App(), Budgets, Business, Categories, ExportHub, Gate(), ImportPage (+11 more)

### Community 15 - "with"
Cohesion: 0.05
Nodes (46): concurrency, cancel-in-progress, group, env, runs-on, services, steps, timeout-minutes (+38 more)

### Community 16 - "formatDate"
Cohesion: 0.19
Nodes (11): Avatar(), SearchDialog(), avatarColor(), initialsOf(), PALETTE, resizeImage(), formatDate(), IdentityCard() (+3 more)

### Community 17 - "future.ts"
Cohesion: 0.14
Nodes (16): BillingCycle, CalendarEvent, CalendarEventKind, GoalContribution, ReceiptScan, SavingsGoal, Subscription, Feature architecture: prepared modules (+8 more)

### Community 18 - "Auth.tsx"
Cohesion: 0.19
Nodes (18): Credit(), LogoMark(), Wordmark(), Aurora(), BarsObject(), CardObject(), Float(), AuthPage() (+10 more)

### Community 19 - "types.ts"
Cohesion: 0.13
Nodes (29): QuickAddValue, Budget, Category, ExchangeRate, RecurringRule, Transaction, Wallet, ExportRow (+21 more)

### Community 20 - "Business.tsx"
Cohesion: 0.39
Nodes (8): composeNotes(), toLocalDateTime(), DebtForm(), submit(), PaymentForm(), submit(), useCatId(), WalletSelect()

### Community 21 - "Modal"
Cohesion: 0.12
Nodes (13): Confirm, ConfirmOptions, ConfirmProvider(), Ctx, Modal(), apply(), onDown(), onMove() (+5 more)

### Community 22 - "useAuth"
Cohesion: 0.24
Nodes (19): greetingName(), useAuth(), AccountMenu(), SearchButton(), EXTRA, Layout(), NAV, Shell() (+11 more)

### Community 23 - "gen.ts"
Cohesion: 0.15
Nodes (9): DEFAULT_CATEGORIES, UserAccount, dueOf(), noteWithoutDue(), cats, w, makeData(), pad() (+1 more)

### Community 24 - "AuthProvider.tsx"
Cohesion: 0.36
Nodes (9): AuthProvider(), clearAuthParams(), Ctx, readKey(), urlFlags(), authBackend, detectLanguage(), I18nProvider() (+1 more)

### Community 25 - "Serah terima sesi (24 Des 2026)"
Cohesion: 0.33
Nodes (5): Aturan dari user, Konteks, Serah terima sesi (24 Des 2026), Status, Yang TIDAK ikut ke chat baru

### Community 26 - "legal.ts"
Cohesion: 0.31
Nodes (8): CONTACT_EMAIL, contactLine(), EN(), ID(), LegalDoc, legalDocs(), LegalSection, TERMS_VERSION

### Community 27 - "finance.test.ts"
Cohesion: 0.38
Nodes (5): DayPart, dayPart(), toMinor(), nov, Identity components

### Community 28 - "dataset.ts"
Cohesion: 0.07
Nodes (47): CurrencyCode, buildFile(), BuiltFile, toArrayBuffer(), CurrencyBlock, ExportDataset, exportFileName(), ExportOptions (+39 more)

### Community 29 - "features.ts"
Cohesion: 0.40
Nodes (3): FeatureKey, FEATURES, passwordResetEnabled

### Community 32 - "20261124000000_chat_channel.sql"
Cohesion: 0.09
Nodes (11): chat_inbox_process, chat_inbox_user_idx, public.chat_cleanup(), public.chat_inbox, public.chat_inbox_before(), public.chat_keywords, public.chat_link_codes, public.chat_match_category() (+3 more)

### Community 34 - "ExportDialog.tsx"
Cohesion: 0.21
Nodes (16): Fallback(), RangePicker(), ExportContext, ExportButton(), ExportDialog(), generate(), ExportIconButton(), Phase (+8 more)

### Community 36 - "auth/supabaseBackend.ts"
Cohesion: 0.06
Nodes (37): AuthValue, AuthBackend, AuthError, defaultCurrency(), EMAIL_RE, SignUpResult, createLocalAuth(), createSupabaseAuth() (+29 more)

### Community 40 - "txFilter.ts"
Cohesion: 0.13
Nodes (28): reset(), DateRange, useMedia(), presetRange(), d(), PRESETS, RangePreset, activeCount() (+20 more)

### Community 42 - "importer.ts"
Cohesion: 0.09
Nodes (30): buildImport(), cell(), findCategory(), text(), CAT_COLORS, Cell, ColumnMap, Field (+22 more)

### Community 44 - "recurring.test.ts"
Cohesion: 0.23
Nodes (12): Frequency, addDays(), addPeriod(), daysIn(), fmt(), generateDue(), MAX_CATCH_UP, pad() (+4 more)

### Community 45 - "Accounts.tsx"
Cohesion: 0.13
Nodes (29): DonutChart(), RankedBars(), Money(), Ctx, EyeToggle(), maskAmount(), PrivacyValue, usePrivacy() (+21 more)

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, playwright@1.63.0, @types/node@^22.9.0, @types/react@^18.3.12, @types/react-dom@^18.3.1, typescript@^5.6.3, vite@^5.4.11, vitest@^2.1.8 (+9 more)

### Community 50 - "UserData"
Cohesion: 0.14
Nodes (5): UserData, changeSet(), slice(), SyncEngine, SyncHooks

### Community 51 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 54 - "4. Functional requirements"
Cohesion: 0.06
Nodes (30): Alur, Belum bisa diuji dari sini (cek setelah setup), Catat lewat WhatsApp (chat channel), Risiko, Setup (urutan), Yang diuji, 1. Purpose, 2. Target users (+22 more)

### Community 59 - "data/supabaseBackend.ts"
Cohesion: 0.18
Nodes (18): budgetFrom(), budgetTo(), categoryFrom(), categoryTo(), chunks(), createSupabaseBackend(), fetchAll(), removeIds() (+10 more)

### Community 61 - "20261121000000_initial_finance_schema.sql"
Cohesion: 0.24
Nodes (14): public.budgets, public.categories, public.exchange_rates, public.notification_reads, public.seed_default_categories(), public.transactions, public.wallets, transactions_category_idx (+6 more)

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
Cohesion: 0.10
Nodes (14): DataBackend, isTransientError(), SaveError, saveErrorFrom(), dataBackend, localBackend, KV, memoryKV() (+6 more)

### Community 132 - "CLAUDE.md"
Cohesion: 0.40
Nodes (4): graphify, MyFi (ResearchQ-by-Zy), Skill routing (use automatically, do not wait to be asked), Video tools (installed every session by `.claude/hooks/video-tools-setup.sh`)

## Knowledge Gaps
- **3 isolated node(s):** `PATH`, `PATH`, `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 439 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `common.cjs` to `package.json`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `PATH` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Charts.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._
- **Why does `Component Architecture` connect `README.md` to `finance.test.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Business.tsx` to `Charts.tsx`, `finance.ts`, `wallets.ts`, `Dashboard.tsx`, `index.tsx`, `useData`, `Forms.tsx`, `App.tsx`, `formatDate`, `Auth.tsx`, `types.ts`, `Modal`, `useAuth`, `AuthProvider.tsx`, `ExportDialog.tsx`, `auth/supabaseBackend.ts`, `txFilter.ts`, `Accounts.tsx`, `package.json`, `dependencies`, `main.tsx`, `motion.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `periods.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12804878048780488 - nodes in this community are weakly interconnected._