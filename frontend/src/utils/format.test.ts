import dayjs from "dayjs";
import { afterEach, describe, expect, it } from "vitest";

import { saveFormats } from "../i18n/language";

import {
  firstDayOfWeek,
  formatDateLocal,
  formatDateTimeLocal,
  formatDay,
  formatDecimal,
  formatMoney,
  formatNumber,
  formatShortWeekday,
  moneyBox,
  percentBox,
  type DatePattern,
  wholeAmount,
  withCurrency,
} from "./format";
import { formatDate, formatDateTime } from "./time";

// Each helper must give exactly what the app shows today in English, so cutting a page over
// changes nothing (docs/rfc/i18n.md §7).
const AT = "2026-03-05T09:07:00";
const TODAY_SHOWS: Record<DatePattern, [string, string]> = {
  // pattern: [the format call it replaces, its output]
  weekdayDayMonth: ["dddd D MMMM", "Thursday 5 March"],
  shortWeekdayDayMonth: ["ddd D MMM", "Thu 5 Mar"],
  shortWeekdayDayMonthTime: ["ddd D MMM, HH:mm", "Thu 5 Mar, 09:07"],
  shortWeekdayDayMonthYearTime: ["ddd D MMM YYYY, HH:mm", "Thu 5 Mar 2026, 09:07"],
  shortWeekdayDayMonthYear: ["ddd D MMM YYYY", "Thu 5 Mar 2026"],
  dayMonth: ["D MMM", "5 Mar"],
  dayMonthYear: ["D MMM YYYY", "5 Mar 2026"],
  dayMonthYearTime: ["D MMM YYYY, HH:mm", "5 Mar 2026, 09:07"],
  monthYear: ["MMM YYYY", "Mar 2026"],
  dayMonthTime: ["D MMM, HH:mm", "5 Mar, 09:07"],
  time: ["HH:mm", "09:07"],
  monthNameYear: ["MMMM YYYY", "March 2026"],
  monthName: ["MMMM", "March"],
  shortWeekday: ["ddd", "Thu"],
  dayOfMonth: ["D", "5"],
  minWeekday: ["dd", "Th"],
  yearOnly: ["YYYY", "2026"],
  pickerDate: ["D MMM YYYY", "5 Mar 2026"],
  pickerDateTime: ["D MMM YYYY HH:mm", "5 Mar 2026 09:07"],
};

describe("formatDay", () => {
  for (const [pattern, [old, shown]] of Object.entries(TODAY_SHOWS)) {
    it(`${pattern} matches dayjs().format("${old}")`, () => {
      expect(formatDay(AT, pattern as DatePattern, "en")).toBe(dayjs(AT).format(old));
      expect(formatDay(AT, pattern as DatePattern, "en")).toBe(shown);
    });
  }

  it("takes a Date, a dayjs or a YYYY-MM-DD day", () => {
    expect(formatDay(new Date(AT), "dayMonth", "en")).toBe("5 Mar");
    expect(formatDay(dayjs(AT), "dayMonth", "en")).toBe("5 Mar");
    expect(formatDay("2026-12-25", "dayMonthYear", "en")).toBe("25 Dec 2026");
  });

  it("uses English for a regional variant or a language it doesn't know", () => {
    expect(formatDay(AT, "dayMonth", "en-GB")).toBe("5 Mar");
    expect(formatDay(AT, "dayMonth", "en-XA")).toBe("5 Mar");
    expect(formatDay(AT, "dayMonth", "xx")).toBe("5 Mar");
    expect(formatDay(AT, "dayMonth", "constructor")).toBe("5 Mar"); // not a prototype key
  });

  it("never changes dayjs's global locale", () => {
    const before = dayjs.locale();
    formatDay(AT, "dayMonth", "zh-TW");
    formatDay(AT, "dayMonth", "en-GB");
    expect(dayjs.locale()).toBe(before);
  });
});

