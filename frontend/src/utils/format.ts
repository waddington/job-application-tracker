// Dates, times and numbers in the reader's language (docs/rfc/i18n.md §7). English is British
// English: day, month, year ("31 Oct 2026"), a 24-hour clock, and "85,000", whatever the
// browser's own locale (an American browser used to turn dates into "Oct 31, 2026").
// - Every date goes through one of the dayjs PATTERNS, so one month is written one way
//   everywhere (Intl's en-GB would write "Sept", dayjs "Sep").
// - Money keeps its symbol or code ("£85,000", "85,000 CHF").
// A new language adds its row to PATTERNS and NUMBER_LOCALE (and its dayjs locale import).
// A language with regional formats (FORMAT_CHOICES in i18n/language.ts: Spanish's es-419 and
// es-ES, docs/rfc/es.md) takes its numbers, its money's symbol position and its week's first
// day from the choice made in this browser; its dates are one PATTERNS row for every region.
//
// utils/time.ts formatDate / formatDateTime use these, and so does every converted page.
// Dates sent to the API stay `YYYY-MM-DD` and don't go through here.

import dayjs, { type ConfigType } from "dayjs";
import "dayjs/locale/es";
import "dayjs/locale/ru";
import "dayjs/locale/zh-cn";

import { chosenFormats, FALLBACK } from "../i18n/language";

interface Patterns {
  /** Thursday 5 March */
  weekdayDayMonth: string;
  /** Thu 5 Mar */
  shortWeekdayDayMonth: string;
  /** Thu 5 Mar, 09:07 */
  shortWeekdayDayMonthTime: string;
  /** Thu 5 Mar 2026, 09:07 */
  shortWeekdayDayMonthYearTime: string;
  /** Thu 5 Mar 2026 */
  shortWeekdayDayMonthYear: string;
  /** 5 Mar */
  dayMonth: string;
  /** 5 Mar 2026 */
  dayMonthYear: string;
  /** 5 Mar 2026, 09:07 */
  dayMonthYearTime: string;
  /** Mar 2026 */
  monthYear: string;
  /** 5 Mar, 09:07 */
  dayMonthTime: string;
  /** 09:07 */
  time: string;
  /** March 2026 (a calendar's heading) */
  monthNameYear: string;
  /** March (a calendar's previous month) */
  monthName: string;
  /** Thu (a calendar's column) */
  shortWeekday: string;
  /** 5 (a calendar's day) */
  dayOfMonth: string;
  /** Th (a small calendar's column) */
  minWeekday: string;
  /** 2026 (a year's calendar) */
  yearOnly: string;
  /** 5 Mar 2026, in a date picker's box (also how a typed date is read) */
  pickerDate: string;
  /** 5 Mar 2026 09:07, in a date-and-time picker's box */
  pickerDateTime: string;
}

