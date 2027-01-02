# Spanish (es): the plan

Status: in progress (2026-12-17). Spanish is the second language after English and Simplified Chinese, run the same way
as Chinese (`docs/rfc/zh-cn.md`); this file records only what differs. The roadmap tasks are `i18n-es-*`.

## Why Spanish

The language research (`docs/rfc/i18n.md` §13a) ranked Spanish second among similar projects, and 35 of the 39 that
offer it translate the app itself. One translation reaches about 20 countries, including large developer markets where
fewer people work in English (Mexico, Colombia, Argentina) as well as Spain. Portuguese (Brazil) was the runner-up and
reuses most of what Spanish adds. Kai chose Spanish on 2026-12-17.

## Decisions

Kai, 2026-12-17, unless marked as a judgement call:

- **Code `es`**, named "Español" in the language switch. Any browser asking for Spanish, however written (`es`, `es-MX`,
  `es-ES`, `es-419`, `es-AR` …), gets it.
- **Latin American Spanish (`es-419`) by default:** numbers written `85,000.50`, the week starting on Sunday, and
  neutral Latin American wording (no *vosotros*, no regional slang). People in Spain can switch to Spain's formats:
  numbers `85.000,50` and Monday as the first day. Kai asked for a setting so people can choose for themselves.
- **The choice (Kai accepted, 2026-12-17)** is in the language menu as two entries, **Español (Latinoamérica)**
  and **Español (España)**. Both use the same translation (`locales/es/`); only the formats differ. It's saved in the
  browser like the language, so each person sets it once. The alternative, a `config.toml` setting in the data folder,
  was rejected because formats are a display choice like the language itself, which is also per browser.
- **Everything else as for Chinese:** AI translation with no native-speaker review, a draft until every file is in, no
  release while it's a draft (the translation PRs; this groundwork changes shared code, so it's a patch), no screenshots
  in the PRs, and English unchanged by layout fixes unless Kai says yes. How it's translated and reviewed, and the go
  for what follows the switch-on, are the next points. The READMEs already
  say Spanish is coming soon (Kai, 2026-12-25); the switch-on makes that "available".
- **No pilot gate.** The Chinese pilot checked the process and its token use, so the files don't wait for one.
- **One agent at a time** (Kai, 2027-01-01), so the workflows, which start many at once, aren't used. The lead
  translates each file in context with the glossary, the same scripts check it (keys, placeholders, tags, plurals), and
  one Opus reviewer reads it against the code. A judgement call: the 17 files go in as a few PRs of several files
  rather than one each, and screenshots are checked once, in the layout PR.
- **Reviewed again by the workflows** (Kai, 2027-01-02), after the switch-on: all 17 files went through the
  `i18n-review` workflow (two models check each area, a judge decides), then `i18n-rereview` on what changed, until no
  must_fix was left.
- **The go for the later steps** (Kai, 2027-01-01): the switch-on, demo data, README, website and GitHub
  listing are merged when ready; the screenshots wait for Kai.

## What Spanish needs beyond the strings

- **Plurals.** Spanish has the `one`, `many` and `other` plural forms (`Intl.PluralRules`); every count key gets
  `_one`, `_many` and `_other`. `_many` is used for large round numbers ("1 millón de"), so it usually repeats `_other`.
- **Dates.** `dayjs/locale/es` and a `PATTERNS` row in `frontend/src/utils/format.ts` ("D [de] MMM [de] YYYY" and the
  shorter forms), with lowercase month and day names as Spanish writes them.
- **Numbers.** `NUMBER_LOCALE`: `es-419` by default, `es-ES` with Spain's formats (`FORMAT_CHOICES` in
  `i18n/language.ts`, saved in the browser as `jat.formats`). Spain's formats leave a four-digit number ungrouped
  (`8500`, but `85.000`), as `Intl` and the RAE write it. The boxes pay is typed into do group it
  ("8.500"), and take either mark: three or more digits after one make it a thousands mark.
- **Money.** `withCurrency` puts the symbol first ("€85,000"). Spanish writes the amount first in Spain ("85.000 €") and
  the symbol first in Latin America ("€85,000", and a code too: "CHF 85,000"). The position comes from
  `Intl.NumberFormat` for the chosen formats, with a no-break space where there's a gap, so English and Chinese stay
  as they are. The symbols stay the app's own (`$`, `€`, `£`), not `Intl`'s (`US$`).
- **The switch** names the language asked for (`i18n.language`), not i18next's `resolvedLanguage`, which is English
  for a draft with no text files yet. While Spanish is a draft, a format choice is still saved (only Spanish reads
  it); the language itself isn't, as for any draft.
- **Week start.** `firstDayOfWeek` in `frontend/src/App.tsx` comes from the formats: Sunday for `es-419`, Monday for
  `es-ES`, and Monday for English and Chinese as today.
- **Pay.** Pay is entered per year. Spain's 14 payments (*pagas*) and Mexico's *aguinaldo* aren't modelled, so you enter
  the annual total.
- **Length.** Spanish runs about a quarter longer than English, so the layout PR checks every page at desktop width and
  375 px for clipped or badly wrapped labels.
- **Glossary.** `docs/i18n/es.md`, written in Spanish for its translators: *tú*, not *usted*; Latin American terms
  where they differ (*computadora*, *postulación*); the job-search vocabulary (application, recruiter, round, offer).

## The PRs, in order

| # | Task | What |
|---|------|------|
| 1 | `i18n-es-foundation` | This RFC; `es` registered as a draft (dev server only); the glossary; dates, numbers, plurals, money and week start; the two format choices in the language menu. |
| 2–18 | `i18n-es-<file>` | The string files, several per PR, one reviewer at a time: stages (11), files (30), todos (34), calls (59), events (78), documents (81), notes (88), offers (101), timeline (103), common (116), roles (153), today (164), interviews (208), applications (214), people (231), errors (266), insights (323). |
| 19 | `i18n-es-layout` | Clipped or badly wrapped labels, checked on every page at desktop width and 375 px. |
| 20 | `i18n-es-switch-on` | Minor release: `LANGUAGES`, production builds, a browser test that finds no English left, README and guide. |
| 21–25 | `i18n-es-demo-data`, `-screenshots`, `-readme`, `-website`, `-listing` | As for Chinese: merged when ready, except the screenshots, which wait for Kai. |
