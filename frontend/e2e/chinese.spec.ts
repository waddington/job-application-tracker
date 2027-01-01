import { englishLeft } from "./everyPage";
import { expect, test } from "./fixtures";

// Simplified Chinese, switched on: choosing it, a Chinese browser getting it, and every page in
// it with no English left of the app's own text (everyPage.ts).

test.describe("a browser set to Simplified Chinese", () => {
  test.use({ locale: "zh-CN" });

  test("gets Chinese without choosing it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.getByRole("button", { name: "语言：简体中文" })).toBeVisible();
  });

  test("every page is in Chinese, with no English of the app's own left", async ({ page, request }) => {
    expect(await englishLeft(page, request, "zh-CN")).toEqual({});
  });
});

test.describe("an English browser", () => {
  test("can choose 简体中文, and it's remembered", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("menuitem", { name: "简体中文" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.getByRole("heading", { name: "轮到你" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("jat.language"))).toBe("zh-CN");
    await page.reload();
    await expect(page.getByRole("heading", { name: "轮到你" })).toBeVisible();
    // And back.
    await page.getByRole("button", { name: "语言：简体中文" }).click();
    await page.getByRole("menuitem", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Your move" })).toBeVisible();
  });
});