const PATTERNS = new Map<string, Patterns>([
  [
    "en",
    {
      weekdayDayMonth: "dddd D MMMM",
      shortWeekdayDayMonth: "ddd D MMM",
      shortWeekdayDayMonthTime: "ddd D MMM, HH:mm",
      shortWeekdayDayMonthYearTime: "ddd D MMM YYYY, HH:mm",
      shortWeekdayDayMonthYear: "ddd D MMM YYYY",
      dayMonth: "D MMM",
      dayMonthYear: "D MMM YYYY",
      dayMonthYearTime: "D MMM YYYY, HH:mm",
      monthYear: "MMM YYYY",
      dayMonthTime: "D MMM, HH:mm",
      time: "HH:mm",
      monthNameYear: "MMMM YYYY",
      monthName: "MMMM",
      shortWeekday: "ddd",
      dayOfMonth: "D",
      minWeekday: "dd",
      yearOnly: "YYYY",
      pickerDate: "D MMM YYYY",
      pickerDateTime: "D MMM YYYY HH:mm",
    },
  ],
  [
    // Spanish writes "5 de mar de 2026", month and day names in lower case (dayjs's es locale).
    "es",
    {
      weekdayDayMonth: "dddd D [de] MMMM",
      shortWeekdayDayMonth: "ddd D [de] MMM",
      shortWeekdayDayMonthTime: "ddd D [de] MMM, HH:mm",
      shortWeekdayDayMonthYearTime: "ddd D [de] MMM [de] YYYY, HH:mm",
      shortWeekdayDayMonthYear: "ddd D [de] MMM [de] YYYY",
      dayMonth: "D [de] MMM",
      dayMonthYear: "D [de] MMM [de] YYYY",
      dayMonthYearTime: "D [de] MMM [de] YYYY, HH:mm",
      monthYear: "MMM YYYY",
      dayMonthTime: "D [de] MMM, HH:mm",
      time: "HH:mm",
      monthNameYear: "MMMM [de] YYYY",
      monthName: "MMMM",
      shortWeekday: "ddd",
      dayOfMonth: "D",
      minWeekday: "dd",
      yearOnly: "YYYY",
      pickerDate: "D [de] MMM [de] YYYY",
      pickerDateTime: "D [de] MMM [de] YYYY HH:mm",
    },
  ],
  [
    // Russian: "чт, 5 мар. 2026". Weekdays are dayjs's two-letter ones ("dd"), as Russian shortens
    // them; its three-letter ones ("чтв") aren't used. A date box is all digits, as Russian forms are.
    "ru",
    {
      weekdayDayMonth: "dddd, D MMMM",
      shortWeekdayDayMonth: "dd, D MMM",
      shortWeekdayDayMonthTime: "dd, D MMM, HH:mm",
      shortWeekdayDayMonthYearTime: "dd, D MMM YYYY, HH:mm",
      shortWeekdayDayMonthYear: "dd, D MMM YYYY",
      dayMonth: "D MMM",
      dayMonthYear: "D MMM YYYY",
      dayMonthYearTime: "D MMM YYYY, HH:mm",
      monthYear: "MMM YYYY",
      dayMonthTime: "D MMM, HH:mm",
      time: "HH:mm",
      monthNameYear: "MMMM YYYY",
      monthName: "MMMM",
      shortWeekday: "dd",
      dayOfMonth: "D",
      minWeekday: "dd",
      yearOnly: "YYYY",
      pickerDate: "DD.MM.YYYY",
      pickerDateTime: "DD.MM.YYYY HH:mm",
    },
  ],
  [
    "zh-cn",
    {
      weekdayDayMonth: "M[月]D[日] dddd",
      shortWeekdayDayMonth: "M[月]D[日] ddd",
      shortWeekdayDayMonthTime: "M[月]D[日] ddd HH:mm",
      shortWeekdayDayMonthYearTime: "YYYY[年]M[月]D[日] ddd HH:mm",
      shortWeekdayDayMonthYear: "YYYY[年]M[月]D[日] ddd",
      dayMonth: "M[月]D[日]",
      dayMonthYear: "YYYY[年]M[月]D[日]",
      dayMonthYearTime: "YYYY[年]M[月]D[日] HH:mm",
      monthYear: "YYYY[年]M[月]",
      dayMonthTime: "M[月]D[日] HH:mm",
      time: "HH:mm",
      monthNameYear: "YYYY[年]M[月]",
      monthName: "M[月]",
      shortWeekday: "ddd",
      dayOfMonth: "D",
      minWeekday: "dd",
      yearOnly: "YYYY[年]",
      pickerDate: "YYYY[年]M[月]D[日]",
      pickerDateTime: "YYYY[年]M[月]D[日] HH:mm",
    },
  ],
]);

/** Locale for numbers. A language with format choices uses the chosen one (es-ES); this is its default. */
const NUMBER_LOCALE = new Map<string, string>([
  ["en", "en-GB"],
  ["es", "es-419"],
  ["ru", "ru-RU"],
  ["zh-cn", "zh-CN"],
]);

/** "en-GB" → its row, else "en"'s, else English's. */
function lookup<T>(table: Map<string, T>, lang: string): T {
  const lower = lang.toLowerCase();
  const key = [lower, lower.split("-")[0]!].find((k) => table.has(k)) ?? FALLBACK;
  return table.get(key) as T;
}

