# Yilugnta: Technical Architecture

- **Version:** 0.1 (draft for approval)
- **Date:** 2026-12-20
- **Related:** [PRD](prd.md), [Decision log](decisions.md)

## 1. Overview

Yilugnta is a static web app. The browser downloads it once, then runs everything locally. There is no server of ours.

```
 content (situations, endings)  --->  engine (game rules)
                                          ^      |
                                   answer |      | new state
                                          |      v
 storage (saved run, titles)   <--->  app (React screens)
```

**The main rule:** the engine knows nothing about React, the browser or languages. It receives a state and an answer, and returns a new state. This lets us test rules without a screen and simulate thousands of runs.

## 2. Technology

Versions are the latest on the npm registry on 2026-12-20. Exact versions are locked during setup.

| Need | Choice | Version | License | Why |
|---|---|---|---|---|
| Runtime for development | Node.js LTS | 26.15.1 | MIT | Required by the build tools |
| Language | TypeScript, strict mode | 7.1.2 | Apache-2.0 | Catches wrong situation IDs and missing cases early |
| Interface | React | 19.3.1 | MIT | Component model, widely used, worth learning |
| Build tool | Vite | 8.4.4 | MIT | Fast, produces plain static files |
| Styling | Tailwind CSS | 4.3.5 | MIT | Small output and consistent design values |
| Offline | vite-plugin-pwa | 2.0.0 | MIT | Generates the offline cache from the build |
| Content checks | Zod | 4.6.7 | MIT | Validates situations in tests; never sent to players |
| Unit tests | Vitest | 5.1.2 | MIT | Shares Vite's setup |
| Browser tests | Playwright | 1.66.1 | Apache-2.0 | Tests real swiping, offline play and reloads |
| Code checks | Oxlint | 1.98.0 | MIT | Does not depend on the TypeScript version |
| Font | Noto Sans Ethiopic | 5.3.1 | OFL-1.1 | Amharic and Latin, self-hosted |

### Considered and rejected

| Option | Reason |
|---|---|
| Next.js | Its main strengths need a server or many pages. We have neither. |
| Supabase or a database | Nothing in version 1 needs shared data. |
| React Native | Needs app stores to reach players. A web link can be opened from Telegram. |
| Redux, Zustand | One game state in one place; React's `useReducer` is enough. |
| Animation library | One draggable card; pointer events and CSS can do it with no download cost. |
| Translation library | Two languages and few labels; a typed object is enough. |
| ESLint with typescript-eslint | Version 8.76.0 supports TypeScript below 6.1 only, and we use 7.1. |

## 3. Folder structure

```
src/
  engine/     Game rules. Plain TypeScript, no React, no browser features.
  content/    Situations and endings as data, in Amharic and English.
  storage/    Saving and loading, with checks for damaged data.
  i18n/       Button labels and other interface text.
  features/   One folder per screen: home, game, ending, collection, settings.
  ui/         Shared pieces: button, meter, dialog.
  app/        Starts the app and switches screens.
tests/        Browser tests.
docs/         Product and technical documents.
```

Imports go one way. `engine` imports nothing from the other folders; `content` may import engine types; `features` may use everything except each other.

## 4. Core data

```ts
type Meter = 'money' | 'reputation' | 'family' | 'peace'
type Size = -20 | -10 | -5 | 5 | 10 | 20
type Text = { am: string | { m: string; f: string }; en: string }

type Answer = {
  label: Text
  reaction: Text
  effects: Partial<Record<Meter, Size>>
  followUp?: string             // comes back 3 to 8 days later
}

type Situation = {
  id: string
  who: Character                // whose portrait is on the card
  isRequest: boolean            // more likely at reputation 80+
  text: Text
  yes: Answer
  no: Answer
}

type RunState = {
  day: number                   // 1 to 30
  meters: Record<Meter, number>
  currentId: string
  currentCauseDay?: number      // set when this situation is a follow-up
  seenIds: string[]
  previousRunIds: string[]      // situations to avoid when possible
  scheduled: { id: string; dueDay: number; causeDay: number }[]
  history: { id: string; choice: 'yes' | 'no'; causeDay?: number }[]
  rng: number                   // position in the random sequence
  ending?: EndingId
}
```

