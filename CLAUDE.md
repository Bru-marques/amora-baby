# Amora Baby

A baby tracker: parents log feeds, sleep and diapers in one tap and share the day with a partner.

## About this project

- A portfolio project by a software developer, practising AI-assisted development and product management.
- The process matters as much as the app: keep decisions, mistakes and lessons visible in `docs/build-diary.md`.
- Not planned for a store launch. The target is a working demo (Expo web link and a short video).
- Built in two stages: Version 1 (core app) first, then Version 2 (extra features).

## How to work on this repo

- Ask before any decision that changes scope, design, data model or dependencies. Offer options with a recommendation.
- Plan first, then code. Small steps, small commits with clear messages.
- Explain what you did in simple, short English.
- Base technical choices on current official docs (Expo, React Native, Supabase). Say which doc you used.
- After each step, add 2 to 4 lines to `docs/build-diary.md`: what we did, what the AI got wrong, what was decided.

## Designs

- Approved screens are in `docs/mockups/` as PNG files, numbered in user order (for example `12-Main.png`).
- `docs/mockups/README.md` lists every screen and why it looks the way it does.
- Match the mockup for the screen you build. If something is unclear or missing (empty, error or loading states), ask before inventing it.
- Version 2 screens are in the same folder. Do not build them until Version 1 is done.

## Product principles (check every screen against these)

1. One tap to log. Feed, Sleep and Diaper are always one tap from Home.
2. Buttons look like buttons: solid, coloured, with a verb. Information is never styled like an action.
3. Nothing appears twice. Home shows the last of each activity; Today shows the full day.
4. Facts, not guesses. Version 1 shows only what was logged. Estimates come in Version 2 and are clearly labelled.
5. Consistent everywhere: one theme (dark mode switches the whole app), 24-hour clock or the phone's setting, same units.
6. Explain only the why. Tooltips only where a reason is needed (consent, corrected age, pause).
7. Shared care: every entry shows who logged it.

Accessibility: text 15px minimum, tap targets 44px minimum, WCAG AA contrast.
Wording: never describe users as "tired parents" in the UI or docs.

## Security and privacy rules

The app handles health data about children. Follow `docs/security.md` and these rules:

- Never commit secrets. Keys go in `.env` (git-ignored) or Codespaces secrets. Only the Supabase publishable (anon) key may be in app code; never the service role key.
- Every Supabase table gets Row Level Security and its policies in the same migration, plus a test that one family cannot see another family's data.
- Store tokens with Expo SecureStore, never in plain storage.
- Never put health data in logs, error messages, analytics or notifications.
- Use only sample data (baby "Leo") in code, tests, seeds and demos.
- For every feature that reads or writes shared data, also write a test that tries to misuse it (no sign-in, another user's ID, an expired invite).
- Collect only the data listed in `docs/security.md`. Ask before adding any new data, permission or third-party package.
- When a checklist item in `docs/security.md` is done, tick it in the same commit.

## Version 1 scope (from the PRD)

- Must: Home (last activities + log buttons), feed (breast timer with sides and pause, bottle ml, pump), sleep timer with "Woke up" time check (-10/-20/-30 min), diaper (wet/dirty/both + note), "When" time picker on every log, offline storage, Today timeline (newest first, start/end/duration, who logged, summary dropdown), edit and delete with Undo, sign-in (Apple, Google, email code) and consent step.
- Should: partner sharing with "who logged", reminder after each feed (2 to 4 h).
- Could: tips, export (spreadsheet).

## Version 2 scope (after Version 1)

Nap estimate, doctor report (PDF), growth chart, family roles, more than one child, widgets, watch app.

## Milestones (no fixed dates)

1. Log on one phone: Home, feed, sleep, diaper, offline. Demo video.
2. See the day: Today timeline, summary, edit, delete.
3. Share it: sign-in, consent, sync, partner sharing.
4. Polish: reminders, tips, settings.
5. Show it: web demo link, test with 5 parents, case study, posts.
6. Version 2: one feature at a time, starting with the doctor report.

## Tech stack

- Expo (default template, Expo Router), React Native, TypeScript (strict).
- Local storage: expo-sqlite (offline first).
- Later (milestone 3): Supabase, EU region, Row Level Security.
- Tests: Jest + React Native Testing Library.
- Develop in GitHub Codespaces; preview with Expo web in the browser.

## Design tokens (light theme)

- Font: Figtree. Sizes: display 34/40, title 24/30, headline 19/26, body 18/26, callout 17/24, caption 15/20 (minimum).
- Colours: surface #F6F5F1, raised #FFFFFF, ink #1E2230, muted #555B6B, line #E2E1DB, brand (amora) #3B3778, brand soft #E8E7F4.
- Activities: feed #A24A24 / #FBE6DA, sleep #15647A / #DCEEF3, diaper #3D6827 / #E4EFD9. Danger #B3261E.
- Radius: 8, 16, 20, full. Tap target min 56 for main buttons.
- Icons: simple stroke icons. Sleep = "Zzz" (not a moon), feed = baby bottle, diaper = diaper.

## Sample data for demos

Baby: Leo, born 12 September 2026. Parents: Bruna (B, owner) and João (J, partner).