/** The dayjs locale for a language: its own if imported, else English. Calendars use it too. */
export function dayjsLocale(lang: string): string {
  const lower = lang.toLowerCase();
  return [lower, lower.split("-")[0]!].find((n) => Object.hasOwn(dayjs.Ls, n)) ?? FALLBACK;
}

/**
 * dayjs in the language's locale, if that locale has been imported, else English. The name
 * is resolved here: passing dayjs an unloaded "xx-yy" makes it retry "xx" and change its
 * global locale as a side effect.
 */
const dayjsIn = (value: ConfigType, lang: string) => dayjs(value).locale(dayjsLocale(lang));

export type DatePattern = keyof Patterns;

/** The dayjs pattern itself, for components that format dates themselves (date pickers). */
export const datePattern = (pattern: DatePattern, lang: string): string => lookup(PATTERNS, lang)[pattern];

/**
 * The only ways a date is read from a date box, besides YYYY-MM-DD, for a language where the
 * browser's own guess would be wrong: "05.03.2026" is 5 March in Russian, and a browser makes it
 * 3 May. Slashes, dashes and spaces count as dots. No two-digit years: the box reads as you type,
 * so "05.03.20" on the way to 2026 would be 2020.
 */
const TYPED_DATES = new Map<string, readonly string[]>([
  ["ru", ["DD.MM.YYYY", "D.M.YYYY", "D.MM.YYYY", "DD.M.YYYY", "D MMM YYYY"]],
]);

/** A language's own typed shapes (theme.ts typedDate), or none: then the browser's parser is used too. */
export const typedDatePatterns = (lang: string): readonly string[] =>
  TYPED_DATES.get(lang.toLowerCase().split("-")[0]!) ?? [];

/** A date (or date-time) in one of the app's fixed shapes, e.g. formatDay(at, "dayMonth", lang). */
export function formatDay(value: ConfigType, pattern: DatePattern, lang: string): string {
  return dayjsIn(value, lang).format(lookup(PATTERNS, lang)[pattern]);
}

/** "5 Mar 2026, 09:07", in your time zone (utils/time.ts formatDateTime). */
export const formatDateTimeLocal = (iso: string, lang: string): string =>
  formatDay(iso, "dayMonthYearTime", lang);

/** "5 Mar 2026" for a YYYY-MM-DD day, or "—" (utils/time.ts formatDate). */
export const formatDateLocal = (iso: string | null | undefined, lang: string): string =>
  iso ? formatDay(iso, "dayMonthYear", lang) : "—";

/** "Thu 5 Mar" (the Interviews list). */
export const formatShortWeekday = (iso: string, lang: string): string =>
  formatDay(iso, "shortWeekdayDayMonth", lang);

/** The locale numbers follow: the chosen formats for a language that has a choice, else its own. */
const numberLocale = (lang: string): string => chosenFormats(lang) ?? lookup(NUMBER_LOCALE, lang);

/** "85,000" (money amounts and counts); "85.000" in Spain's formats. */
export function formatNumber(n: number, lang: string): string {
  return n.toLocaleString(numberLocale(lang));
}

/** How a language's numbers are written: its thousands separator and decimal mark (85,000.5 / 85.000,5). */
function separators(lang: string): { group: string; decimal: string } {
  const parts = new Intl.NumberFormat(numberLocale(lang)).formatToParts(1234567.5);
  const mark = (type: string, fallback: string) => parts.find((p) => p.type === type)?.value ?? fallback;
  return { group: mark("group", ","), decimal: mark("decimal", ".") };
}

/** "2.5", or "2,5" where that's the decimal mark: toFixed(digits), or as many as it has. Not grouped. */
export function formatDecimal(n: number, lang: string, digits?: number): string {
  return (digits === undefined ? String(n) : n.toFixed(digits)).replace(".", separators(lang).decimal);
}

/** A money box's separators (components/MoneyInput.tsx): grouped the language's way, and either mark can be typed. */
export function moneyBox(lang: string) {
  const { group, decimal } = separators(lang);
  return { thousandSeparator: group, decimalSeparator: decimal, allowedDecimalSeparators: [".", ","] };
}

