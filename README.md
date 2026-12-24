# ይሉኝታ (Yilugnta)

A comedy game about surviving Ethiopian social pressure. You're a student with 30 days until your next money, and everyone is watching.

**Status:** playable. A full month works from day 1 to an ending, with 120 situations and 12 endings. The result can be shared as an image. The author has approved the Amharic of the first 44 situations; the other 76 still need a native reader. Sharing still needs a test on real phones.

## Run it

You need Node.js 22.12 or newer.

```powershell
npm install
npm run dev
```

Open the address it prints, normally `http://localhost:5173`.

If PowerShell says running scripts is disabled, use `npm.cmd` instead of `npm`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app and updates it as you edit |
| `npm run test` | Runs the fast tests |
| `npm run test:browser` | Builds the app and tests it in Microsoft Edge |
| `npm run lint` | Looks for common mistakes |
| `npm run build` | Checks types and creates the final files in `dist/` |
| `npm run check` | Runs everything above except `dev`. Use it before a commit. |

## Where things are

| Folder | Contents |
|---|---|
| `src/app` | Starts the app and chooses the screen |
| `src/engine` | Game rules, with no screen code |
| `src/content` | Situations and endings, in Amharic and English |
| `src/features` | One folder per screen |
| `src/ui` | Pieces shared between screens |
| `src/i18n` | Interface text in Amharic and English |
| `src/storage` | What is saved on the device |
| `tests` | Browser tests |
| `docs` | Product, architecture and design documents |

## Documents

- [Product requirements](docs/prd.md)
- [Architecture](docs/architecture.md)
- [Design system](docs/design/design-system.md)
- [Decision log](docs/decisions.md)
- [Paper test](docs/paper-test.md)

## Credits

Noto Sans Ethiopic is licensed under the SIL Open Font License 1.1.
