// Which language to show (docs/rfc/i18n.md §6): a choice saved in this browser (the switch in
// the header), else the browser's own languages, else English. In dev, ?lang= overrides both,
// including the pseudo-language.

/** Languages the app ships. A language moves here from DRAFT_LANGUAGES when every namespace is translated. */
export const LANGUAGES = ["en", "zh-CN", "es", "ru"] as const;
export type Language = (typeof LANGUAGES)[number];
/** Each language's name in itself, as the switch lists it: never translated. */
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  "zh-CN": "简体中文",
  es: "Español",
  ru: "Русский",
};
/**
 * Languages still being translated, by code, each with its name in itself. A draft is offered to
 * nobody: only a dev server shows it, with ?lang=<code> or the switch, so its translation can be
 * checked as it grows. Its text files may be some of the namespaces, not all: the rest show in
 * English. Move it to LANGUAGES when every namespace is translated (catalog.test.ts checks this;
 * docs/guide/adding-a-language.md "Translating in parts").
 */
export const DRAFT_LANGUAGES: Readonly<Record<string, string>> = {};
export const FALLBACK: Language = "en";
/** The guide the switch links to. A test checks the file is there, so don't move it without this. */
export const ADD_LANGUAGE_GUIDE =
  "https://github.com/waddington/job-application-tracker/blob/main/docs/guide/adding-a-language.md";
/**
 * Dev-only: accented, longer text that shows any string the translation layer missed.
 * Registered as en-XA, the standard pseudo-locale, so plurals follow English rules: an
 * unknown tag like "pseudo" makes Intl.PluralRules use the machine's own locale, and a
 * Polish browser would then look for "few" forms pseudo doesn't have.
 */
export const PSEUDO = "en-XA";
/** What you type in the URL for it: ?lang=pseudo. */
export const PSEUDO_ALIAS = "pseudo";
export const STORAGE_KEY = "jat.language";

/** The language in `list` that `code` asks for: "en-GB" → "en"; an exact match ("zh-cn") wins over its prefix ("zh"). */
function match<T extends string>(list: readonly T[], code: string | null | undefined): T | undefined {
  if (!code) return undefined;
  const lower = code.toLowerCase();
  return (
    list.find((lang) => lang.toLowerCase() === lower) ??
    list.find((lang) => lang.toLowerCase() === lower.split("-")[0])
  );
}

/**
 * A browser's code for Simplified Chinese, however it's written: zh, zh-CN, zh-SG, zh-Hans,
 * zh-Hans-CN. Traditional Chinese (zh-TW, zh-HK, zh-MO, zh-Hant…) isn't, and stays English
 * until it has its own translation (docs/rfc/zh-cn.md).
 */
export function isSimplifiedChinese(code: string): boolean {
  const [lang, ...rest] = code.toLowerCase().replaceAll("_", "-").split("-");
  if (lang !== "zh") return false;
  if (rest.includes("hans")) return true;
  // Traditional by script or region ("cht" is old Internet Explorer's), and other Chinese
  // languages written with a zh- prefix (Cantonese, Min Nan, Hakka): not Mandarin in Simplified.
  return !rest.some((part) => ["hant", "tw", "hk", "mo", "cht", "yue", "min", "hakka"].includes(part));
}

/** A browser's code for Spanish, from anywhere: es, es-ES, es-MX, es-419, es-AR, es_AR… (docs/rfc/es.md). */
export function isSpanish(code: string): boolean {
  return code.toLowerCase().replaceAll("_", "-").split("-")[0] === "es";
}

/** Codes a browser may send for a language that `match` alone wouldn't take as it. */
const ASKS_FOR: Readonly<Record<string, (code: string) => boolean>> = {
  "zh-CN": isSimplifiedChinese,
  es: isSpanish,
};

/** The language in `list` that `code` asks for, by match() or a language's own test (ASKS_FOR). */
function find<T extends string>(list: readonly T[], code: string | null | undefined): T | undefined {
  if (!code) return undefined;
  return match(list, code) ?? list.find((lang) => ASKS_FOR[lang]?.(code));
}

