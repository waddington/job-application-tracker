import { afterEach, describe, expect, it, vi } from "vitest";

import { DRAFT_LANGUAGES } from "./language";

// i18n/index.ts loads a draft language's text only on a dev server (docs/guide/adding-a-language.md
// "Translating in parts"). Its own file, since it loads the app's i18n afresh under each setting.

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

const loaded = async () => Object.keys((await import(".")).i18n.options.resources ?? {});

describe("draft languages' text", () => {
  it("is loaded on a dev server", async () => {
    vi.stubEnv("DEV", true);
    expect(await loaded()).toEqual(expect.arrayContaining(Object.keys(DRAFT_LANGUAGES)));
  });

  it("isn't loaded in a built app, while shipped languages are", async () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("PROD", true);
    const languages = await loaded();
    expect(languages).toEqual(expect.arrayContaining(["en", "zh-CN", "es", "ru"]));
    for (const draft of Object.keys(DRAFT_LANGUAGES)) expect(languages).not.toContain(draft);
  });
});
