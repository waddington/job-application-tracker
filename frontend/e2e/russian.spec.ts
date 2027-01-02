import { englishLeft } from "./everyPage";
import { expect, test } from "./fixtures";

// Russian, switched on: a Russian browser getting it, choosing it, and every page in it with no
// English left of the app's own text (everyPage.ts).

test.describe("a browser set to Russian", () => {
  test.use({ locale: "ru-RU" });

  test("gets Russian without choosing it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    await expect(page.getByRole("button", { name: "Язык: Русский" })).toBeVisible();
  });

  test("every page is in Russian, with no English of the app's own left", async ({ page, request }) => {
    expect(await englishLeft(page, request, "ru")).toEqual({});
  });
});

test.describe("an English browser", () => {
  test("can choose Русский, and it's remembered", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("menuitem", { name: "Русский" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    await expect(page.getByRole("heading", { name: "Ваш ход" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("jat.language"))).toBe("ru");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Ваш ход" })).toBeVisible();
    // And back.
    await page.getByRole("button", { name: "Язык: Русский" }).click();
    await page.getByRole("menuitem", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Your move" })).toBeVisible();
  });
});
