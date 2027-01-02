# Russian (ru): the plan

Status: in progress (2027-01-02). Russian is the third language after English, following Simplified Chinese
(`docs/rfc/zh-cn.md`) and Spanish (`docs/rfc/es.md`). This file records only what differs. The roadmap tasks are
`i18n-ru-*`.

## Why Russian

Kai put it next on 2027-01-01. The language research (`docs/rfc/i18n.md` §13a) ranks it fifth, and someone had already
translated a public fork of the app into Russian by hand. That fork predates the app's translation layer, so its keys
don't match and nothing is copied from it: the app's Russian is translated afresh from the English.

## Decisions

Judgement calls unless marked:

- **Code `ru`**, named "Русский" in the language switch. Any browser asking for Russian (`ru`, `ru-RU`, `ru-BY`, `ru-KZ`
  …) gets it. No other language's browser does.
- **One set of formats.** Russian writes numbers and dates the same way wherever it's used, so there's one entry in the
  language menu, unlike Spanish.
- **The documented process, in full** (Kai, 2027-01-02): `scripts/i18n/translate/README.md` and its three
  workflows. Translators work from the code and English screenshots; a consistency pass follows; Sonnet and Opus review
  each screen area separately; an Opus judge settles it; changed strings are reviewed again until no `must_fix` is left.
  Spanish had one reviewer over batched files instead.
- **Four pull requests, not seventeen.** With every file translated side by side, the reviewers could compare wording
  across files, so the files go in as a stack of four PRs of up to about 1,000 lines.
- **Agents side by side** (Kai, 2027-01-02), several files at once, where Spanish ran one at a time.
- **Everything else as for Spanish and Chinese:** AI translation with no native-speaker review, a draft until every file
  is in, no release for the translation PRs (this groundwork changes shared code, so it's a patch), no screenshots in the
  PRs, English unchanged by layout fixes unless Kai says yes. The README's pictures and GIF don't wait for Kai:
  Claude judges them and merges them if they meet the same standards as Spanish's (Kai, 2027-01-02).

## What Russian needs beyond the strings

- **Plurals.** Four forms: `one` (1, 21, 31…), `few` (2–4, 22–24…), `many` (0, 5–20…) and `other` (fractions). `one`
  isn't only 1, so it always shows the number.
- **Cases.** Names filled in by the app can't be declined, so a sentence has to be right with the name in its basic
  form: "в компании {{company}}", and a colon before a person's name. Nor does the app know anyone's gender, so no past
  tense about a named person. The glossary has the patterns.
- **Dates.** `dayjs/locale/ru` and a `PATTERNS` row: "чт, 5 мар. 2026". dayjs picks the month's case itself (*5 марта*,
  but *март 2026*). Weekdays use its two-letter names, since its three-letter ones ("чтв") aren't how Russian shortens
  them. There's no "г." after the year.
- **Date boxes** show and read "05.03.2026", the usual way in a Russian form. A browser's own parser would take that as
  3 May, so Russian is read only in its own typed shapes (`typedDatePatterns`) and as YYYY-MM-DD; anything else is
  refused rather than guessed. A two-digit year is refused too, because the box reads as you type and "05.03.20" would
  be 2020 on the way to 2026.
- **Numbers and money.** `ru-RU`: "85 000,5", the amount before the currency ("85 000 €"), with no-break spaces. Roubles
  show as "₽" in Russian and stay "RUB" in every other language.
- **Number boxes and decimals** follow the language (`MoneyInput`, and `percentBox` and `formatDecimal` in `format.ts`):
  "85 000" in a money box, "5,5" in the pension box, "2,5 дня" in an average. A role's rounded pay is still "80k".
- **Pay.** Pay is entered per year, while Russian job ads quote it per month. That isn't modelled, so the labels keep
  the word "год" wherever English says "a year".
- **Week start.** Monday, already the default.
- **Fonts.** Inter and JetBrains Mono both include Cyrillic, and the app already bundles those files. Browsers fetch
  them only when Russian is shown.
- **Length.** Russian runs about a quarter longer than English with longer words, so every page was checked at desktop width
  and 375 px. A few labels needed a shorter text (the unread-reply badge on a board card, the applications list's
  "Активность" heading, the timeline's periods). The buttons for someone you're waiting on wrap onto a second line in
  Russian only (`:lang(ru)` in `text.module.css`); in English they can still run past a phone's edge, which is a fix of
  its own.
- **Glossary.** `docs/i18n/ru.md`, written in Russian for its translators: «вы» in lower case, and the words Russian
  developers use (*отклик*, *оффер*, *созвон*).

## The PRs, in order

| # | Task | What |
|---|------|------|
| 1 | `i18n-ru-foundation` | This plan; `ru` registered as a draft (dev server only); the glossary; dates, numbers, money and typed dates. |
| 2–18 | `i18n-ru-<file>` | Four stacked PRs for the 17 string files (above), smallest files first: stages, files, todos, calls, events, documents, notes, offers, timeline, common, roles, today, interviews, applications, people, errors, insights. |
| 19 | `i18n-ru-layout` (with 20) | Clipped or badly wrapped labels, checked on every page at desktop width and 375 px. |
| 20 | `i18n-ru-switch-on` | Minor release: `LANGUAGES`, production builds, a browser test that finds no English left, README and guide. |
| 21–25 | `i18n-ru-demo-data` (with the README), `-website`, `-listing`, `-screenshots` | As for Spanish; Claude judges the pictures (above). |
