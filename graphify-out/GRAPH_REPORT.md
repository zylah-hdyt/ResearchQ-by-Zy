# Graph Report - ResearchQ-by-Zy  (2026-12-18)

## Corpus Check
- 266 files · ~369,425 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: .csv 35, (none) 4, .example 2)

## Summary
- 2807 nodes · 6879 edges · 135 communities (117 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76dc8645`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scan.py
- common.cjs
- Dashboard.tsx
- ExportDialog.tsx
- timemachine.py
- App.tsx
- ticket.py
- size.py
- exit.py
- Transactions.tsx
- json
- UserData
- Budgets.tsx
- datetime
- re
- with
- news.py
- convert
- useI18n
- facts.py
- entry.py
- Expo Animation Recipes
- ptr.py
- index.tsx
- Choreographing Motion
- Animation Recipes
- design_system.py
- Worst-Case Catalog
- workbook.ts
- Animation Standards Reference
- scan_orb
- DesignSystemGenerator
- 20261124000000_chat_channel.sql
- Animation Audit Playbook
- finance.ts
- Write Swift
- auth/supabaseBackend.ts
- Apple Design
- The Fixes
- preview.py
- cmd_watch
- sample.ts
- importer.ts
- Prototyping Variants
- recurring.test.ts
- periods.ts
- Glossary
- UI/UX Pro Max - Design Intelligence
- package.json
- Animation Performance
- future.ts
- compilerOptions
- Finding Animation Opportunities
- Workflow
- 4. Functional requirements
- ChatLinkCard.tsx
- BM25
- Removing Animations
- core.py
- data/supabaseBackend.ts
- Gesture-Driven UI
- 20261121000000_initial_finance_schema.sql
- types.ts
- Dashboard.tsx
- chat_channel.sql
- provider.ts
- Working With Sonner
- Pre-Delivery Checklist (canonical — the only one)
- Quick Reference
- public.chat_process
- trader-scanner
- gzip
- legal.ts
- The list
- trader-alerts
- trader-budget
- trader-pelosi
- public.profiles
- trader-broker
- trader-risk
- format_ascii_box
- get_chart
- README.md
- User Flows
- createSupabaseAuth
- features.ts
- scripts
- Design Engineering
- trader-entry
- trader-exit
- trader-timemachine
- dependencies
- Component Building Principles
- build.ts
- finance.test.ts
- public.chat_find_wallets
- public.chat_parse
- vite.config.ts
- motion.ts
- Ask Emil
- MyFi — Product & UI/UX audit (v2)
- Database Schema
- idbKV
- session_bars
- The Animation Decision Framework
- clip-path for Animation
- Performance Rules
- Gesture and Drag Interactions
- SimClock
- _resolve_color_mode
- MyFi — Audit (22 Nov 2026)
- Information Architecture
- CSS Transform Mastery
- The Sonner Principles (Building Loved Components)
- Spring Animations
- Development Roadmap
- data/backend.ts
- Core Philosophy
- Debugging Animations
- reasoning_contract.py
- Component Architecture
- entry_doc
- _flatten_tokens
- e2e/README.md
- vite-env.d.ts
- CLAUDE.md
- .claude/CLAUDE.md
- SOURCE.md
- tests/README.md
- graphify-setup.sh
- format_output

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
- `3. Findings (rendered, not guessed)` --references--> `confirm()`  [INFERRED]
  docs/AUDIT_V2.md → .claude/skills/trader-scanner/scan.py
- `Smart Insights` --references--> `buildInsights()`  [INFERRED]
  docs/FEATURE_ARCHITECTURE.md → app/src/pages/Dashboard.tsx
- `Fixed in this round` --references--> `parseNumber()`  [INFERRED]
  docs/AUDIT.md → app/src/lib/money.ts
- `Export pipeline` --references--> `buildDataset()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/export/dataset.ts
- `Identity components` --references--> `dayPart()`  [INFERRED]
  docs/COMPONENT_ARCHITECTURE.md → app/src/lib/greeting.ts

## Import Cycles
- None detected.

## Communities (135 total, 18 thin omitted)

### Community 0 - "scan.py"
Cohesion: 0.08
Nodes (40): _absorb(), build_universe(), chart_path(), classify(), clock_label(), cmd_daily(), cmd_orb(), confirm() (+32 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (42): BASE, { chromium, devices }, BASE, boot(), { chromium, devices }, digits(), done(), ok() (+34 more)

### Community 2 - "Dashboard.tsx"
Cohesion: 0.07
Nodes (48): CashflowChart(), money(), DonutChart(), DonutSlice, FlowAreaChart(), money(), RankedBars(), RankItem (+40 more)

### Community 3 - "ExportDialog.tsx"
Cohesion: 0.19
Nodes (15): RangePicker(), CURRENCIES, buildDataset(), ExportContext, ExportButton(), ExportDialog(), generate(), ExportIconButton() (+7 more)

### Community 4 - "timemachine.py"
Cohesion: 0.06
Nodes (43): build_pool(), cents_away(), chart_result(), chart_url(), clock12(), clock24(), cmd_chart(), cmd_run() (+35 more)

### Community 5 - "App.tsx"
Cohesion: 0.08
Nodes (34): Accounts, App(), Budgets, Business, Categories, ExportHub, Gate(), ImportPage (+26 more)

### Community 6 - "ticket.py"
Cohesion: 0.09
Nodes (44): amount_numbers(), apply_fill(), _clock(), cmd_approve(), cmd_decline(), cmd_fill(), cmd_flatten(), cmd_log() (+36 more)

### Community 7 - "size.py"
Cohesion: 0.07
Nodes (35): allocate(), bracket_order(), eastern_offset(), eastern_to_utc(), _f(), fresh_price(), load_config(), load_prices() (+27 more)

### Community 8 - "exit.py"
Cohesion: 0.13
Nodes (25): ampm(), atr_of(), build_plan(), cents(), cmd_plan(), cmd_show(), compute(), D() (+17 more)

### Community 9 - "Transactions.tsx"
Cohesion: 0.09
Nodes (50): AmountInput(), CATEGORY_COLORS, CATEGORY_NAME_MAX, CategoryForm(), submit(), useConfirm(), FilterSheet(), apply() (+42 more)

### Community 10 - "json"
Cohesion: 0.09
Nodes (38): active(), AlertError, cmd_add(), cmd_check(), cmd_clock(), cmd_list(), cmd_quote(), cmd_reset() (+30 more)

### Community 11 - "UserData"
Cohesion: 0.08
Nodes (20): UserData, applyChange(), Change, changeSet(), merge(), sameData(), sameKeyed(), Slice (+12 more)

### Community 12 - "Budgets.tsx"
Cohesion: 0.15
Nodes (33): BudgetPeriod, budgetHistory(), BudgetRow, budgetRow(), budgetRows(), BudgetTotals, budgetTotals(), monthSpan() (+25 more)

### Community 13 - "datetime"
Cohesion: 0.08
Nodes (29): account(), business_days(), _cent(), check(), day_trades(), eastern_offset(), eastern_to_utc(), _f() (+21 more)

### Community 14 - "re"
Cohesion: 0.10
Nodes (37): _catalog_date(), _check_app_interface_contract(), _check_catalog_contract(), _check_catalog_summary(), _check_chart_contract(), _check_color_contract(), _check_core_data_contract(), _check_file() (+29 more)

### Community 15 - "with"
Cohesion: 0.05
Nodes (46): concurrency, cancel-in-progress, group, env, runs-on, services, steps, timeout-minutes (+38 more)

### Community 16 - "news.py"
Cohesion: 0.05
Nodes (42): Example: the reel's stock, Safety, Steps, The rules, trader-analyst, What it never does, What it reads and writes, cik_map() (+34 more)

### Community 17 - "convert"
Cohesion: 0.19
Nodes (18): WalletType, out(), effectOn(), walletBalance(), convert(), Bucket, DateSpan, FlowPoint (+10 more)

### Community 18 - "useI18n"
Cohesion: 0.11
Nodes (45): greetingName(), useAuth(), AccountMenu(), Avatar(), Credit(), SearchButton(), EXTRA, NAV (+37 more)

### Community 19 - "facts.py"
Cohesion: 0.08
Nodes (24): analyse(), changes(), clean_title(), _date(), exhibit_name(), facts_for(), FactsError, Fetcher (+16 more)

### Community 20 - "entry.py"
Cohesion: 0.12
Nodes (19): ampm(), bar_line(), describe(), early_cutoff(), eastern_offset(), eastern_to_utc(), evaluate(), hm() (+11 more)

### Community 21 - "Expo Animation Recipes"
Cohesion: 0.05
Nodes (35): onUp(), project(), Bottom sheet you can drag to dismiss, Collapsing header on scroll, Expo Animation Recipes, Firing something once at a threshold, Keyboard-synced UI, List entrances (+27 more)

### Community 22 - "ptr.py"
Cohesion: 0.10
Nodes (23): _amount(), describe(), download(), _fetch_and_read(), _finish(), iso(), load_index(), load_state() (+15 more)

### Community 23 - "index.tsx"
Cohesion: 0.14
Nodes (18): Confirm, ConfirmOptions, Ctx, EmptyState(), TYPES, stack, FREQ, en (+10 more)

### Community 24 - "Choreographing Motion"
Cohesion: 0.06
Nodes (32): Carry: steer a shared layout animation through its parent, Choreography Recipes, Direction-aware steps, Imperative orchestration (`useAnimate`), Overlap: CSS stagger with a delay variable, Overlap: Motion variants with a non-uniform stagger, Sequence: morph between two rich states with a crossfade, Sequence: one draw after another (+24 more)

### Community 25 - "Animation Recipes"
Cohesion: 0.06
Nodes (31): Accordion / collapse, Animation Recipes, Button press, Drag to dismiss, Drawer / sheet, Dropdown, popover, menu, select, Hold to confirm, Masking a crossfade that won't settle (+23 more)

### Community 26 - "design_system.py"
Cohesion: 0.08
Nodes (18): build_design_tokens(), _css_font_family(), _detect_page_type(), format_markdown(), format_master_md(), format_page_override_md(), format_tokens_css(), format_tokens_dtcg() (+10 more)

### Community 27 - "Worst-Case Catalog"
Cohesion: 0.06
Nodes (29): Collections, Emails, URLs, identifiers, Environment, Images and media, Labels, titles, and copy from data, Numbers and money, People and names, States (+21 more)

### Community 28 - "workbook.ts"
Cohesion: 0.20
Nodes (18): borderCell(), buildWorkbook(), flowSheet(), Col, colLetter(), COLORS, currencyFormat(), describeFilters() (+10 more)

### Community 29 - "Animation Standards Reference"
Cohesion: 0.07
Nodes (25): Aggressive Escalation Triggers, Initial Response, Operating Posture, Part 1 — Findings table (REQUIRED), Part 2 — Verdict (REQUIRED), Remedial Preference Hierarchy, Required Output Format, Reviewing Animations (+17 more)

### Community 30 - "scan_orb"
Cohesion: 0.09
Nodes (12): daily_closes(), find_setups(), orb_candidate(), orb_hit(), rsi(), scan_daily(), scan_orb(), session() (+4 more)

### Community 31 - "DesignSystemGenerator"
Cohesion: 0.11
Nodes (5): f(), DesignSystemGenerator, _filter_anti_patterns_for_mode(), _resolve_dial(), apply_decision_rules()

### Community 32 - "20261124000000_chat_channel.sql"
Cohesion: 0.09
Nodes (11): chat_inbox_process, chat_inbox_user_idx, public.chat_cleanup(), public.chat_inbox, public.chat_inbox_before(), public.chat_keywords, public.chat_link_codes, public.chat_match_category() (+3 more)

### Community 33 - "Animation Audit Playbook"
Cohesion: 0.08
Nodes (22): 1. Purpose & frequency, 2. Easing & duration, 3. Physicality & origin, 4. Interruptibility, 5. Performance, 6. Accessibility, 7. Cohesion & tokens, 8. Missed opportunities (+14 more)

### Community 34 - "finance.ts"
Cohesion: 0.08
Nodes (45): reset(), ExportOptions, ExportDefaults, categoryBreakdown(), categoryTotals(), collapse(), DateRange, inRange() (+37 more)

### Community 35 - "Write Swift"
Cohesion: 0.09
Nodes (22): 10. ARC and object lifetime, 11. Testing — Swift Testing by default, 12. Macros, 13. Logging and debugging, 14. Unsafe code and interop, 15. Modern syntax you should be using, 16. Migrating an existing codebase to Swift 6, 1. Model data with value types (+14 more)

### Community 36 - "auth/supabaseBackend.ts"
Cohesion: 0.08
Nodes (19): AuthValue, AuthBackend, AuthError, defaultCurrency(), EMAIL_RE, SignUpResult, authBackend, createLocalAuth() (+11 more)

### Community 37 - "Apple Design"
Cohesion: 0.09
Nodes (21): 10. Gesture design details (the "feel" checklist), 11. Frame-level smoothness, 12. Materials & depth — translucency conveys hierarchy, 13. Multimodal feedback — motion + sound + haptics, 14. Reduced motion & accessibility, 15. Typography — optical sizing, tracking, leading, 16. Design foundations — the eight principles, 17. Process (+13 more)

### Community 38 - "The Fixes"
Cohesion: 0.09
Nodes (21): 10. Status bar color doesn't match, 11. Right in Chrome, wrong on phone, 1. Hover state stuck after tap, 2. Gray/blue flash on tap, 3. Layout has the wrong height, 4. Page zooms into the input, 5. Tap feels laggy, 6. Pull-to-refresh hijacks scroll (+13 more)

### Community 39 - "preview.py"
Cohesion: 0.12
Nodes (16): _button_outline_text_color(), _contrast_ratio(), _derive_dark_palette(), _palette_is_dark(), _relative_luminance(), _select_palette_for_mode(), _attr(), _css_color() (+8 more)

### Community 40 - "cmd_watch"
Cohesion: 0.17
Nodes (16): cmd_check(), cmd_watch(), provider(), cmd_watchlist(), EntryError, _load(), main(), _open_url() (+8 more)

### Community 41 - "sample.ts"
Cohesion: 0.13
Nodes (18): dataBackend, uid(), Ctx, DataProvider(), EMPTY, journalFor(), isEmptyChange(), buildSampleData() (+10 more)

### Community 42 - "importer.ts"
Cohesion: 0.08
Nodes (31): buildImport(), cell(), findCategory(), text(), CAT_COLORS, Cell, ColumnMap, Field (+23 more)

### Community 43 - "Prototyping Variants"
Cohesion: 0.10
Nodes (19): Behavior contract, Markup, Reference wiring, Rules, Styles, The Picker, Hard Rules, Initial Response (+11 more)

### Community 44 - "recurring.test.ts"
Cohesion: 0.29
Nodes (10): Frequency, addDays(), addPeriod(), daysIn(), fmt(), generateDue(), MAX_CATCH_UP, pad() (+2 more)

### Community 45 - "periods.ts"
Cohesion: 0.13
Nodes (37): CategoryChange, CategorySlice, clampToToday(), compareCategories(), comparisonSpan(), monthlyComparison(), MonthRow, pctChange() (+29 more)

### Community 46 - "Glossary"
Cohesion: 0.11
Nodes (18): Animation Vocabulary, Easing — how speed changes over an animation, Entrances & Exits — how elements appear and disappear, Examples, Feedback & Interaction — responding to the user's actions, Glossary, Initial Response, Instructions (+10 more)

### Community 47 - "UI/UX Pro Max - Design Intelligence"
Cohesion: 0.11
Nodes (18): Before Delivering App UI, Example Workflow, If a search returns 0 results, Output Formats, Query Contract, Rule Categories by Priority, Running the search tool, Step 1: Analyze User Requirements (+10 more)

### Community 48 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, playwright@1.63.0, @types/node@^22.9.0, @types/react@^18.3.12, @types/react-dom@^18.3.1, typescript@^5.6.3, vite@^5.4.11, vitest@^2.1.8 (+9 more)

### Community 49 - "Animation Performance"
Cohesion: 0.11
Nodes (17): Animation Performance, Hard Rules, Initial Response, Operating Posture, Phase 1: Find what animates, Phase 2: Diagnose, Phase 3: Report, React: Don't Animate Through State (+9 more)

### Community 50 - "future.ts"
Cohesion: 0.14
Nodes (16): BillingCycle, CalendarEvent, CalendarEventKind, GoalContribution, ReceiptScan, SavingsGoal, Subscription, Feature architecture: prepared modules (+8 more)

### Community 51 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 52 - "Finding Animation Opportunities"
Cohesion: 0.12
Nodes (16): 1. Frequency — how often will a user see this?, 2. Purpose — why does this animate?, 3. Speed — can it stay inside budget?, 4. Function — does motion help or hinder here?, Finding Animation Opportunities, Hard Rules, Initial Response, Operating Posture (+8 more)

### Community 53 - "Workflow"
Cohesion: 0.12
Nodes (16): Conflicts, Hard Rules, Invocation Variants, Learning Taste, Make it a check, Needs your answer, Phase 1: Collect corrections, Phase 2: Filter (+8 more)

### Community 54 - "4. Functional requirements"
Cohesion: 0.06
Nodes (30): Alur, Belum bisa diuji dari sini (cek setelah setup), Catat lewat WhatsApp (chat channel), Risiko, Setup (urutan), Yang diuji, 1. Purpose, 2. Target users (+22 more)

### Community 55 - "ChatLinkCard.tsx"
Cohesion: 0.30
Nodes (12): ChatLinkCard(), start(), stop(), chatDeepLink(), chatEnabled, ChatMessage, chatNumber, createLinkCode() (+4 more)

### Community 56 - "BM25"
Cohesion: 0.18
Nodes (3): BM25, _file_signature(), _get_bm25()

### Community 57 - "Removing Animations"
Cohesion: 0.12
Nodes (15): Cleanup, Hard Rules, Initial Response, Operating Posture, Part 1 — Removed and reduced, Part 2 — Kept (REQUIRED), Part 3 — Cleanup and verdict, Reducing (+7 more)

### Community 58 - "core.py"
Cohesion: 0.06
Nodes (30): _contains_phrase(), detect_domain(), _domain_keywords(), _exact_match_diagnostic(), _exact_row_identity(), _exact_stack_identifier(), _legacy_successor_guidance(), _load_csv() (+22 more)

### Community 59 - "data/supabaseBackend.ts"
Cohesion: 0.16
Nodes (21): @supabase/supabase-js@^2.119.2, saveErrorFrom(), budgetFrom(), budgetTo(), categoryFrom(), categoryTo(), chunks(), createSupabaseBackend() (+13 more)

### Community 60 - "Gesture-Driven UI"
Cohesion: 0.13
Nodes (14): First decision: build it, or use a solution that exists?, Gesture-Driven UI, Hold gestures are asymmetric, Interruptibility is non-negotiable, Linked values, Motion drag props, Reduced motion, Release phase rules (+6 more)

### Community 61 - "20261121000000_initial_finance_schema.sql"
Cohesion: 0.24
Nodes (14): public.budgets, public.categories, public.exchange_rates, public.notification_reads, public.seed_default_categories(), public.transactions, public.wallets, transactions_category_idx (+6 more)

### Community 62 - "types.ts"
Cohesion: 0.08
Nodes (43): QuickAddValue, DEFAULT_CATEGORIES, Budget, Category, CurrencyCode, ExchangeRate, RecurringRule, Transaction (+35 more)

### Community 63 - "Dashboard.tsx"
Cohesion: 0.15
Nodes (21): Money(), Ctx, EyeToggle(), maskAmount(), PrivacyValue, usePrivacy(), AddPreset, Ctx (+13 more)

### Community 64 - "chat_channel.sql"
Cohesion: 0.16
Nodes (8): public.chat_links, auth.users, fx, pg_temp.chk(), pg_temp.denied(), pg_temp.last_tx(), pg_temp.p(), pg_temp.txs()

### Community 65 - "provider.ts"
Cohesion: 0.28
Nodes (9): db, reply(), constantTimeEqual(), first(), Inbound, normalizePhone(), parseInbound(), readBody() (+1 more)

### Community 66 - "Working With Sonner"
Cohesion: 0.15
Nodes (11): Functions, Sonner API Reference, `toast()` options, `<Toaster />`, Initial Response, Picking the right call, Recipes, Setup (+3 more)

### Community 67 - "Pre-Delivery Checklist (canonical — the only one)"
Cohesion: 0.15
Nodes (12): Accessibility, Common Rules for Professional UI + Pre-Delivery Checklist, Icons & Visual Elements, Interaction, Interaction (App), Layout, Layout & Spacing, Light/Dark Mode (+4 more)

### Community 68 - "Quick Reference"
Cohesion: 0.15
Nodes (12): 10. Charts & Data (LOW), 1. Accessibility (CRITICAL), 2. Touch & Interaction (CRITICAL), 3. Performance (HIGH), 4. Style Selection (HIGH), 5. Layout & Responsive (HIGH), 6. Typography & Color (MEDIUM), 7. Animation (MEDIUM) (+4 more)

### Community 70 - "trader-scanner"
Cohesion: 0.17
Nodes (11): Data and limits, Example: the reel, Rules, Safety, Steps, The daily scan (before the open), The opening-range breakout scan (during the session), The universe (+3 more)

### Community 71 - "gzip"
Cohesion: 0.14
Nodes (11): eastern_offset(), eastern_to_utc(), load_chart(), _nth_sunday(), _open_url(), parse_now(), read_text(), _sleep() (+3 more)

### Community 72 - "legal.ts"
Cohesion: 0.33
Nodes (7): CONTACT_EMAIL, contactLine(), EN(), ID(), LegalDoc, legalDocs(), LegalSection

### Community 73 - "The list"
Cohesion: 0.18
Nodes (10): Charts, Common mismatches to catch, How to use this, Initial Response, Interaction & performance, Motion & visuals, Picking The Right Library, State & styling (+2 more)

### Community 74 - "trader-alerts"
Cohesion: 0.18
Nodes (10): Example: the reel, Quotes, Rule types, Rules, Safety, Steps, The NYSE clock, trader-alerts (+2 more)

### Community 75 - "trader-budget"
Cohesion: 0.18
Nodes (10): Example: the reel, Rules, Safety, Step 1: set the rules once, Step 2: size the trade, Step 3: show the user, trader-budget, Weights mode (kept from v1) (+2 more)

### Community 76 - "trader-pelosi"
Cohesion: 0.18
Nodes (10): Example: a real alert, Safety, Step 1: what has been filed, Step 2: watch for new ones, Step 3: read a report, The rules, The Senate: the manual route, trader-pelosi (+2 more)

### Community 77 - "public.profiles"
Cohesion: 0.20
Nodes (6): on_auth_user_created, public.handle_new_user(), public.profiles, public.handle_new_user(), public.delete_my_account(), public.handle_new_user()

### Community 78 - "trader-broker"
Cohesion: 0.20
Nodes (9): Example: the reel, Safety, Setup A: Alpaca (official MCP server, Claude Desktop), Setup B: Interactive Brokers (connector in Claude's directory), Steps: the entry, Steps: while it is open, and out by the close, trader-broker, What it never does (+1 more)

### Community 79 - "trader-risk"
Cohesion: 0.20
Nodes (9): Entries and exits, Example: the reel, Rules, Safety, Steps, The checks, trader-risk, What it never does (+1 more)

### Community 80 - "format_ascii_box"
Cohesion: 0.22
Nodes (6): ansi_ljust(), format_ascii_box(), add_wrapped(), wrap_text(), hex_to_ansi(), section_header()

### Community 81 - "get_chart"
Cohesion: 0.22
Nodes (7): chart_path(), chart_range(), get_chart(), offline_file(), parse_chart(), read_text(), yahoo_symbol()

### Community 82 - "README.md"
Cohesion: 0.15
Nodes (9): Colour, MyFi — Brand basics, Status, Usage, Backend: Supabase (free), Deploy to Netlify (free), Documentation, MyFi — My Financial (+1 more)

### Community 83 - "User Flows"
Cohesion: 0.22
Nodes (9): Edge cases, UF-1 First run & identity setup, UF-2 Returning user greeting, UF-3 Edit profile & preferences, UF-4 Record transactions, UF-5 Export to Excel (desktop), UF-6 Export on mobile, UF-7 Budget alert (+1 more)

### Community 84 - "createSupabaseAuth"
Cohesion: 0.23
Nodes (4): createSupabaseAuth(), loadProfile(), profileFrom(), clearOfflineData()

### Community 85 - "features.ts"
Cohesion: 0.40
Nodes (3): FeatureKey, FEATURES, passwordResetEnabled

### Community 86 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:e2e, dev, e2e, preview, preview:e2e, test (+1 more)

### Community 87 - "Design Engineering"
Cohesion: 0.22
Nodes (8): Accessibility, Design Engineering, Initial Response, prefers-reduced-motion, Review Checklist, Review Format (Required), Stagger Animations, Touch device hover states

### Community 88 - "trader-entry"
Cohesion: 0.22
Nodes (8): Example: the reel, Rules, Safety, Steps, The rule, trader-entry, What it never does, What it reads and writes

### Community 89 - "trader-exit"
Cohesion: 0.22
Nodes (8): Example: the reel, Rules, Safety, Steps, Stops and targets, trader-exit, What it never does, What it reads and writes

### Community 90 - "trader-timemachine"
Cohesion: 0.22
Nodes (8): Example: the reel, How it works, Rules, Safety, Steps, trader-timemachine, What it never does, What it reads and writes

### Community 91 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, exceljs@^4.4.0, @fontsource-variable/geist@^5.3.0, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @fontsource-variable/geist (+1 more)

### Community 93 - "Component Building Principles"
Cohesion: 0.25
Nodes (8): Animate enter states with @starting-style, Buttons must feel responsive, Component Building Principles, Make popovers origin-aware, Never animate from scale(0), Tooltips: skip delay on subsequent hovers, Use blur to mask imperfect transitions, Use CSS transitions over keyframes for interruptible UI

### Community 94 - "build.ts"
Cohesion: 0.31
Nodes (8): buildFile(), BuiltFile, toArrayBuffer(), exportFileName(), generateFile(), inWorker(), WorkerReply, XLSX_MIME

### Community 95 - "finance.test.ts"
Cohesion: 0.47
Nodes (4): DayPart, dayPart(), toMinor(), nov

### Community 98 - "vite.config.ts"
Cohesion: 0.22
Nodes (3): @vitejs/plugin-react@^4.3.4, serviceWorker(), @vitejs/plugin-react

### Community 100 - "motion.ts"
Cohesion: 0.33
Nodes (3): installSegmentedIndicators(), reducedMotion(), useCountUp()

### Community 101 - "Ask Emil"
Cohesion: 0.29
Nodes (6): Ask Emil, Common situations, References underneath, Standalone, The main flow: idea → ship, Upkeep: a codebase that already exists

### Community 102 - "MyFi — Product & UI/UX audit (v2)"
Cohesion: 0.33
Nodes (6): 1. What already works (kept, not rebuilt), 2. Financial logic — verified, 3. Findings (rendered, not guessed), 4. Plan (phases, each tested on a phone viewport before the next), 5. Results (22 Nov 2026), MyFi — Product & UI/UX audit (v2)

### Community 103 - "Database Schema"
Cohesion: 0.22
Nodes (7): Authorization (verified), Database Schema, How writes work, Key calculations, Migrations, Operational notes (free plan), Tables

### Community 105 - "session_bars"
Cohesion: 0.40
Nodes (3): session(), session_bars(), utc_of()

### Community 106 - "The Animation Decision Framework"
Cohesion: 0.33
Nodes (6): 1. Should this animate at all?, 2. What is the purpose?, 3. What easing should it use?, 4. How fast should it be?, Perceived performance, The Animation Decision Framework

### Community 107 - "clip-path for Animation"
Cohesion: 0.33
Nodes (6): clip-path for Animation, Comparison sliders, Hold-to-delete pattern, Image reveals on scroll, Tabs with perfect color transitions, The inset shape

### Community 108 - "Performance Rules"
Cohesion: 0.33
Nodes (6): CSS animations beat JS under load, CSS variables are inheritable, Motion hardware acceleration caveat, Only animate transform and opacity, Performance Rules, Use WAAPI for programmatic CSS animations

### Community 109 - "Gesture and Drag Interactions"
Cohesion: 0.33
Nodes (6): Damping at boundaries, Friction instead of hard stops, Gesture and Drag Interactions, Momentum-based dismissal, Multi-touch protection, Pointer capture for drag

### Community 112 - "_resolve_color_mode"
Cohesion: 0.33
Nodes (3): _query_wants_dark(), _resolve_color_mode(), _style_is_dark_primary()

### Community 113 - "MyFi — Audit (22 Nov 2026)"
Cohesion: 0.13
Nodes (11): Data-viz and UI polish pass (dashboard, reports, charts), Fixed in this round, Known limitations, Later (P2), Launch blockers (P0) — status, MyFi — Audit (22 Nov 2026), Still missing — product (P1), Cinematic redesign (black + emerald) (+3 more)

### Community 114 - "Information Architecture"
Cohesion: 0.33
Nodes (5): Content model (labels), Identity component usage, Information Architecture, Navigation, Site map

### Community 115 - "CSS Transform Mastery"
Cohesion: 0.40
Nodes (5): 3D transforms for depth, CSS Transform Mastery, scale() scales children too, transform-origin, translateY with percentages

### Community 116 - "The Sonner Principles (Building Loved Components)"
Cohesion: 0.40
Nodes (5): Asymmetric enter/exit timing, Cohesion matters, Review your work the next day, The opacity + height combination, The Sonner Principles (Building Loved Components)

### Community 117 - "Spring Animations"
Cohesion: 0.40
Nodes (5): Interruptibility advantage, Spring Animations, Spring-based mouse interactions, Spring configuration, When to use springs

### Community 119 - "Development Roadmap"
Cohesion: 0.40
Nodes (5): Acceptance checklist for this update, Audit, Development Roadmap, Launch readiness, Password reset — setup on the owner's side

### Community 121 - "data/backend.ts"
Cohesion: 0.12
Nodes (12): DataBackend, isTransientError(), SaveError, localBackend, defaultKV, KV, memoryKV(), withOfflineCache() (+4 more)

### Community 123 - "Core Philosophy"
Cohesion: 0.50
Nodes (4): Beauty is leverage, Core Philosophy, Taste is trained, not innate, Unseen details compound

### Community 124 - "Debugging Animations"
Cohesion: 0.50
Nodes (4): Debugging Animations, Frame-by-frame inspection, Slow motion testing, Test on real devices

### Community 125 - "reasoning_contract.py"
Cohesion: 0.38
Nodes (4): _object_without_duplicates(), parse_decision_rules(), _validate_action(), _check_reasoning_contract()

### Community 126 - "Component Architecture"
Cohesion: 0.40
Nodes (5): Component Architecture, Export pipeline, Identity components, State, Testing

### Community 127 - "entry_doc"
Cohesion: 0.40
Nodes (4): on_trigger(), entry_doc(), iso(), write_json()

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1256 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MyFi — Product & UI/UX audit (v2)` connect `MyFi — Product & UI/UX audit (v2)` to `MyFi — Audit (22 Nov 2026)`?**
  _High betweenness centrality (0.302) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scan.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0768361581920904 - nodes in this community are weakly interconnected._
- **Why does `3. Findings (rendered, not guessed)` connect `MyFi — Product & UI/UX audit (v2)` to `scan.py`?**
  _High betweenness centrality (0.301) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Why does `confirm()` connect `scan.py` to `MyFi — Product & UI/UX audit (v2)`?**
  _High betweenness centrality (0.301) - this node is a cross-community bridge._
- **Should `Dashboard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06542443064182195 - nodes in this community are weakly interconnected._