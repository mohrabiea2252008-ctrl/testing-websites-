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
   "state": "done*",
   "ev": "Firebase Auth + Firestore repo 2 Dec (a99538e); Supabase not used",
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
   "ev": "Alert screen 9 Nov; Firestore watchlist + history 2 Dec; alerts_screen 3 Dec. Push not built",
   "est": false,
   "slip": -2,
   "planH": 41,
   "actH": 32
  },
  {
   "id": "K",
   "name": "AI feature",
   "owner": "proposed: AS",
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
   "as_": null,
   "af": null,
   "fs": "2026-12-05",
   "ff": "2026-12-10",
   "state": "not started",
   "ev": "No AI code in lib/",
   "est": false,
   "slip": 11,
   "planH": 27,
   "actH": 0
  },
  {
   "id": "L",
   "name": "Camera & GPS features",
   "owner": "proposed: OA, YN",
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
   "as_": null,
   "af": null,
   "fs": "2026-12-05",
   "ff": "2026-12-09",
   "state": "not started",
   "ev": "Manifest has INTERNET only; no camera/location packages",
   "est": false,
   "slip": 5,
   "planH": 23,
   "actH": 0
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
   "ev": "81 test cases: 9 Nov, 30 Nov, 2 Dec (053aa81), 3 Dec (4ef523c)",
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
   "name": "Migrate data layer Firebase → Supabase (proposed)",
   "owner": "MH, MR",
   "s": "2026-12-05",
   "f": "2026-12-08",
   "state": "proposed",
   "ev": "sa3ar_repository.dart is 83 lines — small surface to swap"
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
   "act": "2026-12-11",
   "fc": true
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
   "commits": 39,
   "lines": 17764,
   "folders": [
    "engine",
    "data",
    "main"
   ],
   "hashes": [
    "35d2572",
    "fcb518b",
    "a99538e",
    "053aa81"
   ],
   "built": "Architecture and the first price engine + search (9 Nov), engine rewrite (30 Nov), then lib/engine, lib/data and main.dart (2 Dec). Engine tests and fixtures.",
   "next": "Supabase support, repo fix, MS3106 docs"
  },
  {
   "key": "MH",
   "name": "Mahmoud Hawk",
   "handle": "mahmoudhawk59-byte",
   "role": "Product Lead · app core",
   "commits": 1,
   "lines": 1345,
   "folders": [
    "core"
   ],
   "hashes": [
    "3782af1"
   ],
   "built": "App state, PC-build state, light/dark theme, Arabic/English strings and locale switch.",
   "next": "Supabase migration (CR2)"
  },
  {
   "key": "OA",
   "name": "Omar Afifi",
   "handle": "anomaran2107-crypto",
   "role": "UI Developer · screens",
   "commits": 1,
   "lines": 2064,
   "folders": [
    "screens"
   ],
   "hashes": [
    "76f5f8a"
   ],
   "built": "Search, PC Builder, Deals, Alerts and Login screens.",
   "next": "Camera search (L)"
  },
  {
   "key": "YN",
   "name": "Youssef Naser",
   "alias": "Jo",
   "handle": "89i49b2jgb-tech",
   "role": "QA Lead · tests + 2 screens",
   "commits": 2,
   "lines": 1455,
   "folders": [
    "tests",
    "screens"
   ],
   "hashes": [
    "e18f40e",
    "4ef523c"
   ],
   "built": "Welcome and Sources screens; app-state, builder, UI and widget test suites.",
   "next": "GPS delivery region (L), full test run"
  },
  {
   "key": "AS",
   "name": "Ahmed Shalkamy",
   "handle": "ahmed777-shal",
   "role": "Research · reusable widgets",
   "commits": 1,
   "lines": 1842,
   "folders": [
    "widgets"
   ],
   "hashes": [
    "6048c32"
   ],
   "built": "Product card, product detail sheet, app scaffold, pill chips, theme menu, language toggle.",
   "next": "AI deal assistant (K)"
  }
 ],
 "tree": [
  {
   "dir": "lib/core",
   "key": "core",
   "hash": "3782af1",
   "owner": "MH",
   "files": [
    [
     "app_state.dart",
     707
    ],
    [
     "build_state.dart",
     148
    ],
    [
     "locale_notifier.dart",
     6
    ],
    [
     "strings.dart",
     386
    ],
    [
     "theme.dart",
     98
    ]
   ]
  },
  {
   "dir": "lib/data",
   "key": "data",
   "hash": "a99538e",
   "owner": "MR",
   "files": [
    [
     "models.dart",
     119
    ],
    [
     "sa3ar_repository.dart",
     83
    ]
   ]
  },
  {
   "dir": "lib/engine",
   "key": "engine",
   "hash": "a99538e",
   "owner": "MR",
   "files": [
    [
     "builder.dart",
     705
    ],
    [
     "core.dart",
     960
    ],
    [
     "live.dart",
     2394
    ]
   ]
  },
  {
   "dir": "lib/screens",
   "key": "screens",
   "hash": "76f5f8a",
   "owner": "OA",
   "files": [
    [
     "alerts_screen.dart",
     90
    ],
    [
     "builder_screen.dart",
     824
    ],
    [
     "deals_screen.dart",
     78
    ],
    [
     "login_screen.dart",
     555
    ],
    [
     "search_screen.dart",
     517
    ],
    [
     "sources_screen.dart",
     335,
     "YN",
     "e18f40e"
    ],
    [
     "welcome_screen.dart",
     525,
     "YN",
     "e18f40e"
    ]
   ]
  },
  {
   "dir": "lib/widgets",
   "key": "widgets",
   "hash": "6048c32",
   "owner": "AS",
   "files": [
    [
     "app_scaffold.dart",
     92
    ],
    [
     "bouncy_tap.dart",
     69
    ],
    [
     "lang_toggle.dart",
     52
    ],
    [
     "pill_chip.dart",
     129
    ],
    [
     "product_card.dart",
     413
    ],
    [
     "product_detail.dart",
     950
    ],
    [
     "stat_card.dart",
     93
    ],
    [
     "theme_menu.dart",
     44
    ]
   ]
  },
  {
   "dir": "lib",
   "key": "main",
   "hash": "a99538e",
   "owner": "MR",
   "files": [
    [
     "main.dart",
     81
    ]
   ]
  },
  {
   "dir": "tests",
   "key": "tests",
   "hash": "4ef523c",
   "owner": "YN",
   "files": [
    [
     "app_state_test.dart",
     102
    ],
    [
     "builder_test.dart",
     254
    ],
    [
     "ui_test.dart",
     224
    ],
    [
     "widget_test.dart",
     15
    ],
    [
     "price_engine_test.dart",
     507,
     "MR",
     "053aa81"
    ],
    [
     "live_stores_test.dart",
     46,
     "MR",
     "053aa81"
    ],
    [
     "fixtures/catalog.dart",
     219,
     "MR",
     "053aa81"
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
   "handled": "Coding started 3 days early; docs pulled forward; buffer in use. M2 +5 d, M3 holds."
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
   "status": "open",
   "happened": true,
   "handled": "Push full project, rename tests/ to test/, README run steps, git CLI with branches and pull requests."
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
   "handled": "File deleted 30 minutes later. Key still in history: restrict it to the Android app + SHA-1."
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
   "status": "open",
   "happened": true,
   "handled": "Re-planned: AI (AS), camera + GPS (OA, YN), Supabase (MH, MR), 5–10 Dec."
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
   "status": "open",
   "happened": null,
   "handled": "Each member owns a folder in Git; each now builds one remaining feature with their own small commits."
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
   "handled": "Guest mode always works; app starts even if Firebase fails; clear error messages."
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
   "cause": "We depend on Firebase / Supabase free tiers",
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
   "ev": [],
   "stage": "Build · Testing",
   "done": false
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
  "6b2af39": "6b2af39789923fb5bb143a18814e2b9cca6d804e"
 },
 "status": "2026-12-04",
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