describe("English dates are day, month, year, whatever the browser's locale", () => {
  // jsdom's own locale is American English, so these would read "Mar 5, 2026" without en-GB.
  it("a date and time", () => {
    expect(formatDateTimeLocal(AT, "en")).toBe("5 Mar 2026, 09:07");
    expect(formatDateTime(AT)).toBe("5 Mar 2026, 09:07");
  });

  it("a day, and the dash for no date", () => {
    expect(formatDateLocal("2026-10-31", "en")).toBe("31 Oct 2026");
    expect(formatDate("2026-10-31")).toBe("31 Oct 2026");
    expect(formatDateLocal(null, "en")).toBe("—");
    expect(formatDateLocal(undefined, "en")).toBe("—");
  });

  it("the Interviews list's short date", () => {
    expect(formatShortWeekday(AT, "en")).toBe("Thu 5 Mar");
  });

  it("writes September as Sep everywhere (Intl's en-GB would say Sept)", () => {
    expect(formatDateLocal("2026-09-05", "en")).toBe("5 Sep 2026");
    expect(formatDateTimeLocal("2026-09-05T09:07:00", "en")).toBe("5 Sep 2026, 09:07");
    expect(formatShortWeekday("2026-09-05T09:07:00", "en")).toBe("Sat 5 Sep");
    expect(formatDay("2026-09-05", "dayMonthYear", "en")).toBe("5 Sep 2026");
  });

  it("an evening time on a 24-hour clock", () => {
    expect(formatDateTimeLocal("2026-10-30T19:25:00", "en")).toBe("30 Oct 2026, 19:25");
  });
});

describe("formatNumber", () => {
  it("is en-GB in English, as money is shown today", () => {
    expect(formatNumber(85000, "en")).toBe((85000).toLocaleString("en-GB"));
    expect(formatNumber(85000, "en")).toBe("85,000");
    expect(formatNumber(1234567.5, "en")).toBe("1,234,567.5");
    expect(formatNumber(0, "en")).toBe("0");
  });

  it("falls back to English for a language it doesn't know", () => {
    expect(formatNumber(85000, "xx")).toBe("85,000");
  });

  it("writes Simplified Chinese numbers as zh-CN does", () => {
    expect(formatNumber(85000, "zh-CN")).toBe("85,000");
  });
});

describe("Simplified Chinese dates", () => {
  it("are year, month, day with their characters", () => {
    expect(formatDay(AT, "dayMonthYear", "zh-CN")).toBe("2026年3月5日");
    expect(formatDay(AT, "dayMonthYearTime", "zh-CN")).toBe("2026年3月5日 09:07");
    expect(formatDay(AT, "monthYear", "zh-CN")).toBe("2026年3月");
    expect(formatDay(AT, "monthNameYear", "zh-CN")).toBe("2026年3月");
    expect(formatDay(AT, "yearOnly", "zh-CN")).toBe("2026年");
    expect(formatDay(AT, "shortWeekday", "zh-CN")).toBe("周四");
  });

  it("use Chinese weekday names", () => {
    expect(formatDay(AT, "weekdayDayMonth", "zh-CN")).toBe("3月5日 星期四");
    expect(formatDay(AT, "shortWeekdayDayMonth", "zh-CN")).toBe("3月5日 周四");
  });
});

describe("formatMoney", () => {
  it("keeps the symbol in front, or the code after", () => {
    expect(formatMoney(85000, "GBP", "en")).toBe("£85,000");
    expect(formatMoney(150000, "CHF", "en")).toBe("150,000 CHF");
    expect(formatMoney(null, "GBP", "en")).toBe("—");
    expect(withCurrency("80k", "EUR")).toBe("€80k");
    expect(withCurrency("80k", "CHF")).toBe("80k CHF");
    expect(withCurrency("80k", null)).toBe("80k");
  });
});

