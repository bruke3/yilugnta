# Decision log

Each entry records what was decided, why, and what would make us change it.
"Proposed" entries become "Accepted" when the phase that introduced them is approved.

## 001: Build Yilugnta (ይሉኝታ)

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Build a comedy decision game about surviving Ethiopian social pressure.
- **Why:** Highest score of 18 concepts (38/40, our own judgment). It is fun alone, works offline and needs no server at first.
- **Alternatives:** Min Yilal? (daily survey game), Wagaw Sint New? (haggling duel).
- **Revisit if:** The paper test fails (see 006).

## 002: A run is one 30-day month

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** The player tries to reach day 30, at about one situation per day.
- **Why:** It gives a clear goal, a short session and a natural money squeeze.
- **Revisit if:** Playtest runs feel too long or too short.

## 003: Favors come back

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** People remember choices. Saying yes can invite a bigger request later; saying no can be repaid in kind.
- **Why:** This is the signature mechanic, and what separates the game from a plain swipe game.
- **Revisit if:** Players do not notice the connection between choices.

## 004: The first character is a university student

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Launch with one character and one complete world.
- **Why:** It matches the first audience and the author's own experience.
- **Revisit if:** Testers outside university do not relate to it.

## 005: Content boundaries

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** No jokes about ethnicity, religion, politics or real private people. No betting, cash prizes or paid chances.
- **Why:** The joke is the situation, never a group of people. Gambling harm among young people is a real local concern.

## 006: Paper test before game code

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Try 10 situations on at least 5 people before Phase 6.
- **Pass:** At least 3 of 5 laugh or argue about a choice, and at least 3 of 5 offer a story of their own.
- **Why:** Writing quality is the largest risk, and paper is the cheapest way to test it.
- **Result:** Passed, as reported by the author on 2026-12-20. Individual answers were not recorded.

## 007: Situations are told in the first person

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Write "my friend asked me..." instead of "your friend asks you...". Players also choose አንተ or አንቺ for lines that must address them.
- **Why:** Amharic "you" is gendered. First person avoids writing most situations twice and sounds like someone telling a story.
- **Revisit if:** Testers feel the story is about someone else.

## 008: Version 1 has no server, accounts or tracking

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Everything runs and is saved on the player's device.
- **Why:** It is free, private and works offline. The first question is whether the game is fun, which we can learn by watching people play.
- **Cost:** No usage statistics, and progress does not move between devices.
- **Revisit if:** Playtest targets are met and we start the social layer.

## 009: High reputation attracts requests

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** At reputation 80 or higher, requests become more likely. Only an empty meter ends a run.
- **Why:** It makes a good name costly without a confusing "too high" loss.
- **Revisit if:** Simulation shows that it makes runs unwinnable or has no effect.

## 010: Static web app with Vite and React, not Next.js

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Build plain static files that run in the browser and install like an app.
- **Why:** Version 1 has no server work. Static files are cheap to host, work offline and open from a Telegram link.
- **Revisit if:** We need many public pages that search engines must read.

## 011: The game engine is separate from the interface

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Game rules are plain TypeScript functions with no React or browser code.
- **Why:** Rules can be tested alone and simulated thousands of times to tune difficulty.
- **Cost:** Slightly more structure than putting the rules inside components.

## 012: Randomness is repeatable

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Use a seeded generator stored in the game state instead of `Math.random()`.
- **Why:** The same seed and answers give the same run, so bugs can be replayed and tests are reliable.

## 013: Oxlint instead of ESLint

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Check code with Oxlint.
- **Why:** typescript-eslint 8.76.0 requires TypeScript below 6.1, and the current version is 7.1.2.
- **Revisit if:** We need a rule that only ESLint offers and it supports our TypeScript version.

## 014: The visual identity is "everyone is watching"

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Bold outlines, flat color on a yellow background, and large sideways eyes that follow the card.
- **Why:** It shows the feeling the game is about, and it draws on Ethiopian painting without using religious images.
- **Revisit if:** Testers find the eyes unpleasant or connect them to religious art.

## 015: Yes and no look the same

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** Both answer buttons share one style.
- **Why:** Highlighting one would suggest a correct answer and break the fairness rule.

## 016: One theme, no dark mode in version 1

- **Date:** 2026-12-20
- **Status:** Accepted
- **Decision:** The yellow theme is used everywhere.
- **Why:** The color is the identity, and a second theme doubles design checks.
- **Revisit if:** Players say it is too bright at night.

## 017: Browser tests use Microsoft Edge

- **Date:** 2026-12-20
- **Status:** Accepted (routine setup choice)
- **Decision:** Playwright uses the Edge already installed on Windows.
- **Why:** It avoids downloading another browser. Edge shares its engine with Chrome on Android.
- **Cost:** The tests need Edge, and they do not cover Safari or Firefox.

## 018: Keep vite-plugin-pwa 2.0.0 despite audit warnings

- **Date:** 2026-12-20
- **Status:** Accepted (routine setup choice)
- **Decision:** Do not run `npm audit fix --force`, which would force version 1.1.0.
- **Why:** The 4 moderate warnings concern file matching (glob and minimatch) during our own build. `npm audit --omit=dev` finds no problems in what players receive.
- **Revisit if:** A fixed version is released, or a warning affects the shipped code. Check again in Phase 9.

## 019: Meters start at 45, not 60

- **Date:** 2026-12-20
- **Status:** Accepted (tuning)
- **Decision:** Every meter starts at 45.
- **Why:** At 60, a simulated thoughtful player survived about 70% of runs. The target is about 25%, and 45 was the only value tried that passed the balance test.
- **Limit:** The simulated player is a rough guess at how people play. It also depends on the current 44 situations.
- **Revisit if:** Real players survive much more or less than 1 run in 4, or a new batch of situations fails the balance test.

## 020: Fit tests also check the portrait

- **Date:** 2026-12-22
- **Status:** Accepted (routine)
- **Decision:** The browser tests check that every screen fills the phone and that the portrait is at least 70 px tall, not only that nothing is cut off.
- **Why:** A missing space between two style names hid every portrait, and the old tests still passed.

## 021: The shared result is only an image

- **Date:** 2026-12-22
- **Status:** Accepted (routine)
- **Decision:** Share one 1080 by 1350 picture with the title, day, meters and portrait. It is drawn on the device, with no link or message text.
- **Why:** The game has no public address yet, and a picture works in every chat app.
- **Revisit if:** The game is online. Then add its address, so that people who see the picture can play.

## 022: All 120 situations are written before the playtest

- **Date:** 2026-12-22
- **Status:** Accepted
- **Decision:** Add the remaining 76 situations at once: 56 standalone and 20 follow-ups. Meters still start at 45.
- **Why:** The author approved the first 44 and asked to continue. A simulated thoughtful player survives about 27% of runs, so no retuning was needed.
- **Not done:** Claude wrote the new Amharic, and a native speaker has not read it yet. The PRD requires that before release.
- **Revisit if:** Playtesters stop laughing, or recognize the same joke twice.
