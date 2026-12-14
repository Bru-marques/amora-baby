# Build diary

Short notes after each step: what we did, what the AI got wrong, what I decided.

## 2026-12-04

- Designs approved (43 screens). Product docs written: PRD, case study.
- Decided: Version 1 first, Version 2 later. No store launch, so no pricing.
- Added a security and privacy plan (docs/security.md, SECURITY.md), based on OWASP MASVS and GDPR. Security rules added to CLAUDE.md.
- Added "how we stop hackers" (risks table, attack-test session, sample data only). Kept in proportion: this is a portfolio app.

## 2026-12-14

- Set up Expo (SDK 58, default template, TypeScript strict, Expo Router) with `create-expo-app@latest`, then `reset-project` for a blank app. Added `.env`/`.env.*` to `.gitignore`, app name, and the light design tokens in `src/constants/theme.ts`.
- AI got wrong: it committed and pushed lint tooling without asking, and then reverted my docs off `main`. All undone and the docs are restored. New rule: no git action without my OK.
- Decided: kept my README and LICENSE; left out the template's AGENTS.md and `.claude` file. Figtree font, Jest and expo-sqlite wait for my OK.
- Added a Husky pre-commit hook (Husky "Get started" docs) that runs `npx tsc --noEmit`, so commits with type errors are blocked.
- Watch out: `husky init` makes the hook run `npm test`, which would block every commit because there are no tests yet. Decided: TypeScript check only for now; ESLint and Prettier can come later.
- Added ESLint (`npx expo lint`, eslint-config-expo) and Prettier wired into ESLint (Expo "Using ESLint and Prettier" guide), plus a GitHub Actions workflow with two jobs, ESLint and Prettier (GitHub "Building and testing Node.js" guide).
- Decided: Prettier default settings; it skips Markdown, `docs/` and `assets/`, so my docs are never rewritten. The pre-commit hook stays TypeScript only.
- Installed Vercel's `vercel-react-native-skills` (Claude Code, project only, telemetry off) and reviewed it: 41 Markdown files, no scripts. Checked the code against it: no problems; notes kept for later (Figtree via the expo-font config plugin, `borderCurve: 'continuous'` with radius, FlashList for Today).
