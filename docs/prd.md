# Yilugnta (ይሉኝታ): Product Requirements Document

- **Version:** 0.1 (draft for approval)
- **Date:** 2026-12-20
- **Related:** [Decision log](decisions.md), [Paper test](paper-test.md)

## 1. Summary

Yilugnta is a short comedy game about surviving Ethiopian social pressure. The player is a university student with 30 days until the next money from home. Each day brings one situation and two possible answers. Choices affect four meters, and people remember them.

**Goal of version 1:** prove that people find it funny, finish a run, and want another one.

## 2. Audience

The first audience is Ethiopian university students on Android phones, often with limited data. Young workers, teenagers and the diaspora come second. When their needs conflict, students win.

## 3. Game rules

All numbers are starting values. They will be tuned by simulation and playtesting.

### 3.1 Meters

| Meter | Start | Meaning |
|---|---:|---|
| ብር (money) | 45 | What is left until day 30 |
| ክብር (reputation) | 45 | What people on campus think |
| ቤተሰብ (family) | 45 | How family feels about you |
| ሰላም (peace of mind) | 45 | How much you can still take |

- Each meter runs from 0 to 100 and cannot go outside that range.
- Effects come in three sizes: small (5), medium (10) and large (20).
- The run ends at once when any meter reaches 0.
- If several reach 0 together, the ending is chosen in the order of the table above.

### 3.2 Days

- A run lasts 30 days with one situation per day.
- The player wins by answering day 30 with every meter above 0.

### 3.3 Favors come back

- A choice can schedule a follow-up situation 3 to 8 days later.
- A due follow-up always appears before a random situation.
- If two are due on the same day, the older one appears first and the other moves to the next day.
- A follow-up due after day 30 is dropped.
- A follow-up must mention the earlier choice, so the player sees the connection.

### 3.4 The price of a good name

When reputation is 80 or higher, situations where someone asks for something become more likely. High reputation never ends a run; it attracts requests.

### 3.5 Choosing the next situation

1. Show a due follow-up if there is one.
2. Otherwise pick at random from situations whose conditions are met.
3. Never repeat a situation within a run.
4. Prefer situations that did not appear in the previous run.

### 3.6 Fairness

- Neither answer may be better than or equal to the other on every meter.
- "No" must not become the correct answer. Across all situations, always saying yes and always saying no should both usually lose.
- **Tuning target:** a thoughtful first-time player survives roughly 1 run in 4.

### 3.7 Endings

There are 12 endings, each with a funny title and one line of text.

| Result | Rule | Count |
|---|---|---:|
| Early collapse | One per meter, on days 1 to 14 | 4 |
| Late collapse | One per meter, on days 15 to 30 | 4 |
| Survival | Based on the highest meter at the end, ties in table order | 4 |

## 4. Version 1 features

| ID | Feature | Done when |
|---|---|---|
| F1 | Play a run | A player can go from start to an ending under the rules in section 3 |
| F2 | Answer a situation | Swipe, on-screen buttons and keyboard all work; a short drag returns the card without answering |
| F3 | Choice preview | While dragging, the answer text shows, along with which meters will change but not the direction |
| F4 | Reaction | After each answer, a short reaction appears and the meters visibly change |
| F5 | Ending | The player sees a title, the day reached, final meters and the choice that came back to hurt them, if any |
| F6 | Share | The result becomes an image offered through the phone's share menu, or saved where sharing is unsupported |
| F7 | Title collection | Found endings stay visible; undiscovered ones appear locked |
| F8 | Resume | Closing the app mid-run and reopening it returns to the same day |
| F9 | Language | Amharic and English can be switched at any time without losing the run |
| F10 | Form of address | Amharic players choose አንተ or አንቺ once and can change it later |
| F11 | Offline play | After the first full visit, the game opens and plays without a connection |
| F12 | Learn by playing | The first run teaches swiping and meters without a separate tutorial screen |

**Screens:** Home, Game, Ending, Collection, Settings.

## 5. Content requirements

- **Amount:** 120 situations: about 90 standalone and 30 follow-ups.
- **Themes:** friends and money, family, campus life, food and hosting, neighborhood and transport.
- **Length:** at most 160 characters for a situation and 30 for an answer, in both languages.
- **Voice:** situations are told in the first person ("my friend asked me to..."). This reads like a story being shared, and it avoids most gendered forms in Amharic. Where a line must address the player directly, it needs both forms.
- **Amharic is not a translation.** The joke must work in Amharic first; English explains it to others.
- **Review:** a native speaker must read every Amharic line before release.
- **Boundaries:** no jokes about ethnicity, religion, politics or real private people; no betting content.

## 6. Quality requirements

| Area | Requirement |
|---|---|
| Data | First full download at most 500 KB compressed, fonts included |
| Speed | Playable within 5 seconds on a slow 3G connection, measured with browser throttling |
| Screens | Works from 320 px wide, in portrait, without horizontal scrolling |
| Accessibility | WCAG 2.2 AA contrast, full keyboard play, screen reader labels, reduced motion respected |
| Privacy | No account, tracking or personal data; progress stays on the device |
| Reliability | Damaged or outdated saved data leads to a clean start, never a broken screen |
| Cost | No paid service is needed to develop or play |

## 7. Not in version 1

- Accounts, servers, leaderboards and "68% of players also paid"
- Other characters and holiday editions
- Player-submitted situations
- Music and sound
- App store releases
- Other Ethiopian languages, although the design must not block them

## 8. Measuring success

Version 1 has no tracking, so we measure by watching 10 people play.

| Question | Target |
|---|---|
| Do they finish the first run? | 7 of 10 |
| Do they start a second without being asked? | 6 of 10 |
| Can they name a choice that came back? | 7 of 10 |
| Do they share or show a result to someone? | 4 of 10 |

If fewer than 4 of 10 start a second run, we fix the content and rules before adding any feature.

## 9. Risks

| Risk | Response |
|---|---|
| Writing is not funny | Paper test before game code |
| 120 situations take too long to write | Build the game with 30, then grow the set in batches |
| Amharic sounds unnatural | Native review is a release requirement |
| Outcomes feel random | Show the earlier choice in follow-ups and on the ending screen |
| Name conflicts with existing work | Check before public launch |

## 10. Open questions

1. Who besides the author will review the Amharic?
2. Should the student have a name, or stay "I"? **Default:** stay "I".
3. Is a specific university named? **Default:** no, use a fictional campus.