describe("Spanish (docs/rfc/es.md)", () => {
  afterEach(() => localStorage.clear());

  it("writes dates with de, and month and day names in lower case", () => {
    expect(formatDay(AT, "dayMonthYear", "es")).toBe("5 de mar de 2026");
    expect(formatDay(AT, "dayMonthYearTime", "es")).toBe("5 de mar de 2026, 09:07");
    expect(formatDay(AT, "weekdayDayMonth", "es")).toBe("jueves 5 de marzo");
    expect(formatDay(AT, "shortWeekdayDayMonth", "es")).toBe("jue. 5 de mar");
    expect(formatDay(AT, "monthNameYear", "es")).toBe("marzo de 2026");
    expect(formatDay(AT, "monthYear", "es")).toBe("mar 2026");
    expect(formatDay(AT, "dayMonth", "es")).toBe("5 de mar");
    expect(formatDay(AT, "minWeekday", "es")).toBe("ju");
    // The same in Spain's formats, and for a browser's regional code.
    saveFormats("es-ES");
    expect(formatDay(AT, "dayMonthYear", "es")).toBe("5 de mar de 2026");
    expect(formatDay(AT, "dayMonthYear", "es-MX")).toBe("5 de mar de 2026");
  });

  it("writes numbers in Latin America's formats until Spain's are chosen", () => {
    expect(formatNumber(85000.5, "es")).toBe("85,000.5");
    saveFormats("es-ES");
    expect(formatNumber(85000.5, "es")).toBe("85.000,5");
    expect(formatNumber(85000, "es")).toBe((85000).toLocaleString("es-ES"));
    // The choice is Spanish's alone.
    expect(formatNumber(85000, "en")).toBe("85,000");
    expect(formatNumber(85000, "zh-CN")).toBe("85,000");
  });

  it("puts the currency where the chosen formats do", () => {
    expect(formatMoney(85000, "EUR", "es")).toBe("€85,000");
    expect(formatMoney(85000, "CHF", "es")).toBe("CHF\u00a085,000");
    expect(withCurrency("80k", "USD", "es")).toBe("$80k");
    saveFormats("es-ES");
    expect(formatMoney(85000, "EUR", "es")).toBe("85.000\u00a0€");
    expect(formatMoney(85000, "GBP", "es")).toBe("85.000\u00a0£");
    expect(formatMoney(85000, "CHF", "es")).toBe("85.000\u00a0CHF");
    expect(withCurrency("80k", null, "es")).toBe("80k");
    // A currency Intl won't take keeps English's order.
    expect(withCurrency("80k", "Bitcoin", "es")).toBe("80k Bitcoin");
    expect(formatMoney(null, "EUR", "es")).toBe("—");
  });

  it("leaves English and Chinese money as it was, whatever the Spanish choice", () => {
    saveFormats("es-ES");
    for (const lang of ["en", "zh-CN"]) {
      expect(formatMoney(85000, "GBP", lang)).toBe("£85,000");
      expect(formatMoney(85000, "EUR", lang)).toBe("€85,000");
      expect(formatMoney(150000, "CHF", lang)).toBe("150,000 CHF");
      expect(withCurrency("80k", "USD", lang)).toBe("$80k");
    }
  });

  it("starts the week on Sunday in Latin America's formats, else Monday", () => {
    expect(firstDayOfWeek("es")).toBe(0);
    expect(firstDayOfWeek("en")).toBe(1);
    expect(firstDayOfWeek("zh-CN")).toBe(1);
    expect(firstDayOfWeek("en-XA")).toBe(1);
    saveFormats("es-ES");
    expect(firstDayOfWeek("es")).toBe(1);
  });
});

