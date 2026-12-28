window.SA3AR = {
 "acts": [
  {
   "id": "A",
   "name": "Customer discovery and idea scoring",
   "owner": "MR, MH",
   "preds": [],
   "O": 3,
   "M": 5,
   "P": 13,
   "E": 6,
   "sd": 1.67,
   "ES": 0,
   "EF": 6,
   "LS": 0,
   "LF": 6,
   "slack": 0,
   "crit": true,
   "ps": "2026-10-28",
   "pf": "2026-11-02",
   "as_": "2026-10-28",
   "af": "2026-11-03",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Repo created 28 Oct (583dde6); seven ideas scored, Sa3ar won at 3.90 (Phase 1 deck, slides 6–7)",
   "est": false,
   "slip": 1,
   "planH": null,
   "actH": null
  },
  {
   "id": "B",
   "name": "Phase 1 research, brief and deck",
   "owner": "AS, MH, MR",
   "preds": [
    "A"
   ],
   "O": 5,
   "M": 8,
   "P": 11,
   "E": 8,
   "sd": 1.0,
   "ES": 6,
   "EF": 14,
   "LS": 6,
   "LF": 14,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-03",
   "pf": "2026-11-10",
   "as_": "2026-11-04",
   "af": "2026-11-11",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Phase 1 presented 11 Nov; deck uploaded 12 Nov (6b2af39)",
   "est": false,
   "slip": 1,
   "planH": null,
   "actH": null
  },
  {
   "id": "C",
   "name": "Requirements and MVP backlog",
   "owner": "OA, MH",
   "preds": [
    "B"
   ],
   "O": 2,
   "M": 3,
   "P": 4,
   "E": 3,
   "sd": 0.33,
   "ES": 14,
   "EF": 17,
   "LS": 14,
   "LF": 17,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-11",
   "pf": "2026-11-13",
   "as_": "2026-11-12",
   "af": "2026-11-15",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "MVP list and user journey: Phase 1 deck slides 12–13 (6b2af39)",
   "est": false,
   "slip": 2,
   "planH": 15,
   "actH": 12
  },
  {
   "id": "D",
   "name": "UI design system and screen designs",
   "owner": "OA, YN",
   "preds": [
    "C"
   ],
   "O": 3,
   "M": 5,
   "P": 7,
   "E": 5,
   "sd": 0.67,
   "ES": 17,
   "EF": 22,
   "LS": 22,
   "LF": 27,
   "slack": 5,
   "crit": false,
   "ps": "2026-11-14",
   "pf": "2026-11-18",
   "as_": "2026-11-14",
   "af": "2026-12-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Palettes, accent picker and right-to-left Arabic: theme.dart on 2 Dec (3782af1), reworked 8 Dec (a4e412c)",
   "est": false,
   "slip": 14,
   "planH": 30,
   "actH": 38
  },
  {
   "id": "E",
   "name": "Live store data from Egyptian stores",
   "owner": "MR",
   "preds": [
    "C"
   ],
   "O": 8,
   "M": 11,
   "P": 20,
   "E": 12,
   "sd": 2.0,
   "ES": 17,
   "EF": 29,
   "LS": 17,
   "LF": 29,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-14",
   "pf": "2026-11-25",
   "as_": "2026-11-14",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "live.dart: 30 Nov (80471b9), 2 Dec (a99538e), 8 Dec (494d8a5). Kept growing after the milestone: 38 sources on 23 Dec (6ad9bbc)",
   "est": false,
   "slip": 13,
   "planH": 75,
   "actH": 118
  },
  {
   "id": "F",
   "name": "Product matching, fee and price engine",
   "owner": "MR",
   "preds": [
    "E"
   ],
   "O": 4,
   "M": 6,
   "P": 14,
   "E": 7,
   "sd": 1.67,
   "ES": 29,
   "EF": 36,
   "LS": 29,
   "LF": 36,
   "slack": 0,
   "crit": true,
   "ps": "2026-11-26",
   "pf": "2026-12-02",
   "as_": "2026-11-16",
   "af": "2026-12-02",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Engine rewrite 30 Nov (fcb518b), engine/core.dart 2 Dec (a99538e); RAM, storage and stock rules on 23 Dec (6ad9bbc)",
   "est": false,
   "slip": 0,
   "planH": 40,
   "actH": 44
  },
  {
   "id": "G",
   "name": "Cloud backend: database and accounts",
   "owner": "MR, MH",
   "preds": [
    "C"
   ],
   "O": 4,
   "M": 6,
   "P": 8,
   "E": 6,
   "sd": 0.67,
   "ES": 17,
   "EF": 23,
   "LS": 30,
   "LF": 36,
   "slack": 13,
   "crit": false,
   "ps": "2026-11-14",
   "pf": "2026-11-19",
   "as_": "2026-12-02",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Supabase tables with row-level security (494d8a5) and cloud sync (00be2b6), 8 Dec",
   "est": false,
   "slip": 19,
   "planH": 30,
   "actH": 36
  },
  {
   "id": "H",
   "name": "Flutter screens and navigation",
   "owner": "OA, YN",
   "preds": [
    "D"
   ],
   "O": 6,
   "M": 9,
   "P": 12,
   "E": 9,
   "sd": 1.0,
   "ES": 22,
   "EF": 31,
   "LS": 27,
   "LF": 36,
   "slack": 5,
   "crit": false,
   "ps": "2026-11-19",
   "pf": "2026-11-27",
   "as_": "2026-11-30",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "First screens 3 Dec (76f5f8a, e18f40e), reworked 8 Dec (b023ea2); 12 screens on 23 Dec (b2c93e6)",
   "est": false,
   "slip": 11,
   "planH": 55,
   "actH": 64
  },
  {
   "id": "I",
   "name": "App state and integration",
   "owner": "MH",
   "preds": [
    "F",
    "G",
    "H"
   ],
   "O": 3,
   "M": 5,
   "P": 7,
   "E": 5,
   "sd": 0.67,
   "ES": 36,
   "EF": 41,
   "LS": 36,
   "LF": 41,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-03",
   "pf": "2026-12-07",
   "as_": "2026-12-01",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "core/ on 2 Dec (3782af1) and 8 Dec (00be2b6); product grouping moved off the main thread (c35a740)",
   "est": false,
   "slip": 1,
   "planH": 30,
   "actH": 34
  },
  {
   "id": "J",
   "name": "AI assistant and AI product scanner",
   "owner": "MH, OA, MR",
   "preds": [
    "I"
   ],
   "O": 3,
   "M": 5,
   "P": 13,
   "E": 6,
   "sd": 1.67,
   "ES": 41,
   "EF": 47,
   "LS": 41,
   "LF": 47,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-08",
   "pf": "2026-12-13",
   "as_": "2026-12-04",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Edge Function (494d8a5), AI client and tools (00be2b6), chat and scanner screens (b023ea2), all 8 Dec",
   "est": false,
   "slip": -5,
   "planH": 30,
   "actH": 28
  },
  {
   "id": "K",
   "name": "Google APIs: Sign-In, Gemini, Maps",
   "owner": "MH, AS",
   "preds": [
    "G"
   ],
   "O": 2,
   "M": 3,
   "P": 4,
   "E": 3,
   "sd": 0.33,
   "ES": 23,
   "EF": 26,
   "LS": 44,
   "LF": 47,
   "slack": 21,
   "crit": false,
   "ps": "2026-11-20",
   "pf": "2026-11-22",
   "as_": "2026-12-05",
   "af": "2026-12-21",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Gemini function 8 Dec (494d8a5), nearest store in Maps (c22514c); Google Sign-In published 21 Dec",
   "est": false,
   "slip": 29,
   "planH": 15,
   "actH": 14
  },
  {
   "id": "L",
   "name": "Camera scanner and GPS delivery",
   "owner": "OA, AS",
   "preds": [
    "I"
   ],
   "O": 3,
   "M": 4,
   "P": 5,
   "E": 4,
   "sd": 0.33,
   "ES": 41,
   "EF": 45,
   "LS": 43,
   "LF": 47,
   "slack": 2,
   "crit": false,
   "ps": "2026-12-08",
   "pf": "2026-12-11",
   "as_": "2026-12-05",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Camera scanner (b023ea2); GPS location, delivery locator and closest store (c22514c), 8 Dec",
   "est": false,
   "slip": -3,
   "planH": 20,
   "actH": 18
  },
  {
   "id": "M",
   "name": "Price alerts and watchlist",
   "owner": "MH, OA",
   "preds": [
    "I"
   ],
   "O": 2,
   "M": 3,
   "P": 4,
   "E": 3,
   "sd": 0.33,
   "ES": 41,
   "EF": 44,
   "LS": 44,
   "LF": 47,
   "slack": 3,
   "crit": false,
   "ps": "2026-12-08",
   "pf": "2026-12-10",
   "as_": "2026-12-03",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Alerts screen 3 Dec (76f5f8a), cloud watchlist 8 Dec (00be2b6); one-tap alerts 23 Dec (b2c93e6). Push alerts deferred (CR-3)",
   "est": false,
   "slip": -2,
   "planH": 15,
   "actH": 10
  },
  {
   "id": "N",
   "name": "Responsive layout, dark mode, Arabic RTL",
   "owner": "YN, AS",
   "preds": [
    "H"
   ],
   "O": 3,
   "M": 4,
   "P": 5,
   "E": 4,
   "sd": 0.33,
   "ES": 31,
   "EF": 35,
   "LS": 43,
   "LF": 47,
   "slack": 12,
   "crit": false,
   "ps": "2026-11-28",
   "pf": "2026-12-01",
   "as_": "2026-12-02",
   "af": "2026-12-08",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Theme and language 2–8 Dec (3782af1, a4e412c); landscape layouts in the screens pushed 23 Dec (b2c93e6)",
   "est": false,
   "slip": 7,
   "planH": 20,
   "actH": 26
  },
  {
   "id": "O",
   "name": "Automated tests and device testing",
   "owner": "YN",
   "preds": [
    "I"
   ],
   "O": 3,
   "M": 5,
   "P": 7,
   "E": 5,
   "sd": 0.67,
   "ES": 41,
   "EF": 46,
   "LS": 42,
   "LF": 47,
   "slack": 1,
   "crit": false,
   "ps": "2026-12-08",
   "pf": "2026-12-12",
   "as_": "2026-12-02",
   "af": "2026-12-22",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "101 tests on GitHub since 8 Dec (a4e412c); 585 pass in app 1.2.4",
   "est": false,
   "slip": 10,
   "planH": 25,
   "actH": 22
  },
  {
   "id": "P",
   "name": "Bug fixing and stabilisation",
   "owner": "MR, MH, OA, YN, AS",
   "preds": [
    "J",
    "K",
    "L",
    "M",
    "N",
    "O"
   ],
   "O": 3,
   "M": 5,
   "P": 7,
   "E": 5,
   "sd": 0.67,
   "ES": 47,
   "EF": 52,
   "LS": 47,
   "LF": 52,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-14",
   "pf": "2026-12-18",
   "as_": "2026-12-09",
   "af": "2026-12-22",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "126 bugs found and fixed by 22 Dec; fixes pushed 23 Dec (6ad9bbc, c35a740, b2c93e6)",
   "est": false,
   "slip": 4,
   "planH": 25,
   "actH": 12
  },
  {
   "id": "Q",
   "name": "Phase 2 plan, risk log and report",
   "owner": "MR, MH",
   "preds": [
    "C"
   ],
   "O": 5,
   "M": 8,
   "P": 11,
   "E": 8,
   "sd": 1.0,
   "ES": 17,
   "EF": 25,
   "LS": 46,
   "LF": 54,
   "slack": 29,
   "crit": false,
   "ps": "2026-11-14",
   "pf": "2026-11-21",
   "as_": "2026-11-14",
   "af": "2026-12-22",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Phase 2 report on GitHub 13 Dec (6dbd8c9), updated 22 Dec: the documents in the PDF vault",
   "est": false,
   "slip": 31,
   "planH": 15,
   "actH": 18
  },
  {
   "id": "S",
   "name": "Customer acceptance test",
   "owner": "MR, YN",
   "preds": [
    "P"
   ],
   "O": 1,
   "M": 2,
   "P": 3,
   "E": 2,
   "sd": 0.33,
   "ES": 52,
   "EF": 54,
   "LS": 52,
   "LF": 54,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-19",
   "pf": "2026-12-20",
   "as_": "2026-12-20",
   "af": "2026-12-20",
   "fs": null,
   "ff": null,
   "state": "held, sign-off not written down",
   "ev": "Session held with our customer on 20 Dec. The result and sign-off were not written down",
   "est": false,
   "slip": 0,
   "planH": 5,
   "actH": 0
  },
  {
   "id": "R",
   "name": "Rehearsal and live-demo preparation",
   "owner": "MR, MH, OA, YN, AS",
   "preds": [
    "P",
    "Q",
    "S"
   ],
   "O": 1,
   "M": 2,
   "P": 3,
   "E": 2,
   "sd": 0.33,
   "ES": 54,
   "EF": 56,
   "LS": 54,
   "LF": 56,
   "slack": 0,
   "crit": true,
   "ps": "2026-12-21",
   "pf": "2026-12-22",
   "as_": "2026-12-28",
   "af": "2026-12-28",
   "fs": null,
   "ff": null,
   "state": "done",
   "ev": "Ten-minute run sheet: document 09 in the PDF vault",
   "est": false,
   "slip": 6,
   "planH": 5,
   "actH": 0
  }
 ],
 "crs": [
  {
   "id": "CR-1",
   "name": "Supabase replaces our own PostgreSQL + Redis server"
  },
  {
   "id": "CR-2",
   "name": "Prices are fetched on the phone instead of by server scrapers"
  },
  {
   "id": "CR-3",
   "name": "WhatsApp and push alerts deferred; in-app alerts kept"
  },
  {
   "id": "CR-4",
   "name": "AI, camera, GPS and PC builder added for the Mobile Programming brief"
  }
 ],
 "ms": [
  {
   "id": "M1",
   "name": "Phase 1 brief presented",
   "plan": "2026-11-11",
   "act": "2026-11-11",
   "fc": false
  },
  {
   "id": "M2",
   "name": "Cloud backend live",
   "plan": "2026-11-19",
   "act": "2026-12-08",
   "fc": false
  },
  {
   "id": "M3",
   "name": "Live prices from Egyptian stores",
   "plan": "2026-11-25",
   "act": "2026-12-08",
   "fc": false
  },
  {
   "id": "M4",
   "name": "All MVP features merged",
   "plan": "2026-12-13",
   "act": "2026-12-08",
   "fc": false
  },
  {
   "id": "M5",
   "name": "Customer acceptance sign-off",
   "plan": "2026-12-20",
   "act": null,
   "fc": false,
   "note": "session held 20 Dec, sign-off not written down"
  },
  {
   "id": "M6",
   "name": "Week 12 rehearsal",
   "plan": "2026-12-23",
   "act": "2026-12-28",
   "fc": false
  }
 ],
 "members": [
  {
   "key": "MR",
   "name": "Mohamed Rabiea",
   "handle": "mohrabiea2252008-ctrl",
   "role": "Team lead and project manager",
   "commits": 44,
   "lines": 24013,
   "folders": [
    "engine",
    "data",
    "main"
   ],
   "hashes": [
    "35d2572",
    "fcb518b",
    "a99538e",
    "494d8a5",
    "6dbd8c9",
    "6ad9bbc"
   ],
   "built": "Live price engine, product matching, PC-builder rules, the data layer, and the Supabase schema with its AI Edge Function. On 23 Dec: 38 store sources, RAM and storage versions kept apart, honest deal checks (insight.dart), laptop and RAM checks in the PC builder, and an AI function that only answers the app.",
   "next": "Get the customer’s sign-off in writing (M5)"
  },
  {
   "key": "MH",
   "name": "Mahmoud Hawk",
   "handle": "mahmoudhawk59-byte",
   "role": "Product lead · app core",
   "commits": 3,
   "lines": 5380,
   "folders": [
    "core"
   ],
   "hashes": [
    "3782af1",
    "00be2b6",
    "c35a740"
   ],
   "built": "App state, PC-build state, Arabic and English strings, the AI client and its tools, Supabase sign-in. On 23 Dec: product grouping in the background so the app no longer freezes, AI search filters, fingerprint and Face ID lock, password check, compare and saved builds.",
   "next": "Risk log and AI part of the talk"
  },
  {
   "key": "OA",
   "name": "Omar Afifi",
   "handle": "anomaran2107-crypto",
   "role": "UI developer · screens",
   "commits": 3,
   "lines": 10211,
   "folders": [
    "screens"
   ],
   "hashes": [
    "76f5f8a",
    "b023ea2",
    "b2c93e6"
   ],
   "built": "All the app screens: search, PC builder, deals, alerts, login, AI chat, camera scanner. On 23 Dec: new compare, unlock and phone sign-in screens, the best cart split, saved builds, and every screen reworked for landscape.",
   "next": "Live demo part of the talk"
  },
  {
   "key": "YN",
   "name": "Youssef Naser",
   "alias": "Jo",
   "handle": "89i49b2jgb-tech",
   "role": "QA lead · tests and theme",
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
   "built": "Test suite, light and dark theme, home hero, 3D phone and opening animation. GitHub has the first 101 tests; the suite has since grown to 585 passing tests in app 1.2.4, along with the price line and deal badge.",
   "next": "Push the 1.2.4 tests and widgets (R9)"
  },
  {
   "key": "AS",
   "name": "Ahmed Shalkamy",
   "handle": "ahmed777-shal",
   "role": "Front-end and device features",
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
   "built": "Shared widgets, product card and product page, GPS location and delivery region, nearest store in Google Maps, WhatsApp share. For app 1.2.4: landscape buttons, sort filters and the product menu with quick alerts.",
   "next": "Push the 1.2.4 widgets (R9)"
  }
 ],
 "tree": [
  {
   "dir": "lib/core",
   "key": "core",
   "hash": "c35a740",
   "owner": "MH",
   "files": [
    [
     "ai.dart",
     216
    ],
    [
     "ai_tools.dart",
     385
    ],
    [
     "app_state.dart",
     1627
    ],
    [
     "bio_lock.dart",
     109
    ],
    [
     "build_state.dart",
     330
    ],
    [
     "cloud.dart",
     173
    ],
    [
     "compare_state.dart",
     35
    ],
    [
     "config.dart",
     37
    ],
    [
     "last_sign_in.dart",
     23
    ],
    [
     "locale_notifier.dart",
     25
    ],
    [
     "location.dart",
     162,
     "AS",
     "c22514c"
    ],
    [
     "password.dart",
     51
    ],
    [
     "perf_probe.dart",
     40
    ],
    [
     "share_build.dart",
     62,
     "AS",
     "c22514c"
    ],
    [
     "smart_paste.dart",
     37
    ],
    [
     "strings.dart",
     1102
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
   "hash": "6ad9bbc",
   "owner": "MR",
   "files": [
    [
     "models.dart",
     142
    ],
    [
     "sa3ar_repository.dart",
     96,
     "MR",
     "494d8a5"
    ]
   ]
  },
  {
   "dir": "lib/engine",
   "key": "engine",
   "hash": "6ad9bbc",
   "owner": "MR",
   "files": [
    [
     "builder.dart",
     960
    ],
    [
     "core.dart",
     1905
    ],
    [
     "insight.dart",
     269
    ],
    [
     "live.dart",
     3925
    ]
   ]
  },
  {
   "dir": "lib/screens",
   "key": "screens",
   "hash": "b2c93e6",
   "owner": "OA",
   "files": [
    [
     "alerts_screen.dart",
     327
    ],
    [
     "assistant_screen.dart",
     485
    ],
    [
     "builder_screen.dart",
     1117
    ],
    [
     "compare_screen.dart",
     343
    ],
    [
     "deals_screen.dart",
     79
    ],
    [
     "login_screen.dart",
     331
    ],
    [
     "phone_login_screen.dart",
     299
    ],
    [
     "scanner_screen.dart",
     797
    ],
    [
     "search_screen.dart",
     502
    ],
    [
     "sources_screen.dart",
     505
    ],
    [
     "unlock_screen.dart",
     363
    ],
    [
     "welcome_screen.dart",
     851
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
     "cart_split.dart",
     364,
     "OA",
     "b2c93e6"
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
     "fit_meter.dart",
     198,
     "OA",
     "b2c93e6"
    ],
    [
     "home_hero.dart",
     656,
     "YN",
     "a4e412c"
    ],
    [
     "lang_toggle.dart",
     52,
     "AS",
     "6048c32"
    ],
    [
     "near_store.dart",
     307
    ],
    [
     "password_help.dart",
     119,
     "OA",
     "b2c93e6"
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
     "saved_builds.dart",
     181,
     "OA",
     "b2c93e6"
    ],
    [
     "search_box.dart",
     258,
     "OA",
     "b2c93e6"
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
   "hash": "6ad9bbc",
   "owner": "MR",
   "files": [
    [
     "main.dart",
     172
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
   "hash": "6ad9bbc",
   "owner": "MR",
   "files": [
    [
     "functions/ai/index.ts",
     301
    ],
    [
     "migrations/20261205000000_init.sql",
     41,
     "MR",
     "494d8a5"
    ]
   ]
  }
 ],
 "risks": [
  {
   "id": "R1",
   "title": "Stores block our requests",
   "cause": "Stores use bot protection",
   "event": "Our requests get blocked",
   "effect": "Prices stop updating for those stores",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    16,
    20,
    9,
    9
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Retry with back-off, a per-store rate limit, bot-page detection, a hidden WebView and a 90-second cap per store. On 22 Dec 34 of 38 stores answered; the other four show a plain reason and keep their old prices."
  },
  {
   "id": "R2",
   "title": "Same product, different names",
   "cause": "Stores name products differently in Arabic and English",
   "event": "Offers are not grouped",
   "effect": "Unfair comparison",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    12,
    12,
    6,
    6
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Title clean-up, spec extraction and fuzzy matching, tested on real titles. The 20 Dec audit found the opposite case too: 16 GB and 32 GB versions were merged. RAM, storage, VRAM and CPU model now keep listings apart."
  },
  {
   "id": "R3",
   "title": "Payment fees we cannot confirm",
   "cause": "Payment fees are not published clearly",
   "event": "We use a wrong fee",
   "effect": "A wrong final price",
   "resp": "Reduce",
   "owner": "AS",
   "score": [
    15,
    15,
    12,
    12
   ],
   "status": "open",
   "happened": false,
   "handled": "Check each fee against real checkout pages and agree the allowed difference with the customer. The two checkout comparisons belong to the acceptance session; it was held on 20 Dec, but their result was not written down."
  },
  {
   "id": "R4",
   "title": "Team shrinks from six to five",
   "cause": "One member left at the start",
   "event": "Fewer hours",
   "effect": "Late delivery",
   "resp": "Accept",
   "owner": "MR",
   "score": [
    15,
    6,
    6,
    6
   ],
   "status": "closed",
   "happened": true,
   "handled": "Plan reset from 540 h to 450 h on 12 Nov, a 4-hour weekly buffer protected, nice-to-haves cut first."
  },
  {
   "id": "R5",
   "title": "Users see old prices",
   "cause": "Store prices change during the day",
   "event": "The app shows an old price",
   "effect": "Users miss real drops or trust us less",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    12,
    12,
    6,
    6
   ],
   "status": "controlled",
   "happened": false,
   "handled": "Cached prices show at once while every store refreshes in parallel, each labelled live or cached. Since 20 Dec an offer whose store never confirmed stock carries a “Stock not confirmed” tag."
  },
  {
   "id": "R6",
   "title": "No money for servers",
   "cause": "We have no budget",
   "event": "A scraping server and Redis cost money",
   "effect": "The backend never goes live",
   "resp": "Avoid",
   "owner": "MR",
   "score": [
    12,
    20,
    4,
    4
   ],
   "status": "closed",
   "happened": true,
   "handled": "Fetch on the phone, use the Supabase and Gemini free tiers, drop our own server (CR-1, CR-2). Cost is still EGP 0."
  },
  {
   "id": "R7",
   "title": "AI key inside the app",
   "cause": "The AI key ships inside the app",
   "event": "Someone extracts it",
   "effect": "Bills or abuse on our account",
   "resp": "Transfer",
   "owner": "MH",
   "score": [
    null,
    15,
    5,
    5
   ],
   "status": "controlled",
   "happened": false,
   "handled": "The key lives in Supabase secrets behind an Edge Function, never in the app or the repo; body size is capped at 8 MB."
  },
  {
   "id": "R8",
   "title": "Free AI quota is small",
   "cause": "We depend on the free tier",
   "event": "The assistant stops answering during the demo",
   "effect": "We lose AI marks",
   "resp": "Reduce",
   "owner": "MH",
   "score": [
    null,
    null,
    16,
    9
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Moved to Gemini Flash-Lite, which has a larger daily quota. AI searches now filter by category and price, so one question costs fewer calls. A recorded backup is ready."
  },
  {
   "id": "R9",
   "title": "Most code pushed from one account",
   "cause": "Most code was uploaded by the team lead",
   "event": "GitHub does not show who built what",
   "effect": "Contribution marks suffer",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    null,
    16,
    8,
    12
   ],
   "status": "open",
   "happened": true,
   "handled": "One owner per folder, each member commits their own part. On 23 Dec Mohamed, Mahmoud and Omar pushed their 1.2.4 files (6ad9bbc, c35a740, b2c93e6). Youssef’s and Ahmed’s 1.2.4 files are still to be pushed."
  },
  {
   "id": "R10",
   "title": "Keys committed by mistake",
   "cause": "Config or keys get committed",
   "event": "Secrets leak publicly",
   "effect": "Accounts misused",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    null,
    null,
    8,
    4
   ],
   "status": "controlled",
   "happened": true,
   "handled": "firebase_options.dart was public for 30 minutes on 2 Dec. Keys now live in an .env file that is never committed, and every table has row-level security."
  },
  {
   "id": "R11",
   "title": "Tests in a folder Flutter ignores",
   "cause": "Tests sat in tests/, not test/",
   "event": "A broken engine slips through",
   "effect": "Demo crash",
   "resp": "Reduce",
   "owner": "YN",
   "score": [
    null,
    null,
    12,
    4
   ],
   "status": "closed",
   "happened": true,
   "handled": "Moved to test/ on 8 Dec (a4e412c). The full suite now runs before every build."
  },
  {
   "id": "R12",
   "title": "Google Sign-In not set up",
   "cause": "The client ID is missing from the release build",
   "event": "The Google button stays hidden",
   "effect": "Google API marks at risk",
   "resp": "Reduce",
   "owner": "MH",
   "score": [
    null,
    null,
    9,
    2
   ],
   "status": "closed",
   "happened": false,
   "handled": "OAuth client created and the consent screen published on 20–21 Dec, with no billing account."
  },
  {
   "id": "R13",
   "title": "Live demo shows empty results",
   "cause": "Venue Wi-Fi or a store is down",
   "event": "The live demo shows nothing",
   "effect": "Demo marks lost",
   "resp": "Reduce",
   "owner": "YN",
   "score": [
    null,
    10,
    10,
    10
   ],
   "status": "open",
   "happened": false,
   "handled": "Warm the cache before the slot, phone hotspot, a 60-second screen recording. App 1.2.2 added a demo mode that answers from real prices saved on 22 Dec."
  },
  {
   "id": "R14",
   "title": "Camera or location refused",
   "cause": "The user refuses a permission",
   "event": "Scanner or delivery pricing cannot run",
   "effect": "The features look broken",
   "resp": "Reduce",
   "owner": "AS",
   "score": [
    null,
    6,
    2,
    2
   ],
   "status": "closed",
   "happened": false,
   "handled": "Both fallbacks shipped 8 Dec: pick a photo from the gallery, or choose your governorate and area by hand."
  },
  {
   "id": "R15",
   "title": "App freezes while stores sync",
   "cause": "Heavy work ran on the main thread",
   "event": "The screen froze for up to 0.6 s",
   "effect": "The app looks broken in the demo",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    null,
    null,
    null,
    12
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Found with a frame logger on 21 Dec. Products are now grouped on a background isolate, and idle redraws fell from about 60 to 13 a second."
  },
  {
   "id": "R16",
   "title": "PC builder accepts wrong RAM",
   "cause": "Titles leave out the RAM type and laptops look like parts",
   "event": "DDR3 or laptop RAM lands on a DDR5 board",
   "effect": "The user buys parts that do not fit",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    null,
    null,
    null,
    15
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Reported by a team member on 21 Dec. DDR3 and laptop RAM are now errors, a missing type is a warning, and laptops never land in a part slot."
  },
  {
   "id": "R17",
   "title": "Server fix not published",
   "cause": "A fix was written but not put on the live server",
   "event": "Anyone could call our AI function",
   "effect": "The free quota runs out for real users",
   "resp": "Reduce",
   "owner": "MR",
   "score": [
    null,
    null,
    null,
    12
   ],
   "status": "controlled",
   "happened": true,
   "handled": "Found and published on 22 Dec. A call without the app’s key now gets error 401, and calls are limited per address. We saw no abuse."
  }
 ],
 "stake": [
  {
   "id": "S1",
   "name": "Our customer",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Weekly WhatsApp check-in with a build to try; acceptance session held on 20 Dec. The result was not written down."
  },
  {
   "id": "S2",
   "name": "MS3106 tutor",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Charter approval, Week 12 rehearsal, feedback applied before the final."
  },
  {
   "id": "S3",
   "name": "Mobile Programming tutor",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Rubric mapped to code (document 10); every rubric line demoed live. Landscape feedback is in the app."
  },
  {
   "id": "S8",
   "name": "Our team",
   "inf": 3,
   "int": 3,
   "strat": "Manage closely",
   "how": "Weekly meeting, one owner per folder, commits under each member’s own account."
  },
  {
   "id": "S4",
   "name": "Shoppers in Egypt",
   "inf": 2,
   "int": 3,
   "strat": "Keep informed",
   "how": "Usability tests with friends who buy PC parts; a short survey on fees."
  },
  {
   "id": "S5",
   "name": "Egyptian stores",
   "inf": 3,
   "int": 1,
   "strat": "Keep satisfied",
   "how": "Rate limits per store, link to their own page, stop on block pages, no in-app buying."
  },
  {
   "id": "S6",
   "name": "Payment providers",
   "inf": 1,
   "int": 1,
   "strat": "Monitor",
   "how": "Re-check published fees at every risk review."
  },
  {
   "id": "S7",
   "name": "Platform providers",
   "inf": 2,
   "int": 1,
   "strat": "Monitor",
   "how": "Supabase and Google: watch quotas weekly, keep keys in Supabase secrets."
  },
  {
   "id": "S9",
   "name": "Other teams",
   "inf": 1,
   "int": 2,
   "strat": "Keep informed",
   "how": "We attend every slot and ask at least one question per team."
  }
 ],
 "sprints": [
  {
   "n": "Increment 0",
   "d": "28 Oct – 12 Nov",
   "t": "Prototype and Phase 1",
   "g": "Search and price engine prototype, Phase 1 deck",
   "stage": "Planning · Requirements",
   "ev": [
    "583dde6",
    "35d2572",
    "b123d55",
    "6b2af39"
   ],
   "done": true
  },
  {
   "n": "Increment 1",
   "d": "18 – 30 Nov",
   "t": "Rebuild the engine",
   "g": "Repo cleared; engine rebuilt as core, live and state",
   "stage": "Design · Build",
   "ev": [
    "fcb518b",
    "6746c01",
    "80471b9"
   ],
   "done": true
  },
  {
   "n": "Increment 2",
   "d": "1 – 3 Dec",
   "t": "Split by owner",
   "g": "Code split into folders; each member uploads their part",
   "stage": "Build · Testing",
   "ev": [
    "a99538e",
    "3782af1",
    "76f5f8a",
    "e18f40e",
    "6048c32"
   ],
   "done": true
  },
  {
   "n": "Increment 3",
   "d": "4 – 8 Dec",
   "t": "Cloud, AI and device features",
   "g": "Supabase, Gemini function, scanner, GPS, assistant, tests",
   "stage": "Build · Testing",
   "ev": [
    "494d8a5",
    "b023ea2",
    "a4e412c",
    "c22514c",
    "00be2b6"
   ],
   "done": true
  },
  {
   "n": "Increment 4",
   "d": "9 – 19 Dec",
   "t": "Stabilise",
   "g": "Bug fixing and the Phase 2 documents",
   "stage": "Testing · Review",
   "ev": [
    "6dbd8c9"
   ],
   "done": true
  },
  {
   "n": "Increment 5",
   "d": "20 – 23 Dec",
   "t": "Audit, polish and speed",
   "g": "App 1.1.0 to 1.2.4: audit fixes, Google Sign-In, landscape, buyer features",
   "stage": "Build · Testing",
   "ev": [
    "6ad9bbc",
    "c35a740",
    "b2c93e6"
   ],
   "done": true
  },
  {
   "n": "Increment 6",
   "d": "20 – 28 Dec",
   "t": "Show it",
   "g": "Customer session on 20 Dec, Week 12 rehearsal on 28 Dec",
   "stage": "Acceptance · Review",
   "ev": [],
   "done": true
  }
 ],
 "pdfs": [
  {
   "n": "01",
   "file": "01_Project_Charter.pdf",
   "title": "Project Charter",
   "blurb": "One-page baseline: objectives, scope, budget, milestones and change log.",
   "pages": 1,
   "kb": 78
  },
  {
   "n": "02",
   "file": "02_Gantt_Chart.pdf",
   "title": "Gantt Chart",
   "blurb": "All 19 activities, plan against actual, with six milestones.",
   "pages": 1,
   "kb": 118
  },
  {
   "n": "03",
   "file": "03_Network_Diagram_Critical_Path.pdf",
   "title": "Network Diagram & Critical Path",
   "blurb": "Activity-on-node network, forward and backward pass, 56-day critical path.",
   "pages": 1,
   "kb": 123
  },
  {
   "n": "04",
   "file": "04_Stakeholders.pdf",
   "title": "Stakeholders",
   "blurb": "Nine stakeholders, the power and interest grid, and the customer session plan.",
   "pages": 2,
   "kb": 139
  },
  {
   "n": "05",
   "file": "05_PERT_Estimates.pdf",
   "title": "PERT Estimates",
   "blurb": "Best, likely and worst case for 19 activities, and what the actual days taught us.",
   "pages": 2,
   "kb": 197
  },
  {
   "n": "06",
   "file": "06_Risk_List.pdf",
   "title": "Risk Log",
   "blurb": "Seventeen risks as cause → event → effect, scored at five reviews.",
   "pages": 3,
   "kb": 104
  },
  {
   "n": "07",
   "file": "07_SDLC.pdf",
   "title": "SDLC",
   "blurb": "Why Agile fits, evidence for each stage, and the seven increments.",
   "pages": 2,
   "kb": 102
  },
  {
   "n": "08",
   "file": "08_Progress_Report_and_Contribution.pdf",
   "title": "Progress Report & Contribution",
   "blurb": "Milestones, hours, 18 decisions and the per-member contribution table.",
   "pages": 3,
   "kb": 110
  },
  {
   "n": "09",
   "file": "09_Presentation_Run_Sheet.pdf",
   "title": "Presentation Run Sheet",
   "blurb": "Who says what in the ten minutes, and the backup plan for the live demo.",
   "pages": 1,
   "kb": 82
  },
  {
   "n": "10",
   "file": "10_Mobile_Programming_Evidence.pdf",
   "title": "Mobile Programming Evidence",
   "blurb": "Each rubric line matched to the code, who built it and its demo moment.",
   "pages": 2,
   "kb": 94
  }
 ],
 "news": {
  "releases": [
   [
    "1.1.0 – 1.1.3",
    "20–21 Dec",
    "Audit fixes: Arabic digits in prices, RAM and storage versions kept apart, a fake store product removed. Google Sign-In live."
   ],
   [
    "1.1.4 – 1.1.5",
    "21 Dec",
    "Landscape layout with a side rail and two columns, after tutor feedback."
   ],
   [
    "1.1.6 – 1.1.8",
    "21 Dec",
    "Fingerprint and Face ID unlock. Sort and price filters. Phone sign-in built, kept off until a free SMS option exists."
   ],
   [
    "1.1.9",
    "21 Dec",
    "Speed pass: no more freezes while stores sync. PC-builder RAM and laptop fixes."
   ],
   [
    "1.2.0 – 1.2.1",
    "22 Dec",
    "Bug hunt finished. Honest deal badge, “Coming soon” tag, best cart split, compare, saved builds, one-tap alerts."
   ],
   [
    "1.2.2",
    "22 Dec",
    "Demo mode for a talk with bad Wi-Fi, and a badge showing how much the cheapest store saves you."
   ],
   [
    "1.2.3 – 1.2.4",
    "22 Dec",
    "Shop buttons open the right product page. Smoother tabs. Back goes to Home first."
   ]
  ],
  "bugs": [
   [
    "Products mixed up",
    20
   ],
   [
    "Stores returning nothing",
    20
   ],
   [
    "Crashes and freezes",
    14
   ],
   [
    "Wrong or missing prices",
    13
   ],
   [
    "PC builder",
    11
   ],
   [
    "AI assistant",
    11
   ],
   [
    "Alerts and settings",
    9
   ],
   [
    "Sign-in and security",
    8
   ],
   [
    "Photos and names",
    7
   ],
   [
    "Search",
    6
   ],
   [
    "Arabic",
    4
   ],
   [
    "Stock",
    3
   ]
  ]
 },
 "hashes": {
  "00be2b6": "00be2b6f3b0c4c4740a4514ee414d580a7042d81",
  "053aa81": "053aa81c3c4889ad3ca8056a0f6b552f9b9af65c",
  "35d2572": "35d257286483d69c619b35a8812bb13f47aa7b92",
  "3782af1": "3782af1fa2ddee8011c7b30ae405ab181445cd74",
  "494d8a5": "494d8a5d9d0929d679221e683ff93bb9532bc2ea",
  "4ef523c": "4ef523cd53ac1670fd914c9b68cba6478295a9f5",
  "583dde6": "583dde66301b0d8033ec439e571bff7476a02d99",
  "6048c32": "6048c325971c9e0b684297ed28a44cf3993318e3",
  "6746c01": "6746c012cd4810f85e3ee7629802966393df079b",
  "6ad9bbc": "6ad9bbcb03fcc018d0538e16a2e26b9888fd3c2d",
  "6b2af39": "6b2af39789923fb5bb143a18814e2b9cca6d804e",
  "6dbd8c9": "6dbd8c957d82c2d4542951c7e7733a4f2d8ee699",
  "76f5f8a": "76f5f8aa981f70fea4df7b69e96ccd525c1a4682",
  "80471b9": "80471b9cec15eee97da50ae0bd10c21e38e51cef",
  "9379641": "9379641de6aacb2cf261084b0dcc7b5983496533",
  "a4e412c": "a4e412cd87f548582f5e49029c04666ff2679373",
  "a99538e": "a99538ea2065293132e94258f56b1fb44a4ca96e",
  "b023ea2": "b023ea2aa2f28991586bc4763619917ed03e6f06",
  "b123d55": "b123d55ba1e575c2a124c30a8bc2e31ee4ebe9d4",
  "b2c93e6": "b2c93e637f1676e1cd920ac63e06982ad39446ff",
  "c22514c": "c22514cb5710950a3f372d44d3fe66ea902e2e50",
  "c35a740": "c35a7405161bf002bc13bd60690b63b2e6459ee2",
  "c3765ff": "c3765ffa441b69b15ad9257472e47df273b3d0c3",
  "e18f40e": "e18f40e844c51c36b5105b7f642fe2772e564ebf",
  "fcb518b": "fcb518bd2c9ac6dc1b14c6080a78c8fc9fa7a1b7"
 },
 "status": "2026-12-28",
 "finish": 56,
 "crit": [
  "A",
  "B",
  "C",
  "E",
  "F",
  "I",
  "J",
  "P",
  "S",
  "R"
 ],
 "cpsd": 3.82,
 "cpvar": 14.56,
 "repo": "https://github.com/mohrabiea2252008-ctrl/Sa3ar"
};