const shipped = (code: string | null | undefined): Language | undefined => find(LANGUAGES, code);

export interface LanguageSources {
  /** location.search, e.g. "?lang=pseudo". Only read when `dev`. */
  search?: string;
  /** The saved choice (localStorage `jat.language`). */
  stored?: string | null;
  /** navigator.languages, most preferred first. */
  browser?: readonly string[];
  dev?: boolean;
  /** The draft languages' codes; tests pass their own. Only ?lang= on a dev server picks one. */
  drafts?: readonly string[];
}

export function pickLanguage({
  search = "",
  stored,
  browser = [],
  dev = false,
  drafts = Object.keys(DRAFT_LANGUAGES),
}: LanguageSources): string {
  if (dev) {
    const asked = new URLSearchParams(search).get("lang");
    if (asked === PSEUDO_ALIAS || asked === PSEUDO) return PSEUDO;
    // One list, so an exact draft ("pt-BR") wins over a shipped language's prefix ("pt").
    const fromUrl = find([...LANGUAGES, ...drafts], asked);
    if (fromUrl) return fromUrl;
  }
  return shipped(stored) ?? browser.map(shipped).find(Boolean) ?? FALLBACK;
}

/** Whether a code is one of the shipped languages (not the pseudo-language or a draft, say). */
export const isLanguage = (code: string): code is Language => (LANGUAGES as readonly string[]).includes(code);

/** Whether a code is a language still being translated (DRAFT_LANGUAGES). */
export const isDraft = (code: string): boolean => Object.hasOwn(DRAFT_LANGUAGES, code);

/** Remember the choice in this browser (nothing happens where storage isn't available). */
export function saveLanguage(lang: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // a private window: it lasts until the page reloads
  }
}

/** The saved choice, or null where storage isn't available (private windows, some previews). */
export function storedLanguage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export interface FormatChoice {
  /** The locale dates, numbers and money follow: "es-419". */
  locale: string;
  /** Its entry in the switch, in the language itself: never translated. */
  name: string;
}

/**
 * Languages written with different formats by region (docs/rfc/es.md): one choice per region, the
 * first the default. The switch lists each as its own entry; all show the same translation, and
 * only dates, numbers, money and the week's first day differ (utils/format.ts).
 */
export const FORMAT_CHOICES: Readonly<Record<string, readonly FormatChoice[]>> = {
  es: [
    { locale: "es-419", name: "Español (Latinoamérica)" },
    { locale: "es-ES", name: "Español (España)" },
  ],
};
export const FORMATS_KEY = "jat.formats";

/** A choice storage wouldn't take (a private window, a full quota): it lasts until the page reloads. */
let unsavedFormats: string | null = null;

/** A language's format choices ("es", "es-MX" → Spanish's), or none. */
export function formatChoices(lang: string): readonly FormatChoice[] {
  const key = [lang, lang.toLowerCase().split("-")[0]!].find((k) => Object.hasOwn(FORMAT_CHOICES, k));
  return key ? FORMAT_CHOICES[key]! : [];
}

/** The formats chosen for a language in this browser, else its first choice; undefined for a language with none. */
export function chosenFormats(lang: string): string | undefined {
  const choices = formatChoices(lang);
  let saved = unsavedFormats;
  if (saved === null) {
    try {
      saved = window.localStorage.getItem(FORMATS_KEY);
    } catch {
      // nothing saved, and nothing chosen since the page loaded
    }
  }
  return (choices.find((choice) => choice.locale === saved) ?? choices[0])?.locale;
}

/** Remember a format choice ("es-ES") in this browser, next to the language. */
export function saveFormats(locale: string) {
  try {
    window.localStorage.setItem(FORMATS_KEY, locale);
    unsavedFormats = null;
  } catch {
    unsavedFormats = locale; // even if reading still works, what's stored is the old choice
  }
}
