# Yilugnta: Design System

- **Version:** 0.1 (draft for approval)
- **Date:** 2026-12-20
- **See it:** [mockups.html](mockups.html), a throwaway prototype. None of its code goes into the app.

## 1. The idea: everyone is watching you

Yilugnta is the feeling of being looked at. So the whole identity is built on **eyes**: large, almond-shaped, boldly outlined, glancing sideways. The style borrows the outlines and eyes of traditional Ethiopian painting. It never copies religious figures or scenes.

- Characters' eyes follow the card while the player drags it.
- A crowd of eyes fills the home screen.
- Undiscovered titles show closed eyes.

## 2. Color

| Name | Value | Use |
|---|---|---|
| Sun | `#f6b81c` | Background of every screen |
| Ink | `#1c1411` | Text, outlines, main button |
| Paper | `#fffdf7` | Cards and buttons |
| Blue | `#1b4db1` | Meter fill, focus outline |
| Red | `#c92f1c` | Low meter, collapse endings |
| Sky `#a9d3ea`, Leaf `#2f7d4f`, Pink `#f3a6a0` | | Picture backgrounds and notes |

Measured text contrast: ink on sun 10.2, ink on paper 17.8, ink on sky 11.4, white on ink 18.1. WCAG AA asks for 4.5.

**Rules:** flat color only. Never place red text on sun. Version 1 has one theme and no dark mode.

## 3. Type

Noto Sans Ethiopic, two weights: **500** for reading and **900** for titles.

| Use | Size |
|---|---:|
| Logo | 68 px |
| Ending title | 27 px |
| Screen title, main button | 20 px |
| Situation | 19 px, line height 1.55 |
| Answers | 15 px |
| Smallest text | 13 px |

Amharic letters are dense, so situations get larger text and more line spacing than Latin text needs.

## 4. Shape and space

- 3 px ink outline on every object. No shadows, blur or gradients.
- Corners: 22 px for cards, 14 px for buttons.
- Spacing in steps of 4 px; 16 px screen margin.
- Buttons are at least 48 px high.

## 5. Components

| Component | Behavior |
|---|---|
| **Situation card** | Picture above, text below. Follows the finger and tilts. Past 90 px it answers; before that it springs back. |
| **Answer preview** | From 24 px of drag, the answer shows over the picture and dots mark the meters that will change. Direction stays hidden. |
| **Answer buttons** | No on the left, yes on the right, **styled the same** so neither looks correct. |
| **Meter** | Bar with a name. Below 20 it turns red, its name turns bold and gains "!", so color is never the only signal. |
| **Main button** | Ink background. At most one per screen. |
| **Title tile** | Solid with open eyes when found; dashed with closed eyes when not. |

## 6. Motion

| Motion | Time |
|---|---:|
| Card leaves | 280 ms |
| Card springs back | 200 ms |
| Meter changes | 350 ms |
| Eyes move | 150 ms |

Motion only answers something the player did. With reduced motion turned on, everything changes instantly.

## 7. Screens

| Screen | Main action | Special states |
|---|---|---|
| Home | Continue or start | First visit: only "Start". No saved run: no "Continue". |
| Game | Answer the situation | Reaction text appears briefly after an answer |
| Ending | Send to a friend | Survival uses a leaf background with open eyes; no "came back" note if nothing did |
| Collection | Look at titles | Empty: all eyes closed, with "Finish a month to earn your first title" |
| Settings | Change language | "Delete everything" asks for confirmation |

**Loading:** the background color and logo appear first, with no spinner. If loading fails, show a plain message and a retry button.

**Short phones:** the picture shrinks first. Text and buttons never shrink.

## 8. Characters

Faces are drawn in code from shared parts: skin, hair, clothing, eyebrows, mouth. This keeps them small and consistent. Version 1 needs about 10 characters. The mockup has four: friend, classmate, mother, uncle.

Characters vary in skin tone, age and clothing, but nothing in the drawing or text should label anyone's ethnicity or religion.

## 9. Voice

Short, dry and a little guilty. The player is never scolded.

- Yes: "ሁሉም ይወደኛል። ታክሲ ግን በፍቅር አይሄድም።" (Everyone loves me. The taxi doesn't run on love.)
- No: "You should learn to set boundaries."

## 10. Checked and not yet checked

**Checked in the mockup:** swipe, short drag, buttons, arrow keys, answer preview, both languages, and no cut-off text at 360 px wide.

**Not yet checked:**
- Noto Sans Ethiopic on screen. The preview blocked it and showed a fallback font.
- Real phones, and phones shorter than 700 px.
- Screen readers.
- The Amharic wording, which needs a native reader.
- The reaction, first-visit, empty, survival and error states, which are described here but not drawn.
