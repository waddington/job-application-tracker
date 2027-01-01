import { englishLeft } from "./everyPage";
import { expect, test } from "./fixtures";

// Spanish, switched on: a Spanish browser getting it, choosing it with either region's formats,
// and every page in it with no English left of the app's own text (everyPage.ts).

test.describe("a browser set to Spanish", () => {
  test.use({ locale: "es-MX" });

  test("gets Spanish without choosing it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("button", { name: "Idioma: Español (Latinoamérica)" })).toBeVisible();
  });

  test("every page is in Spanish, with no English of the app's own left", async ({ page, request }) => {
    expect(await englishLeft(page, request, "es")).toEqual({});
  });
});

test.describe("an English browser", () => {
  test("can choose Español with Spain's formats, and both are remembered", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("menuitem", { name: "Español (España)" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("heading", { name: "Te toca" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("jat.language"))).toBe("es");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Te toca" })).toBeVisible();
    // And back.
    await page.getByRole("button", { name: "Idioma: Español (España)" }).click();
    await page.getByRole("menuitem", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Your move" })).toBeVisible();
  });
});
