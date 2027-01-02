import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";

// The buttons for someone you're waiting on, and for what they said back: whatever the language and the
// width, they go onto a second line rather than being cut short or running past their card.

/** Buttons in `main` with their text cut short, or past the edge of the box they're in or of the window. */
const cut = (page: Page) =>
  page.locator("main").evaluate((main) =>
    [...main.querySelectorAll<HTMLElement>("button.mantine-Button-root")]
      .filter((b) => b.offsetParent)
      .filter((b) => {
        const label = b.querySelector(".mantine-Button-label")!;
        const box = b.closest(".mantine-Stack-root")!.getBoundingClientRect();
        const right = b.getBoundingClientRect().right;
        return label.scrollWidth > label.clientWidth + 1 || right > box.right + 1 || right > innerWidth;
      })
      .map((b) => b.textContent),
  );

const LANGUAGES = {
  "en-GB": /^Not interested/,
  "es-MX": /^Sin interés/,
  "ru-RU": /^Неинтересно/,
  "zh-CN": /^不感兴趣/,
};

for (const [locale, notInterested] of Object.entries(LANGUAGES)) {
  test.describe(locale, () => {
    test.use({ locale });

    for (const width of [1600, 1280, 375]) {
      test(`nothing is cut off at ${width} px`, async ({ page, request }) => {
        await page.setViewportSize({ width, height: 1000 });
        await page.goto("/");
        await expect(page.getByRole("button", { name: notInterested }).first()).toBeVisible();
        expect(await cut(page)).toEqual([]);

        const people = (await (await request.get("/api/v1/contacts")).json()) as {
          id: number;
          name: string;
        }[];
        await page.goto(`/people/${people.find((p) => p.name === "Alex Morgan")!.id}`);
        await expect(page.getByRole("button", { name: notInterested }).first()).toBeVisible();
        expect(await cut(page)).toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        ).toBeLessThanOrEqual(0);
      });
    }

    test("nor for someone you've marked not interested, at 375 px", async ({ page, request }) => {
      const made = await request.post("/api/v1/contacts", { data: { name: `Closed ${locale}` } });
      const { id } = (await made.json()) as { id: number };
      await request.patch(`/api/v1/contacts/${id}`, {
        data: { closed_as: "not_interested", closed_on: "2026-09-28" },
      });
      await page.setViewportSize({ width: 375, height: 1000 });
      await page.goto(`/people/${id}`);
      await expect(page.getByText(/2026/).first()).toBeVisible();
      expect(await cut(page)).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      ).toBeLessThanOrEqual(0);
    });
  });
}
