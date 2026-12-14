# Security and privacy plan

Amora Baby stores data about a baby's feeding, sleep and diapers. Under GDPR this is **health data** (a "special category", Art. 9), and it is about a child. So we design for privacy from day one, and build the protections in stages, as the risk grows.

Reference standard: **OWASP MASVS v2.1.0**, the industry standard for mobile app security (8 groups: Storage, Crypto, Auth, Network, Platform, Code, Resilience, Privacy). Each item below names the MASVS group it relates to.

## 1. What data we keep

| Data | Where | Why we need it | Sensitive? |
|---|---|---|---|
| Feeds, sleep, diapers, notes | Phone (SQLite); later Supabase (EU) | The core of the app | Yes: health data about a child |
| Baby's name, birth date, photo | Phone; later Supabase | Age-based tips, personal feel | Yes: identifies a child |
| Parent email, name | Supabase Auth (milestone 3) | Sign-in, "who logged" | Personal data |
| Consent record (date, version) | Phone; later Supabase | Proof of consent (GDPR Art. 7 and 9) | Personal data |
| Login session token | Phone, Expo SecureStore | Stay signed in | Secret |

**Data we never collect:** location, contacts, advertising IDs, analytics with personal data, or anything not in this table.

## 2. Risks: how we stop hackers

The app is a portfolio project and won't be marketed, so the real risk is low. We still build it as if real families used it, in proportion to that risk.

| How an attacker could try | What stops them | When |
|---|---|---|
| Read other families' data by calling the database directly with the public key | Row Level Security on every table, plus attack tests | Milestone 3 |
| Find a secret key in the code on GitHub | No secrets in the repo; secret scanning and push protection | Now |
| Take over an account | No passwords; short-lived email codes; tokens in SecureStore | Milestone 3 |
| Join someone else's family with an old invite | Invites expire, work once, owner can remove members | Milestone 3 |
| Use a known bug in a package | Dependabot alerts and regular updates | Now |
| Spy on data over public Wi-Fi | HTTPS only | Milestone 3 |
| Open the app on a lost or shared phone | Data only in the app's private storage; encryption decided in milestone 1 | Milestone 1 |
| Get old data after an account is deleted | Full account deletion on the server | Milestone 3 |

**Attack-test session (milestone 3).** Before the web demo, we spend one session trying to break our own app, and keep the tests in the repo:
- call the database without signing in;
- sign in as user A and try to read, change or delete user B's data;
- reuse an expired or already used invite;
- search the repo and the built app for secrets.

**Fake data only.** Until the milestone 3 checks pass, the app and demo use only sample data (baby "Leo"). No real baby data goes in.

## 3. Checklist by milestone

### Now: before any code
- [x] `.env` and `.env.*` in `.gitignore`. Real keys live only in Codespaces secrets.
- [ ] Turn on Dependabot alerts in the repo settings (Security tab).
- [ ] Decide: make the repo public before sharing it with recruiters: secret scanning and push protection are free on public repos. Check that no secret is in the history first.
- [x] Add `SECURITY.md` (how to report a problem).
- [ ] Use only sample data (baby "Leo") until milestone 3 checks pass.

### Milestone 1: log on one phone (data stays on the phone)
- [ ] Data stored only in the app's private storage (MASVS-STORAGE).
- [ ] No health data in logs, error messages or crash reports (MASVS-STORAGE, MASVS-PRIVACY).
- [ ] "Delete all my data" works and is tested (MASVS-PRIVACY).
- [ ] Decide on database encryption: expo-sqlite supports SQLCipher (`useSQLCipher`), but it needs a development build, not Expo Go. Write the decision in the build diary.

### Milestone 3: sign-in and sync (the big one)
- [ ] Supabase project in an EU region.
- [ ] Row Level Security on **every** table, in the same migration that creates it. A family can only read and write its own rows (MASVS-AUTH).
- [ ] Automated RLS tests: user A cannot read, change or delete user B's data.
- [ ] Only the publishable (anon) key in the app. The service role key never leaves the server.
- [ ] Session tokens stored with Expo SecureStore, not plain storage (MASVS-STORAGE).
- [ ] HTTPS only (MASVS-NETWORK).
- [ ] Sign in with Apple, Google or email code; no passwords to store. Sign out ends the session.
- [ ] Partner invites expire, work once, and the owner can remove a partner.
- [ ] Consent recorded with date and version; consent can be withdrawn.
- [ ] Account deletion removes all server data (GDPR Art. 17).
- [ ] Attack-test session done and tests kept in the repo (see section 2).

### Milestone 4: polish
- [ ] Export (GDPR Art. 20 portability) only shows data the user is allowed to see.
- [ ] Notifications never show health details on the lock screen by default (MASVS-PRIVACY).

### Before any real launch (not planned)
- [ ] Data Protection Impact Assessment (DPIA). Required by GDPR Art. 35 for health data on a large scale; the Irish Data Protection Commission publishes a template.
- [ ] Privacy policy in plain language, and the App Store and Google Play privacy labels.
- [ ] Independent security review against MASVS.

## 4. Sources

- OWASP MASVS: https://mas.owasp.org/MASVS/
- GDPR text (Art. 7, 9, 17, 20, 35): https://gdpr-info.eu/
- Irish Data Protection Commission, DPIA guidance: https://www.dataprotection.ie/
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase, securing your API: https://supabase.com/docs/guides/api/securing-your-api
- Expo SecureStore: https://docs.expo.dev/versions/latest/sdk/securestore/
- Expo SQLite (SQLCipher option): https://docs.expo.dev/versions/latest/sdk/sqlite/
- GitHub security features: https://docs.github.com/en/code-security/getting-started/github-security-features
