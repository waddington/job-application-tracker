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

    // Set directly and checked: Home and End don't move the cursor in a box on a Mac, and the box
    // may still be putting its own cursor back.
    const caretAt = (place: number | "end") =>
      expect(async () => {
        const put = () =>
          box.evaluate((input: HTMLInputElement, at) => {
            const to = at === "end" ? input.value.length : at;
            if (input.selectionStart === to && input.selectionEnd === to) return true;
            input.setSelectionRange(to, to);
            return false;
          }, place);
        await put();
        await page.waitForTimeout(50);
        expect(await put()).toBe(true);
      }).toPass({ timeout: 8_000 });

    // Changing an amount that's already there, with the mark the language doesn't use.
    const other = group === "," ? "." : ",";
    const over = async (text: string) => {
      await expect(async () => {
        await box.press("ControlOrMeta+a");
        expect(await box.evaluate((i: HTMLInputElement) => i.selectionEnd! - i.selectionStart!)).toBe(
          (await box.inputValue()).length,
        );
      }).toPass({ timeout: 8_000 });
      await paste(page, box, text);
    };
    await box.pressSequentially("85000");
    await over(`85${other}000`);
    await expect(box, "pasted over the same amount").toHaveValue(shows("85,000", group));
    await caretAt("end");
    await box.press("0");
    await expect(box, "then one more digit").toHaveValue(shows("850,000", group));
    await over(`85${other}000`);
    await caretAt("end");
    await box.press("Backspace");
    await expect(box, "then one fewer").toHaveValue(shows("8,500", group));
    for (const [whole, steps] of [
      ["85000", 2],
      ["1000000", 1],
    ] as const) {
      await clear();
      await box.pressSequentially(whole);
      await caretAt(steps);
      await box.press(other);
      const amount = Number(whole).toLocaleString("en-GB");
      await expect(box, `a mark typed inside ${amount}`).toHaveValue(shows(amount, group));
    }
    await clear();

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

test("the role form's pay boxes keep amounts whole, and save them", async ({ page, request }) => {
  await page.goto("/roles");
  await page.getByRole("button", { name: "Add role" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Company").first().click();
  await page.getByRole("option", { name: "Contoso", exact: true }).click();
  await dialog.getByPlaceholder("Platform Engineer").fill("Paid Engineer");
  const from = dialog.getByLabel(/^Salary from/);
  await from.pressSequentially("85,000");
  await expect(from).toHaveValue("85,000");
  await from.press("5"); // one more digit, and two fewer: regrouped each time
  await expect(from).toHaveValue("850,005");
  await from.press("Backspace");
  await expect(from).toHaveValue("85,000");
  await dialog.getByLabel(/^Salary to/).pressSequentially("95.000");
  await dialog.getByRole("button", { name: "Add role" }).click();
  await expect(dialog).toBeHidden();
  const roles = (await (await request.get("/api/v1/roles")).json()) as { title: string }[];
  expect(roles.find((role) => role.title === "Paid Engineer")).toMatchObject({
    salary_min: 85000,
    salary_max: 95000,
  });
});