`Text.am` holds one string normally, and two when አንተ and አንቺ need different lines.

## 5. Engine

```ts
startRun(seed, deck, previousRunIds): RunState
answer(state, 'yes' | 'no', deck): RunState
```

`answer` does these steps in order:

1. Apply effects and keep meters within 0 to 100.
2. Record the answer and schedule any follow-up.
3. If a meter is 0, set the collapse ending.
4. Otherwise, if it was day 30, set the survival ending.
5. Otherwise move to the next day and choose a situation.

**Repeatable randomness.** The engine does not call `Math.random()`. It uses a small generator whose position is stored in the state. The same seed and answers always give the same run, so bugs can be replayed. It also makes a shared daily challenge possible later.

## 6. Saving

- Saved in `localStorage`: the current run, found titles, language, form of address and the last run's situations.
- Saved after every answer, so closing the app loses nothing.
- Saved data includes a version number. Loading checks the shape and confirms that situation IDs still exist. If the run fails, only the run is discarded; titles and settings are checked separately.
- If storage is unavailable, the game still works for that visit.

## 7. Screens and navigation

Five screens use the URL hash, such as `#/game`. This makes the phone's back button work and needs no server configuration or routing library.

## 8. Offline and updates

- The first visit stores all app files. Later visits open from the device.
- A new version downloads in the background and applies the next time the game starts, never during a run.

## 9. Sharing

1. Draw the result onto a canvas as soon as the ending appears. Browsers open the share menu only right after a tap, so the image must be ready by then.
2. If the phone supports sharing files, open its share menu.
3. Otherwise save the image as a download. Closing the share menu saves nothing.

Some in-app browsers, possibly including Telegram's, may limit sharing or downloads. This must be tested on a real phone.

## 10. Size budget

| Part | Budget (compressed) | Basis |
|---|---:|---|
| Fonts, 2 weights, 2 scripts | 170 KB | Measured: 167.7 KB |
| JavaScript | 120 KB | Estimate |
| Situations and endings | 50 KB | Estimate |
| Styles, icons, images | 60 KB | Estimate |
| **Total** | **400 KB** | Leaves 100 KB of the PRD's 500 KB limit |

## 11. Testing

| Level | What it proves |
|---|---|
| Engine tests | Every rule in PRD section 3, including ties, clamping and day 30 |
| Content tests | Unique IDs, both languages, length limits, valid follow-ups, the fairness rule |
| Simulation (`balance.test.ts`) | Thousands of runs with always-yes, always-no, random and careful players, to tune difficulty |
| Storage tests | Damaged, old and missing data lead to a clean start |
| Browser tests | Full run, swipe, keyboard, reload mid-run, language switch, offline |

A simulated "careful player" is only a rough guide. Real playtests decide the final difficulty.

## 12. Security and privacy

- No accounts, secrets, forms or personal data.
- Text is shown through React, which escapes it. Raw HTML insertion is not allowed.
- A content security policy permits only our own files. No outside scripts, fonts or trackers.
- Dependencies are locked and checked with `npm audit`.
- Anyone can edit their own saved game. That is harmless now, but a future leaderboard could not trust results from the device.

## 13. Hosting

The build is a folder of static files, so any static host works. GitHub Pages and Cloudflare Pages both offer free plans with limits that can change, so we will check them in Phase 10. Development and play on your own computer need no host.

## 14. Room for later

| Future feature | What changes |
|---|---|
| "68% of players also paid" | A small server that receives anonymous answers; the engine stays the same |
| New characters | A new content set |
| Daily challenge | A seed based on the date |
| Another language | A new field in `Text` and new labels |

We are not building any of these now.

## 15. Setup status

Node.js 26.15.1 and Git 2.56.1 were installed on 2026-12-20. The current build downloads about 285 KB: 173 KB of fonts, 103 KB of JavaScript (including all 120 situations) and 4 KB of styles, plus small files.