/**
 * What a money box holds, with a thousands mark that was read as a decimal one put right: "85,000"
 * or "85.000" reaches here as 85.000, and pay has no thousandths, so it's 85000 (and 1.000000, from
 * retyping a mark in 1,000,000, is a million). Other decimals
 * (85000.50) are left as they are, for the API to refuse rather than be saved as something else.
 */
export function wholeAmount(value: number | string): number | string {
  const thousands = /^0*([1-9]\d*)\.(\d{3,})$/.exec(String(value));
  return thousands ? Number(thousands[1]! + thousands[2]!) : value;
}

/** A percentage box: shown with the language's decimal mark, typed with a point or a comma (it has no thousands). */
export const percentBox = (lang: string) => ({
  decimalSeparator: separators(lang).decimal,
  allowedDecimalSeparators: [".", ","],
});

const SYMBOLS = new Map([
  ["GBP", "£"],
  ["USD", "$"],
  ["EUR", "€"],
]);

/** Symbols only one language's readers would expect: "85 000 ₽" in Russian, "85,000 RUB" elsewhere. */
const OWN_SYMBOLS = new Map([["ru RUB", "₽"]]);

/** Languages with one set of formats (no FORMAT_CHOICES) whose money follows them: "85 000 €" in Russian. */
const MONEY_LOCALE = new Map([["ru", "ru-RU"]]);

const symbolFirst = new Map<string, boolean | null>();

/**
 * Whether `locale` writes a currency before the amount (es-419) or after it (es-ES), as Intl
 * does; null for a currency Intl won't take (not three letters).
 */
function writesSymbolFirst(locale: string, code: string): boolean | null {
  const key = `${locale} ${code}`;
  if (!symbolFirst.has(key)) {
    try {
      const parts = new Intl.NumberFormat(locale, { style: "currency", currency: code }).formatToParts(1);
      const types = parts.map((part) => part.type);
      symbolFirst.set(key, types.indexOf("currency") < types.indexOf("integer"));
    } catch {
      symbolFirst.set(key, null);
    }
  }
  return symbolFirst.get(key)!;
}

/**
 * An amount already written out ("85,000", "80k") with its currency: "£85,000", "80k CHF". In a
 * language with format choices (Spanish), the symbol or code goes where those formats put it:
 * "85.000 €" in Spain's, "€85,000" and "CHF 85,000" in Latin America's. Russian writes the amount
 * first ("85 000 €"). Every other language keeps a symbol in front and a code after.
 */
export function withCurrency(amount: string, currency: string | null | undefined, lang?: string): string {
  const code = (currency ?? "").toUpperCase();
  const base = lang?.toLowerCase().split("-")[0];
  const symbol = SYMBOLS.get(code) ?? OWN_SYMBOLS.get(`${base} ${code}`);
  const locale = lang && (chosenFormats(lang) ?? MONEY_LOCALE.get(base!));
  if (locale && currency) {
    const first = writesSymbolFirst(locale, code);
    // A no-break space, so the amount and its currency never wrap apart.
    if (first === true) return symbol ? `${symbol}${amount}` : `${currency}\u00a0${amount}`;
    if (first === false) return `${amount}\u00a0${symbol ?? currency}`;
  }
  return symbol ? `${symbol}${amount}` : `${amount}${currency ? ` ${currency}` : ""}`;
}

/** "£85,000", "85,000 CHF", or "—" with no amount (api/offerHooks.ts money()). The currency is
 *  the offer's own; the digits, and in Spanish and Russian the symbol's place, follow the language. */
export function formatMoney(n: number | null | undefined, currency: string | null | undefined, lang: string) {
  if (n == null) return "—";
  return withCurrency(formatNumber(n, lang), currency, lang);
}

/** Calendars' first day of the week: Sunday (0) in Latin American Spanish's formats, else Monday (1). */
const FIRST_DAY = new Map<string, 0 | 1>([["es-419", 0]]);

/** The first day of the week in a language's calendars (App.tsx), from its formats. */
export function firstDayOfWeek(lang: string): 0 | 1 {
  return FIRST_DAY.get(chosenFormats(lang) ?? "") ?? 1;
}
