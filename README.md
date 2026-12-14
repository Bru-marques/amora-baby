# Amora Baby

**Log a feed, a nap or a diaper in one tap, and share the baby's day with your partner.**

A baby tracker built end to end, from idea to working app, with AI as a teammate: product research, a PRD, 40+ reviewed screen designs and the code, all in the open.

<p align="center">
  <img src="docs/mockups/12-Main.png" width="200" alt="Home screen: last activities and three log buttons" />
  <img src="docs/mockups/16-FeedTimer.png" width="200" alt="Feed timer with left and right side" />
  <img src="docs/mockups/23-TodaySummary.png" width="200" alt="Today timeline with a friendly summary" />
  <img src="docs/mockups/38-V2-DoctorReportPDF.png" width="200" alt="Doctor report PDF (Version 2)" />
</p>

> **Status:** designs approved, Version 1 in development. Follow the progress in the [build diary](docs/build-diary.md).

## Why this project

I'm a software developer, and I built this to practise two things companies now expect:

- **Working with AI agents** on a real product, not a tutorial: planning, designing, coding and reviewing with Claude and Claude Code.
- **Product thinking:** research, clear scope, trade-offs, and saying "not now" to good ideas.

The app is a learning and portfolio project. It is not planned for the app stores.

## Key product decisions

| Decision | Why |
|---|---|
| Home splits "what happened" from "what to do" | Information never looks like a button. Home went through 8+ versions to get here. |
| Every entry shows **who logged it** | Shared care is the main difference from other trackers. |
| Facts, not guesses | Version 1 shows only what parents logged. Estimates wait for Version 2 and are clearly labelled. |
| Fix the time with one tap (−10, −20, −30 min) | Parents often log late. This replaced a separate "add past entry" screen. |
| Consent is its own step | Baby logs are health data under GDPR (Art. 9). |
| Version 1 first, Version 2 later | A small, solid core before extra features. |

All screens, with the reason behind each one, are in [docs/mockups](docs/mockups/README.md).

## Security and privacy

Baby logs are health data about a child, so privacy is designed in from the start, not added at the end:

- Checked against **OWASP MASVS**, the industry standard for mobile app security
- Only the data the app needs, with consent, export and full deletion (GDPR)
- Row Level Security on every table, plus attack tests that try to read another family's data
- Sample data only until the security checks pass
- No secrets in the repo, no health data in logs or notifications

Full plan and checklist per milestone: [docs/security.md](docs/security.md)

## Roadmap

**Version 1**
- [ ] 1. Log on one phone: Home, feed, sleep and diaper timers, offline storage
- [ ] 2. See the day: Today timeline, summary, edit and delete
- [ ] 3. Share it: sign-in, consent, sync, partner sharing
- [ ] 4. Polish: reminders, tips, settings, data export
- [ ] 5. Show it: web demo, tests with 5 parents, case study

**Version 2:** doctor report (PDF), nap estimate, growth chart, family roles, more children, widgets and watch.

## Tech stack

| Area | Choice |
|---|---|
| App | [Expo](https://docs.expo.dev) with Expo Router, React Native, TypeScript (strict) |
| Data | expo-sqlite, offline first; [Supabase](https://supabase.com/docs) (EU region, Row Level Security) for sync |
| Tests | Jest and React Native Testing Library |
| Dev environment | GitHub Codespaces, preview with Expo web |
| AI | Claude for product and design work, Claude Code for coding, guided by [CLAUDE.md](CLAUDE.md) |

## How AI is used here

- **CLAUDE.md** gives the coding agent the product principles, scope, design tokens and working rules.
- **Screen designs** in `docs/mockups/` are the visual reference the agent builds from.
- **Build diary:** after each step I note what we did, what the AI got wrong and what I decided.

## Run it

Coming with milestone 1. It will run in a GitHub Codespace or locally with:

```bash
npm install
npx expo start --web
```

## About me

**Bruna Marques**, software developer, based in Ireland.
[LinkedIn](https://www.linkedin.com/in/bruna-r-marques) · [Case study](#)