describe("Russian (docs/rfc/ru.md)", () => {
  it("writes dates day first, the month in the case a day needs, and two-letter weekdays", () => {
    expect(formatDay(AT, "dayMonthYear", "ru")).toBe("5 мар. 2026");
    expect(formatDay(AT, "dayMonthYearTime", "ru")).toBe("5 мар. 2026, 09:07");
    expect(formatDay(AT, "weekdayDayMonth", "ru")).toBe("четверг, 5 марта");
    expect(formatDay(AT, "shortWeekdayDayMonth", "ru")).toBe("чт, 5 мар.");
    expect(formatDay(AT, "shortWeekday", "ru")).toBe("чт");
    expect(formatDay("2026-05-09", "dayMonth", "ru")).toBe("9 мая");
    // With no day, the month stands alone: "март", not "марта".
    expect(formatDay(AT, "monthNameYear", "ru")).toBe("март 2026");
    expect(formatDay(AT, "monthName", "ru")).toBe("март");
    expect(formatDay("2026-05-09", "monthYear", "ru")).toBe("май 2026");
    expect(formatDay(AT, "pickerDate", "ru")).toBe("05.03.2026");
    expect(formatDay(AT, "dayMonth", "ru-RU")).toBe("5 мар.");
  });

  it("groups thousands with a no-break space, with a decimal comma", () => {
    expect(formatNumber(85000, "ru")).toBe("85\u00a0000");
    expect(formatNumber(1234.5, "ru")).toBe("1\u00a0234,5");
  });

  it("puts the currency after the amount, and roubles have their symbol", () => {
    expect(formatMoney(85000, "EUR", "ru")).toBe("85\u00a0000\u00a0€");
    expect(formatMoney(85000, "CHF", "ru")).toBe("85\u00a0000\u00a0CHF");
    expect(formatMoney(3600000, "RUB", "ru")).toBe("3\u00a0600\u00a0000\u00a0₽");
    expect(withCurrency("80k", "USD", "ru")).toBe("80k\u00a0$");
    expect(withCurrency("80k", "Bitcoin", "ru")).toBe("80k Bitcoin");
    expect(withCurrency("80k", null, "ru")).toBe("80k");
    expect(formatMoney(85000, "RUB", "en")).toBe("85,000 RUB");
  });

  it("starts the week on Monday", () => {
    expect(firstDayOfWeek("ru")).toBe(1);
  });
});

describe("number boxes and decimals", () => {
  afterEach(() => localStorage.clear());

  it("a money box is grouped the language's way", () => {
    const shown = (lang: string) => [moneyBox(lang).thousandSeparator, moneyBox(lang).decimalSeparator];
    for (const lang of ["en", "en-XA", "zh-CN", "es"]) expect(shown(lang), lang).toEqual([",", "."]);
    expect(shown("ru")).toEqual(["\u00a0", ","]);
    saveFormats("es-ES");
    expect(shown("es")).toEqual([".", ","]);
  });

  it("a mark with three or more digits after it is a thousands mark; any other decimal is left alone", () => {
    for (const [held, amount] of [
      ["85.000", 85000],
      [85.123, 85123],
      ["1250.000", 1250000],
      ["1.000000", 1000000],
      ["85.0000", 850000],
      ["085.000", 85000],
      [85000, 85000],
      ["85000.50", "85000.50"],
      ["85.00", "85.00"],
      ["0.500", "0.500"],
      ["", ""],
    ] as const)
      expect(wholeAmount(held), String(held)).toBe(amount);
  });

  it("a percentage box takes a point or a comma, and shows the language's", () => {
    expect(percentBox("en")).toEqual({ decimalSeparator: ".", allowedDecimalSeparators: [".", ","] });
    expect(percentBox("ru").decimalSeparator).toBe(",");
  });

  it("writes a decimal as toFixed does, with the language's mark", () => {
    for (const n of [1.45, 2.25, 1234.56, 0.05]) expect(formatDecimal(n, "en", 1)).toBe(n.toFixed(1));
    expect(formatDecimal(2.5, "ru", 1)).toBe("2,5");
    expect(formatDecimal(5.5, "ru")).toBe("5,5");
    expect(formatDecimal(6, "en")).toBe("6");
    expect(formatDecimal(2.5, "es", 1)).toBe("2.5");
    saveFormats("es-ES");
    expect(formatDecimal(0.045, "es", 3)).toBe("0,045");
  });
});
