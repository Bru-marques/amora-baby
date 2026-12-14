# Amora Baby: screen designs

The approved screens, in user order. Use them as the visual reference when building.
Each line says what the screen is and why it looks that way.

## 1. Start

- **Welcome**: `01-Welcome.png`. WHY: one message and one button. The pitch, consent and sign-in used to share one screen; now each step has its own. → Next: Create account
- **Create account**: `02-SignUp.png`. WHY: Apple and Google look the same, so no option feels pushed. Email is lighter, under "or". Buttons sit where the thumb is. Apple's store rules require the Apple option on iPhone.
- **Email (button on only when valid)**: `03-EmailEntry.png`. WHY: one field, the phone's email keyboard, and the button only turns on when the email is valid. No password: we send a code.
- **Email code (typing)**: `04-LoginCode.png`. WHY: no Continue button. The code is checked as soon as the 6th digit is typed. The phone can fill it in from Mail.
- **Email code (checking)**: `05-LoginCodeChecking.png`. State: checking. Every screen shows what happens after a tap, not only the resting state.
- **Email code (wrong code)**: `06-LoginCodeError.png`. State: wrong code. Plain words, tries left, and one clear way out.
- **Consent (button off until ticked)**: `07-Consent.png`. WHY: baby logs are health data (GDPR Art. 9, LGPD Art. 11). Consent is its own step, and the button stays off until the box is ticked.
- **Tooltip: consent**: `08-TipConsent.png`. Tooltips only where a reason is needed. Here: why the law asks for consent.
- **Baby profile**: `09-BabySetup.png`. WHY: photo or avatar (4 skin tones) makes the app feel personal. "Born early?" switches tips to corrected age.
- **Tooltip: corrected age**: `10-TipBabySetup.png`. Tooltip: what corrected age means, in plain words.
- **Log in**: `11-Login.png`. Same layout as Create account, so returning users already know it.

## 2. Every day

- **Home: Leo sleeping**: `12-Main.png`. HOME. Top: what happened (read only). Bottom: what to do (3 solid buttons). They never mix. The running activity's button becomes its end action ("Woke up"), so nothing appears twice. Home went through 8+ versions to get here.
- **Home: feeding now**: `13-MainAwake.png`. Same Home, another moment: a feed is running, so "Stop feed" replaces "Feed". Times use one unit ("8 min so far").
- **Log a feed**: `14-FeedOptions.png`. WHY: "When" comes first because the time matters most. One "Save" button for breast, bottle and pump.
- **Time picker (tap Change)**: `15-FeedTimePicker.png`. Picker: quick buttons for the usual cases (15m, 30m, 1h ago), a wheel for exact times.
- **Feed timer**: `16-FeedTimer.png`. Timer with a 24-hour start time ("started 10:24"), so there is no am/pm doubt.
- **Tooltip: Pause**: `17-TipFeedTimer.png`. Pause explained: breaks like burping are not counted as feeding.
- **Feed paused**: `18-FeedPaused.png`. State: paused. Tapping the other side resumes on that side, saving a tap.
- **Sleep timer**: `19-SleepTimer.png`. The start time can be fixed on the screen itself (−5 / +5 min), no extra tap.
- **Woke up: check times**: `20-SleepWoke.png`. WHY: most parents tap late. Before saving, both times can be moved back with one tap (−10m, −20m, −30m). This also replaced a separate "Add past entry" screen.
- **Diaper**: `21-DiaperLog.png`. The fastest log: wet, dirty or both, optional note.
- **Today (summary closed)**: `22-Today.png`. TODAY. A list, newest first, written like sentences, with start, end and duration. A calendar view was tested and rejected: a list is quicker to read. The summary is a dropdown with coloured totals.
- **Today (summary open)**: `23-TodaySummary.png`. Summary open: friendly facts only from the logs, like "João helped 6 times today".
- **Tooltip: Who logged?**: `24-TipToday.png`. WHO LOGGED: each entry shows which parent logged it. Shared care is the key differentiator.
- **Today, scrolled (more examples)**: `25-TodayMore.png`. More scenarios: pumping, one side, breast milk bottle, a night sleep that started yesterday.

## 3. More

- **Tips**: `26-Tips.png`. Short, sourced tips (NHS, WHO) for the baby's age, with a "not medical advice" note.
- **Tip opened**: `27-TipDetail.png`. Tip opened: a simple drawing that also shows the advice (empty cot, on the back), a checklist and the source.
- **Reminders**: `28-Reminders.png`. WHY: kept simple for Version 1. One reminder after each feed (2–4 h) and the parent's own reminders. Nap estimates come in Version 2.
- **Add a reminder**: `29-ReminderAdd.png`. Set up in 3 choices: what for, time, repeat.
- **Family sharing**: `30-Sharing.png`. Family sharing: you and one partner. Grandparents, nanny and roles come in Version 2.
- **Settings and privacy**: `31-Settings.png`. Settings: profile, sharing, reminders, language, night mode for the whole app, and data controls.
- **Export my data**: `32-ExportData.png`. WHY: GDPR/LGPD data portability. A spreadsheet, one row per activity, with a preview before sharing. The doctor report comes in Version 2.

## 4. Version 2 (build after Version 1)

- **Insights**: `33-V2-Insights.png`. Insights only from the family's own logs, instead of an AI chat parents didn't ask for.
- **Tooltip: next nap**: `34-V2-TipInsights.png`. Estimates are clearly labelled as a guide, not a rule.
- **Sleep details**: `35-V2-SleepDetail.png`. Weekly sleep summary with rounded numbers.
- **Nap reminder**: `36-V2-NapReminder.png`. Estimate from the last 7 days of naps, labelled "a guide, not a rule". It is in Version 2 because it needs history to be honest.
- **Doctor report, options**: `37-V2-DoctorReport.png`. Pick the days and sections, and add questions for the appointment. "See the full report" shows the exact PDF before sharing.
- **Doctor report, PDF page**: `38-V2-DoctorReportPDF.png`. Parents' questions first, then daily averages, a day-by-day table, and dated notes with who wrote them. Facts from the logs only, with a clear "not a medical record" line.
- **Growth**: `39-V2-Growth.png`. Weight, length and head on WHO growth curves. Needs careful sourcing and wording.
- **Family and carers**: `40-V2-Family.png`. Roles: see and log, see only, and time limits for a nanny.
- **More children**: `41-V2-Children.png`. Switch child from Home. Each child keeps its own day, sharing and reminders.
- **Widgets and watch**: `42-V2-Widgets.png`. Log without opening the app: home screen widget, lock screen timer and smartwatch.
- **Logging on the watch**: `43-V2-Watch.png`. 2 taps, big targets, no typing. Details can be fixed later on the phone.
