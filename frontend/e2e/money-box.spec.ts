import type { Locator, Page } from "@playwright/test";

import { expect, test } from "./fixtures";

// The boxes pay is typed into (components/MoneyInput.tsx). Typed a key at a time or pasted, since
// fill() skips the box's own reading of each key: "85,000" was once kept as 85.

const LANGUAGES = [
  { name: "English", language: "en", formats: "", group: ",", add: "Add offer", salary: "Base salary" },
  { name: "Chinese", language: "zh-CN", formats: "", group: ",", add: "添加 Offer", salary: "基本工资" },
  {
    name: "Latin American Spanish",
    language: "es",
    formats: "es-419",
    group: ",",
    add: "Agregar oferta",
    salary: "Salario base",
  },
  {
    name: "Spain's Spanish",
    language: "es",
    formats: "es-ES",
    group: ".",
    add: "Agregar oferta",
    salary: "Salario base",
  },
];

const TYPED = ["85000", "85,000", "85.000", "85 000", "85,000.00", "85.000,00"];
const PASTED = [...TYPED, "£85,000", "85.000 €", "85\u00a0000", "85000.00", "85000,00"];
const MILLION = ["1,250,000", "1.250.000", "1 250 000"];

/** Pastes as a browser does: the box's own paste handler first, else the text goes in. */
async function paste(page: Page, box: Locator, text: string) {
  await box.focus();
  const handled = await box.evaluate((input, pasted) => {
    const data = new DataTransfer();
    data.setData("text/plain", pasted);
    return !input.dispatchEvent(
      new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }),
    );
  }, text);
  if (!handled) await page.keyboard.insertText(text);
}

/** "85,000" or "85.000", perhaps with its ",00": the whole amount, grouped the language's way. */
const shows = (amount: string, group: string) => {
  const mark = group === "," ? "\\." : ",";
  return new RegExp(`^${amount.replaceAll(",", `\\${group}`)}(${mark}0+)?$`);
};

for (const { name, language, formats, group, add, salary } of LANGUAGES) {
  test(`${name}: an amount of pay is kept whole however it's written`, async ({ page, request }) => {
    const made = await request.post("/api/v1/applications/quick", {
      data: { company_name: `Money ${name}`, role_title: "Engineer", route: "direct", tags: [] },
    });
    const { id } = (await made.json()) as { id: string };
    await page.addInitScript(
      ([lang, choice]) => {
        localStorage.setItem("jat.language", lang!);
        if (choice) localStorage.setItem("jat.formats", choice);
      },
      [language, formats],
    );
    await page.goto(`/applications/${id}`);
    await page.getByRole("button", { name: add }).first().click();
    const dialog = page.getByRole("dialog");
    const box = dialog.getByLabel(salary, { exact: true });
    // Again if need be: the box puts its cursor back just after a change, which can undo a
    // Select all pressed in the same instant.
    const clear = () =>
      expect(async () => {
        await box.press("ControlOrMeta+a");
        await box.press("Backspace");
        await expect(box).toHaveValue("", { timeout: 250 });
      }).toPass({ timeout: 8_000 });

    for (const [texts, amount] of [
      [TYPED, "85,000"],
      [MILLION, "1,250,000"],
    ] as const)
      for (const text of texts) {
        await box.pressSequentially(text);
        await expect(box, `typed ${text}`).toHaveValue(shows(amount, group));
        await clear();
      }
    for (const [texts, amount] of [
      [PASTED, "85,000"],
      [MILLION, "1,250,000"],
    ] as const)
      for (const text of texts) {
        await paste(page, box, text);
        await expect(box, `pasted ${text}`).toHaveValue(shows(amount, group));
        await clear();
      }

    // And what's saved is what was typed, with a mark the language doesn't use.
    await box.pressSequentially(group === "," ? "85.000" : "85,000");
    const pension = dialog.locator('input[inputmode="decimal"], input[inputmode="numeric"]').nth(2);
    await pension.pressSequentially("5,5");
    await expect(pension).toHaveValue(group === "," ? "5.5" : "5,5");
    await dialog.getByRole("button", { name: add }).click();
    await expect(dialog).toBeHidden();
    const offers = await request.get(`/api/v1/offers?application_id=${id}`);
    expect(await offers.json()).toMatchObject([{ salary: 85000, pension_percent: 5.5 }]);
  });
}

test("the role form's pay boxes, and editing an amount already there", async ({ page }) => {
  await page.goto("/roles");
  await page.getByRole("button", { name: "Add role" }).first().click();
  const dialog = page.getByRole("dialog");
  for (const label of [/^Salary from/, /^Salary to/]) {
    const box = dialog.getByLabel(label);
    await box.pressSequentially("85,000");
    await expect(box).toHaveValue("85,000");
    // One more digit, and one fewer: still the same number, regrouped.
    await box.pressSequentially("5");
    await expect(box).toHaveValue("850,005");
    await box.press("Backspace");
    await box.press("Backspace");
    await expect(box).toHaveValue("8,500");
  }
});
