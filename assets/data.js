window.SA3AR = {
 "acts": [
  {
   "id": "A",
   "name": "Initiation & idea selection (7 ideas, weighted score)",
   "owner": "MR, MH",
   "preds": [],
   "O": 3,
   "M": 5,
   "P": 7,
   "E": 5,
   "sd": 0.67,
   "ES": 0,
   "EF": 5,
   "LS": 0,
   "LF": 5,
   "slack": 0,
   "crit": true,
   "ps": "2026-10-28",
   "pf": "2026-11-01",
   "as_": "2026-10-28",
   "af": "2026-11-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Repo created 28 Oct (583dde6); 7-idea weighted score in deck slide 7",
   "est": true,
   "slip": 1,
   "planH": 34,
   "actH": 31
  },
  {
   "id": "B",
   "name": "Customer discovery & research (studies, market)",
   "owner": "AS, MH",
   "preds": [
    "A"
   ],
   "O": 4,
   "M": 5,
   "P": 12,
   "E": 6,
   "sd": 1.33,
   "ES": 5,
   "EF": 11,
   "LS": 5,
   "LF": 11,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-02",
   "pf": "2026-11-07",
   "as_": "2026-11-02",
   "af": "2026-11-10",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Studies + market slides 4–5 of Phase 1 deck",
   "est": true,
   "slip": 3,
   "planH": 27,
   "actH": 31
  },
  {
   "id": "C",
   "name": "Phase 1 brief, business case & pitch deck",
   "owner": "MR, MH, AS",
   "preds": [
    "B"
   ],
   "O": 3,
   "M": 4,
   "P": 5,
   "E": 4,
   "sd": 0.33,
   "ES": 11,
   "EF": 15,
   "LS": 11,
   "LF": 15,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-08",
   "pf": "2026-11-11",
   "as_": "2026-11-06",
   "af": "2026-11-12",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Deck DOC-20261111 uploaded 12 Nov (6b2af39)",
   "est": false,
   "slip": 1,
   "planH": 27,
   "actH": 36
  },
  {
   "id": "D",
   "name": "Requirements: MVP list, user journey, wireframes",
   "owner": "OA, MH",
   "preds": [
    "B"
   ],
   "O": 2,
   "M": 3,
   "P": 4,
   "E": 3,
   "sd": 0.33,
   "ES": 11,
   "EF": 14,
   "LS": 12,
   "LF": 15,
   "slack": 1,
   "crit": false,
   "ps": "2026-11-08",
   "pf": "2026-11-10",
   "as_": "2026-11-06",
   "af": "2026-11-12",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "MVP list, journey, 4 screens: deck slides 12–14",
   "est": false,
   "slip": 2,
   "planH": 14,
   "actH": 24
  },
  {
   "id": "E",
   "name": "Price & fee engine (core.dart)",
   "owner": "MR",
   "preds": [
    "C",
    "D"
   ],
   "O": 5,
   "M": 7,
   "P": 15,
   "E": 8,
   "sd": 1.67,
   "ES": 15,
   "EF": 23,
   "LS": 15,
   "LF": 23,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-12",
   "pf": "2026-11-19",
   "as_": "2026-11-09",
   "af": "2026-12-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "core.dart 9 Nov (35d2572) → rewrite 30 Nov (fcb518b) → engine/ 2 Dec (a99538e)",
   "est": false,
   "slip": 13,
   "planH": 55,
   "actH": 49
  },
  {
   "id": "F",
   "name": "Live store fetching (live.dart)",
   "owner": "MR",
   "preds": [
    "C",
    "D"
   ],
   "O": 8,
   "M": 11,
   "P": 20,
   "E": 12,
   "sd": 2.0,
   "ES": 15,
   "EF": 27,
   "LS": 21,
   "LF": 33,
   "slack": 6,
   "crit": false,
   "ps": "2026-11-12",
   "pf": "2026-11-23",
   "as_": "2026-11-09",
   "af": "2026-12-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "live.dart 9 Nov → 30 Nov (80471b9) → engine/live.dart 2 Dec (a99538e)",
   "est": false,
   "slip": 9,
   "planH": 82,
   "actH": 49
  },
  {
   "id": "G",
   "name": "Backend & auth (Supabase/Firebase, Google Sign-In)",
   "owner": "MR",
   "preds": [
    "C",
    "D"
   ],
   "O": 4,
   "M": 6,
   "P": 14,
   "E": 7,
   "sd": 1.67,
   "ES": 15,
   "EF": 22,
   "LS": 26,
   "LF": 33,
   "slack": 11,
   "crit": false,
   "ps": "2026-11-12",
   "pf": "2026-11-18",
   "as_": "2026-12-01",
   "af": "2026-12-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Firebase on 2 Dec (a99538e), replaced by Supabase on 8 Dec: per-user tables with row-level security (494d8a5), cloud sync (00be2b6)",
   "est": false,
   "slip": 14,
   "planH": 32,
   "actH": 7
  },
  {
   "id": "H",
   "name": "Flutter screens, widgets, theme, AR/EN",
   "owner": "OA, AS, YN, MH",
   "preds": [
    "E"
   ],
   "O": 7,
   "M": 9,
   "P": 17,
   "E": 10,
   "sd": 1.67,
   "ES": 23,
   "EF": 33,
   "LS": 23,
   "LF": 33,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-20",
   "pf": "2026-11-29",
   "as_": "2026-11-09",
   "af": "2026-12-03",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "UI in main.dart 9 Nov; core/ 2 Dec (3782af1); screens/ + widgets/ 3 Dec (76f5f8a, e18f40e, 6048c32)",
   "est": false,
   "slip": 4,
   "planH": 91,
   "actH": 60
  },
  {
   "id": "J",
   "name": "Alerts, watchlist & price history",
   "owner": "MH, MR, OA",
   "preds": [
    "G",
    "H"
   ],
   "O": 3,
   "M": 6,
   "P": 9,
   "E": 6,
   "sd": 1.0,
   "ES": 33,
   "EF": 39,
   "LS": 33,
   "LF": 39,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-30",
   "pf": "2026-12-05",
   "as_": "2026-11-09",
   "af": "2026-12-03",
   "fs": null,
   "ff": null,
   "state": "done*",
   "ev": "Alert screen 9 Nov; watchlist + history on Firestore 2 Dec, Supabase 8 Dec; alerts_screen 3 Dec. Push not built",
   "est": false,
   "slip": -2,
   "planH": 41,
   "actH": 32
  },
  {
   "id": "K",
   "name": "AI feature",
   "owner": "MH, OA, MR",
   "preds": [
    "F"
   ],
   "O": 4,
   "M": 5,
   "P": 12,
   "E": 6,
   "sd": 1.33,
   "ES": 27,
   "EF": 33,
   "LS": 33,
   "LF": 39,
   "slack": 6,
   "crit": false,
   "ps": "2026-11-24",
   "pf": "2026-11-29",
   "as_": "2026-12-05",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Sa3ar AI on 8 Dec: Supabase Edge Function to Gemini (494d8a5), AI client + tools (00be2b6), assistant chat (b023ea2)",
   "est": false,
   "slip": 9,
   "planH": 27,
   "actH": null
  },
  {
   "id": "L",
   "name": "Camera & GPS features",
   "owner": "OA, AS",
   "preds": [
    "H"
   ],
   "O": 3,
   "M": 4,
   "P": 11,
   "E": 5,
   "sd": 1.33,
   "ES": 33,
   "EF": 38,
   "LS": 34,
   "LF": 39,
   "slack": 1,
   "crit": false,
   "ps": "2026-11-30",
   "pf": "2026-12-04",
   "as_": "2026-12-08",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Camera scanner screen (b023ea2); GPS location, delivery locator and closest store (c22514c), all 8 Dec",
   "est": false,
   "slip": 4,
   "planH": 23,
   "actH": null
  },
  {
   "id": "M",
   "name": "Integration & testing (unit + widget)",
   "owner": "YN, MR",
   "preds": [
    "J",
    "K",
    "L"
   ],
   "O": 5,
   "M": 6,
   "P": 13,
   "E": 7,
   "sd": 1.33,
   "ES": 39,
   "EF": 46,
   "LS": 39,
   "LF": 46,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-06",
   "pf": "2026-12-12",
   "as_": "2026-11-09",
   "af": null,
   "fs": "2026-11-09",
   "ff": "2026-12-14",
   "state": "in progress",
   "ev": "101 test cases in 14 files, moved to test/ on 8 Dec (a4e412c); full run on two phones 11–14 Dec",
   "est": false,
   "slip": 2,
   "planH": 32,
   "actH": 22
  },
  {
   "id": "N",
   "name": "Customer acceptance test & fixes",
   "owner": "YN, MR",
   "preds": [
    "M"
   ],
   "O": 2,
   "M": 4,
   "P": 6,
   "E": 4,
   "sd": 0.67,
   "ES": 46,
   "EF": 50,
   "LS": 46,
   "LF": 50,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-13",
   "pf": "2026-12-16",
   "as_": null,
   "af": null,
   "fs": "2026-12-15",
   "ff": "2026-12-17",
   "state": "not started",
   "ev": "—",
   "est": false,
   "slip": 1,
   "planH": 27,
   "actH": 0
  },
  {
   "id": "O",
   "name": "Phase 2 docs & 10-min rehearsal",
   "owner": "MR, MH",
   "preds": [
    "N"
   ],
   "O": 3,
   "M": 4,
   "P": 5,
   "E": 4,
   "sd": 0.33,
   "ES": 50,
   "EF": 54,
   "LS": 50,
   "LF": 54,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-17",
   "pf": "2026-12-20",
   "as_": "2026-12-04",
   "af": null,
   "fs": "2026-12-04",
   "ff": "2026-12-20",
   "state": "in progress",
   "ev": "This MS3106_Deliverables folder",
   "est": false,
   "slip": 0,
   "planH": 28,
   "actH": 5
  }
 ],
 "crs": [
  {
   "id": "CR1",
   "name": "PC Builder + compatibility engine (unplanned)",
   "owner": "MR, OA",
   "s": "2026-12-01",
   "f": "2026-12-03",
   "state": "done",
   "ev": "engine/builder.dart 2 Dec (a99538e), screens/builder_screen.dart 3 Dec (76f5f8a), 25 builder tests"
  },
  {
   "id": "CR2",
   "name": "Migrate data layer Firebase → Supabase",
   "owner": "MH, MR",
   "s": "2026-12-05",
   "f": "2026-12-08",
   "state": "done",
   "ev": "Supabase tables + AI function (494d8a5), cloud sync (00be2b6), 8 Dec; Firebase removed from the app"
  }
 ],
 "ms": [
  {
   "id": "M1",
   "name": "Phase 1 pitch approved",
   "plan": "2026-11-12",
   "act": "2026-11-12",
   "fc": false
  },
  {
   "id": "M2",
   "name": "MVP feature-complete",
   "plan": "2026-12-06",
   "act": "2026-12-08",
   "fc": false
  },
  {
   "id": "M3",
   "name": "Week 12 presentation",
   "plan": "2026-12-21",
   "act": "2026-12-21",
   "fc": true
  }
 ],
 "members": [
  {
   "key": "MR",
   "name": "Mohamed Rabiea",
   "handle": "mohrabiea2252008-ctrl",
   "role": "Team Lead · architecture, engine, data",
   "commits": 42,
   "lines": 18887,
   "folders": [
    "engine",
    "data",
    "main"
   ],
   "hashes": [
    "35d2572",
    "fcb518b",
    "a99538e",
    "053aa81",
    "9379641",
    "494d8a5",
    "c3765ff"
   ],
   "built": "Architecture and the first price engine + search (9 Nov), engine rewrite (30 Nov), then lib/engine, lib/data and main.dart (2 Dec). Engine tests and fixtures. Then pubspec.yaml restored (4 Dec), and on 8 Dec the live-engine rework plus the Supabase backend: the AI Edge Function (Gemini) and per-user tables with row-level security.",
   "next": "Customer acceptance (N) and Phase 2 docs (O)"
  },
  {
   "key": "MH",
   "name": "Mahmoud Hawk",
   "handle": "mahmoudhawk59-byte",
   "role": "Product Lead · app core",
   "commits": 2,
   "lines": 2707,
   "folders": [
    "core"
   ],
   "hashes": [
    "3782af1",
    "00be2b6"
   ],
   "built": "App state, PC-build state, light/dark theme, Arabic/English strings and locale switch. On 8 Dec: the AI client and in-app AI tools, Supabase cloud sync and config.",
   "next": "Phase 2 docs & rehearsal (O)"
  },
  {
   "key": "OA",
   "name": "Omar Afifi",
   "handle": "anomaran2107-crypto",
   "role": "UI Developer · screens",
   "commits": 2,
   "lines": 4872,
   "folders": [
    "screens"
   ],
   "hashes": [
    "76f5f8a",
    "b023ea2"
   ],
   "built": "Search, PC Builder, Deals, Alerts and Login screens. On 8 Dec: the AI assistant chat and the camera scanner, plus reworked Search, Builder, Alerts, Login and Welcome.",
   "next": "Acceptance fixes (N)"
  },
  {
   "key": "YN",
   "name": "Youssef Naser",
   "alias": "Jo",
   "handle": "89i49b2jgb-tech",
   "role": "QA Lead · tests + 2 screens",
   "commits": 3,
   "lines": 5578,
   "folders": [
    "tests",
    "screens",
    "core",
    "widgets"
   ],
   "hashes": [
    "e18f40e",
    "4ef523c",
    "a4e412c"
   ],
   "built": "Welcome and Sources screens; app-state, builder, UI and widget test suites. On 8 Dec: tests moved to test/ and grown to 101 cases in 14 files, plus the theme and home-hero, 3D phone, aurora and portal widgets.",
   "next": "Full test run on two phones (M), acceptance test (N)"
  },
  {
   "key": "AS",
   "name": "Ahmed Shalkamy",
   "handle": "ahmed777-shal",
   "role": "Research · reusable widgets",
   "commits": 2,
   "lines": 3898,
   "folders": [
    "widgets",
    "core"
   ],
   "hashes": [
    "6048c32",
    "c22514c"
   ],
   "built": "Product card, product detail sheet, app scaffold, pill chips, theme menu, language toggle. On 8 Dec: GPS location, the delivery locator and closest-store widgets, the AI orb and the depth transition.",
   "next": "Acceptance fixes (N)"
  }
 ],
 "tree": [
  {
   "dir": "lib/core",
   "key": "core",
   "hash": "00be2b6",
   "owner": "MH",
   "files": [
    [
     "ai.dart",
     168
    ],
    [
     "ai_tools.dart",
     225
    ],
    [
     "app_state.dart",
     792
    ],
    [
     "build_state.dart",
     164
    ],
    [
     "cloud.dart",
     92
    ],
    [
     "config.dart",
     22
    ],
    [
     "locale_notifier.dart",
     6
    ],
    [
     "location.dart",
     162,
     "AS",
     "c22514c"
    ],
    [
     "share_build.dart",
     62,
     "AS",
     "c22514c"
    ],
    [
     "strings.dart",
     593
    ],
    [
     "theme.dart",
     263,
     "YN",
     "a4e412c"
    ]
   ]
  },
  {
   "dir": "lib/data",
   "key": "data",
   "hash": "494d8a5",
   "owner": "MR",
   "files": [
    [
     "models.dart",
     119
    ],
    [
     "sa3ar_repository.dart",
     96
    ]
   ]
  },
  {
   "dir": "lib/engine",
   "key": "engine",
   "hash": "494d8a5",
   "owner": "MR",
   "files": [
    [
     "builder.dart",
     747
    ],
    [
     "core.dart",
     963
    ],
    [
     "live.dart",
     2742
    ]
   ]
  },
  {
   "dir": "lib/screens",
   "key": "screens",
   "hash": "b023ea2",
   "owner": "OA",
   "files": [
    [
     "alerts_screen.dart",
     119
    ],
    [
     "assistant_screen.dart",
     439
    ],
    [
     "builder_screen.dart",
     1004
    ],
    [
     "deals_screen.dart",
     78
    ],
    [
     "login_screen.dart",
     240
    ],
    [
     "scanner_screen.dart",
     758
    ],
    [
     "search_screen.dart",
     508
    ],
    [
     "sources_screen.dart",
     400
    ],
    [
     "welcome_screen.dart",
     691
    ]
   ]
  },
  {
   "dir": "lib/widgets",
   "key": "widgets",
   "hash": "c22514c",
   "owner": "AS",
   "files": [
    [
     "accent_picker.dart",
     177
    ],
    [
     "ai_orb.dart",
     89
    ],
    [
     "app_scaffold.dart",
     208
    ],
    [
     "aurora.dart",
     328,
     "YN",
     "a4e412c"
    ],
    [
     "bouncy_tap.dart",
     81
    ],
    [
     "delivery_locator.dart",
     198
    ],
    [
     "depth_transition.dart",
     99
    ],
    [
     "home_hero.dart",
     656,
     "YN",
     "a4e412c"
    ],
    [
     "lang_toggle.dart",
     52
    ],
    [
     "near_store.dart",
     307
    ],
    [
     "phone3d.dart",
     393,
     "YN",
     "a4e412c"
    ],
    [
     "pill_chip.dart",
     127
    ],
    [
     "portal_reveal.dart",
     378,
     "YN",
     "a4e412c"
    ],
    [
     "product_card.dart",
     465
    ],
    [
     "product_detail.dart",
     1006
    ],
    [
     "stat_card.dart",
     93
    ],
    [
     "theme_menu.dart",
     93
    ]
   ]
  },
  {
   "dir": "lib",
   "key": "main",
   "hash": "494d8a5",
   "owner": "MR",
   "files": [
    [
     "main.dart",
     148
    ]
   ]
  },
  {
   "dir": "test",
   "key": "tests",
   "hash": "a4e412c",
   "owner": "YN",
   "files": [
    [
     "app_state_test.dart",
     116
    ],
    [
     "balance_test.dart",
     11
    ],
    [
     "builder_test.dart",
     396
    ],
    [
     "extract_test.dart",
     186
    ],
    [
     "fixtures/catalog.dart",
     218
    ],
    [
     "http_fetcher_test.dart",
     48
    ],
    [
     "live_stores_test.dart",
     62
    ],
    [
     "location_test.dart",
     23
    ],
    [
     "near_store_test.dart",
     20
    ],
    [
     "price_engine_test.dart",
     613
    ],
    [
     "share_build_test.dart",
     39
    ],
    [
     "store_timeout_test.dart",
     53
    ],
    [
     "theme_test.dart",
     35
    ],
    [
     "ui_test.dart",
     270
    ],
    [
     "widget_test.dart",
     15
    ]
   ]
  },
  {
   "dir": "supabase",
   "key": "supabase",
   "hash": "494d8a5",
   "owner": "MR",
   "files": [
    [
     "functions/ai/index.ts",
     211
    ],
    [
     "migrations/20261205000000_init.sql",
     41
    ]
   ]
  }
 ],
 "risks": [
  {
   "id": "R1",
   "title": "Stores block our fetching",
   "cause": "Stores use bot checks and rate limits",
   "event": "Requests get captcha or 403 pages",
   "effect": "A store shows no prices and the best price is wrong",
   "resp": "Reduce",
   "p": "H",
   "i": "H",
   "status": "controlled",
   "happened": true,
   "handled": "Retry with back-off, per-store request pool, bot-page detection, hidden WebView fallback, 72 h cache per store."
  },
  {
   "id": "R2",
   "title": "Same product, different names",
   "cause": "Stores write titles differently (Arabic/English, model codes)",
   "event": "One GPU shows up as several products",
   "effect": "Prices are not compared fairly",
   "resp": "Reduce",
   "p": "H",
   "i": "M",
   "status": "closed",
   "happened": true,
   "handled": "Title clean-up, typo-tolerant search with Arabic aliases, model-based grouping."
  },
  {
   "id": "R3",
   "title": "Payment fees wrong",
   "cause": "Fees for card, Fawry, InstaPay, Vodafone Cash and valU are not published in one place",
   "event": "Our fee model differs from the real checkout",
   "effect": "Wrong final price; users stop trusting the app",
   "resp": "Reduce",
   "p": "M",
   "i": "H",
   "status": "open",
   "happened": null,
   "handled": "Fees are never hidden (tested). Ten products to be checked against real checkouts at acceptance."
  },
  {
   "id": "R4",
   "title": "Not enough team time",
   "cause": "One semester, other courses, five members",
   "event": "Activities finish late",
   "effect": "MVP and Week 12 slip",
   "resp": "Reduce",
   "p": "H",
   "i": "H",
   "status": "open",
   "happened": true,
   "handled": "Coding started 3 days early; docs pulled forward; buffer in use. M2 +2 d (feature-complete 8 Dec), M3 holds."
  },
  {
   "id": "R5",
   "title": "Prices go stale",
   "cause": "Store prices change daily",
   "event": "The app shows an old price",
   "effect": "Users miss real drops or see fake deals",
   "resp": "Reduce",
   "p": "M",
   "i": "M",
   "status": "closed",
   "happened": true,
   "handled": "Cached prices show instantly while every store refreshes in parallel; history saved daily."
  },
  {
   "id": "R6",
   "title": "Out-of-stock shown as cheapest",
   "cause": "Stores keep sold-out listings online with a price",
   "event": "An unavailable item is ranked best deal",
   "effect": "User clicks, cannot buy, loses trust",
   "resp": "Avoid",
   "p": "H",
   "i": "H",
   "status": "closed",
   "happened": true,
   "handled": "Detection from text, CSS, schema.org, JSON flags and disabled buy buttons; dropped before the UI. 6 tests."
  },
  {
   "id": "R7",
   "title": "Repo not buildable from GitHub",
   "cause": "Files managed by web upload/delete, no branches",
   "event": "Repo emptied twice; pubspec.yaml missing; tests in tests/ not test/",
   "effect": "An assessor who clones it cannot build or test",
   "resp": "Reduce",
   "p": "M",
   "i": "H",
   "status": "partly",
   "happened": true,
   "handled": "pubspec.yaml back on 4 Dec and tests moved to test/ on 8 Dec. Still web uploads with no branches; README run steps to add."
  },
  {
   "id": "R8",
   "title": "API key in a public repo",
   "cause": "firebase_options.dart holds the Firebase key",
   "event": "It was committed to the public repo (2 Dec)",
   "effect": "Quota abuse or a security mark-down",
   "resp": "Reduce",
   "p": "M",
   "i": "M",
   "status": "partly",
   "happened": true,
   "handled": "File deleted 30 minutes later and Firebase removed from the app on 8 Dec. Key still in history: restrict or delete it in the Firebase console."
  },
  {
   "id": "R9",
   "title": "Rubric features missing",
   "cause": "Phase 1 architecture was not mapped to the rubric",
   "event": "No Supabase, AI, camera or GPS on 4 Dec",
   "effect": "Up to 40 of 100 Mobile Programming marks at risk",
   "resp": "Avoid",
   "p": "H",
   "i": "H",
   "status": "controlled",
   "happened": true,
   "handled": "All four pushed on 8 Dec (494d8a5, 00be2b6, b023ea2, c22514c). Checked on phones in the 11–14 Dec test run."
  },
  {
   "id": "R10",
   "title": "Git evidence vs contribution",
   "cause": "Most engine code was committed by the Team Lead",
   "event": "Assessors compare GitHub history with the contribution log",
   "effect": "Marks lost or peer-rating disputes",
   "resp": "Reduce",
   "p": "H",
   "i": "H",
   "status": "controlled",
   "happened": null,
   "handled": "On 8 Dec every member pushed their own feature commit: AI, camera, GPS, tests and Supabase."
  },
  {
   "id": "R11",
   "title": "Google Sign-In fails on a new device",
   "cause": "Google Sign-In needs the SHA-1 and OAuth client set up",
   "event": "Login fails on an unregistered phone",
   "effect": "The login demo breaks",
   "resp": "Reduce",
   "p": "M",
   "i": "M",
   "status": "controlled",
   "happened": true,
   "handled": "Guest mode always works; the app starts even when Supabase is not configured; clear error messages."
  },
  {
   "id": "R12",
   "title": "Live demo fails at Week 12",
   "cause": "Prices are fetched live from store sites",
   "event": "Stores are slow or block us during the slot",
   "effect": "Empty screens in front of assessors",
   "resp": "Reduce",
   "p": "M",
   "i": "H",
   "status": "open",
   "happened": false,
   "handled": "Warm the cache before the slot, skeletons not fake data, a 60-second backup recording, two phones."
  },
  {
   "id": "R13",
   "title": "Scope creep",
   "cause": "A new idea mid-build",
   "event": "PC Builder built 1–3 Dec (CR1)",
   "effect": "About 15 h not spent on rubric items",
   "resp": "Accept",
   "p": "M",
   "i": "M",
   "status": "closed",
   "happened": true,
   "handled": "Accepted as a differentiator (19 tests). Scope frozen until M2."
  },
  {
   "id": "R14",
   "title": "Free-tier limits change",
   "cause": "We depend on the Supabase and Gemini free tiers",
   "event": "Quotas or pricing change",
   "effect": "Backend stops during the demo",
   "resp": "Transfer",
   "p": "L",
   "i": "M",
   "status": "watching",
   "happened": false,
   "handled": "Platform carries hosting and uptime; the app keeps working in guest mode."
  }
 ],
 "stake": [
  {
   "id": "S1",
   "name": "MS3106 tutor",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Charter sign-off; plan vs actual and risk log at Week 12"
  },
  {
   "id": "S2",
   "name": "Mobile Programming tutor",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Demo each increment on a real phone; rubric checklist"
  },
  {
   "id": "S3",
   "name": "Our real customer",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Agrees price tolerance; runs acceptance 15–17 Dec"
  },
  {
   "id": "S8",
   "name": "Project team",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Weekly stand-up, one owner per WBS item, own commits"
  },
  {
   "id": "S4",
   "name": "Shoppers",
   "inf": 2,
   "int": 3,
   "strat": "Keep informed",
   "how": "Hallway tests of search and fee breakdown"
  },
  {
   "id": "S5",
   "name": "Stores & merchants",
   "inf": 3,
   "int": 1,
   "strat": "Keep satisfied",
   "how": "Polite fetching, 72 h cache, link out to buy, remove on request"
  },
  {
   "id": "S6",
   "name": "Payment providers",
   "inf": 2,
   "int": 1,
   "strat": "Monitor",
   "how": "Check fees against real checkout pages"
  },
  {
   "id": "S7",
   "name": "Firebase / Supabase / Google",
   "inf": 2,
   "int": 1,
   "strat": "Monitor",
   "how": "Stay in free tier; restrict API keys"
  },
  {
   "id": "S9",
   "name": "Other teams",
   "inf": 1,
   "int": 2,
   "strat": "Keep informed",
   "how": "10-minute talk, essentials first; Q&A"
  }
 ],
 "sprints": [
  {
   "n": "Sprint 0",
   "d": "28 Oct – 12 Nov",
   "g": "Pick the idea, research, brief, MVP list",
   "ev": [
    "583dde6",
    "6b2af39"
   ],
   "stage": "Planning · Requirements",
   "done": true
  },
  {
   "n": "Sprint 1",
   "d": "9 – 18 Nov",
   "g": "First working build: engine, live fetching, 4 screens",
   "ev": [
    "35d2572"
   ],
   "stage": "Design · Build",
   "done": true
  },
  {
   "n": "Sprint 2",
   "d": "19 – 30 Nov",
   "g": "Engine rewrite: filters, out-of-stock, faster fetching",
   "ev": [
    "fcb518b"
   ],
   "stage": "Build · Testing",
   "done": true
  },
  {
   "n": "Sprint 3",
   "d": "1 – 3 Dec",
   "g": "Layered restructure, Google login, PC Builder, one folder per member",
   "ev": [
    "a99538e",
    "3782af1",
    "76f5f8a",
    "e18f40e",
    "4ef523c",
    "6048c32"
   ],
   "stage": "Build · Testing",
   "done": true
  },
  {
   "n": "Sprint 4",
   "d": "4 – 14 Dec",
   "g": "Close rubric gaps: AI, camera, GPS, Supabase; full test run",
   "ev": [
    "9379641",
    "494d8a5",
    "b023ea2",
    "a4e412c",
    "c3765ff",
    "c22514c",
    "00be2b6"
   ],
   "stage": "Build · Testing",
   "done": false,
   "active": true
  },
  {
   "n": "Sprint 5",
   "d": "15 – 21 Dec",
   "g": "Customer acceptance, fixes, Week 12 rehearsal",
   "ev": [],
   "stage": "Acceptance · Review",
   "done": false
  }
 ],
 "pdfs": [
  {
   "n": "01",
   "file": "01_Project_Charter.pdf",
   "title": "Project Charter",
   "blurb": "One-page baseline: objectives, scope, stack, success criteria, sign-off.",
   "pages": 1,
   "kb": 140
  },
  {
   "n": "02",
   "file": "02_Gantt_Chart.pdf",
   "title": "Gantt Chart",
   "blurb": "Every WBS activity, planned grey vs actual, milestones and dependencies.",
   "pages": 2,
   "kb": 216
  },
  {
   "n": "03",
   "file": "03_Network_Diagram_Critical_Path.pdf",
   "title": "Network Diagram & Critical Path",
   "blurb": "Activity-on-node network, forward/backward pass, 54-day critical path.",
   "pages": 2,
   "kb": 150
  },
  {
   "n": "04",
   "file": "04_Stakeholders.pdf",
   "title": "Stakeholder Register",
   "blurb": "Nine stakeholders: interest, influence, engagement strategy and log.",
   "pages": 2,
   "kb": 174
  },
  {
   "n": "05",
   "file": "05_PERT_Estimates.pdf",
   "title": "PERT Estimates",
   "blurb": "O, M, P for 14 activities, E and σ, probability of finishing on time.",
   "pages": 3,
   "kb": 195
  },
  {
   "n": "06",
   "file": "06_Risk_List.pdf",
   "title": "Risk List",
   "blurb": "Fourteen risks as cause → event → effect, with bi-weekly reviews.",
   "pages": 5,
   "kb": 242
  },
  {
   "n": "07",
   "file": "07_SDLC.pdf",
   "title": "SDLC",
   "blurb": "Agile/Scrum, why it fits, and evidence for each of the seven stages.",
   "pages": 3,
   "kb": 216
  },
  {
   "n": "08",
   "file": "08_Progress_Report_and_Contribution.pdf",
   "title": "Progress Report & Contribution",
   "blurb": "Milestones, hours, issues, decisions and the per-member contribution table.",
   "pages": 5,
   "kb": 257
  }
 ],
 "hashes": {
  "35d2572": "35d257286483d69c619b35a8812bb13f47aa7b92",
  "fcb518b": "fcb518bd2c9ac6dc1b14c6080a78c8fc9fa7a1b7",
  "a99538e": "a99538ea2065293132e94258f56b1fb44a4ca96e",
  "053aa81": "053aa81c3c4889ad3ca8056a0f6b552f9b9af65c",
  "3782af1": "3782af1fa2ddee8011c7b30ae405ab181445cd74",
  "76f5f8a": "76f5f8aa981f70fea4df7b69e96ccd525c1a4682",
  "e18f40e": "e18f40e844c51c36b5105b7f642fe2772e564ebf",
  "4ef523c": "4ef523cd53ac1670fd914c9b68cba6478295a9f5",
  "6048c32": "6048c325971c9e0b684297ed28a44cf3993318e3",
  "6b2af39": "6b2af39789923fb5bb143a18814e2b9cca6d804e",
  "9379641": "9379641de6aacb2cf261084b0dcc7b5983496533",
  "494d8a5": "494d8a5d9d0929d679221e683ff93bb9532bc2ea",
  "b023ea2": "b023ea2aa2f28991586bc4763619917ed03e6f06",
  "a4e412c": "a4e412cd87f548582f5e49029c04666ff2679373",
  "c3765ff": "c3765ffa441b69b15ad9257472e47df273b3d0c3",
  "c22514c": "c22514cb5710950a3f372d44d3fe66ea902e2e50",
  "00be2b6": "00be2b6f3b0c4c4740a4514ee414d580a7042d81"
 },
 "status": "2026-12-08",
 "finish": 54,
 "crit": [
  "A",
  "B",
  "C",
  "E",
  "H",
  "J",
  "M",
  "N",
  "O"
 ],
 "cpsd": 3.35,
 "cpvar": 11.22,
 "repo": "https://github.com/mohrabiea2252008-ctrl/Sa3ar"
};
