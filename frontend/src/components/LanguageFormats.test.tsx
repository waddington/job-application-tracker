import { Calendar } from "@mantine/dates";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  type RouterHistory,
} from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { App } from "../App";
import { i18n } from "../i18n";
import { FORMATS_KEY, saveFormats, STORAGE_KEY } from "../i18n/language";
import { makeRouter } from "../router";
import { mockApi } from "../test/mockApi";

// Spanish's two entries in the language switch (docs/rfc/es.md): one translation, with Latin
// America's formats or Spain's. While Spanish is a draft, only a dev server offers them.

const HEALTH = { status: "ok", version: "1.1.3", schema: "0014", schema_head: "0014", git_repo: true };

// A made-up offer in euros, so the Offers page shows an amount with its symbol.
const OFFER = {
  id: "o1",
  application_id: "a1",
  status: "pending",
  received_on: "2026-09-28",
  respond_by: "2026-10-05",
  start_on: null,
  employment_type: "permanent",
  currency: "EUR",
  salary: 85000,
  bonus: null,
  equity: null,
  equity_value: null,
  pension_percent: null,
  holiday_days: null,
  day_rate: null,
  ir35: null,
  contract_months: null,
  benefits: null,
  notes: null,
  annual_value: 85000,
  value_basis: "salary",
  company_name: "Contoso",
  role_title: "Backend Engineer",
  stage: "offer",
  created_at: "2026-09-28T10:00:00Z",
  updated_at: "2026-09-28T10:00:00Z",
};

afterEach(async () => {
  cleanup();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  localStorage.clear();
  await i18n.changeLanguage("en");
});

async function openSwitch(name = "Language: English") {
  fireEvent.click(await screen.findByRole("button", { name }));
}

function renderApp(path = "/no-such-page") {
  mockApi({ "/api/v1/health": HEALTH, "/api/v1/offers": [OFFER] });
  render(<App router={makeRouter(createMemoryHistory({ initialEntries: [path] }))} />);
}

describe("Spanish in the language switch", () => {
  it("offers Latin America's and Spain's formats, keeps the one chosen, and redraws the page in it", async () => {
    renderApp("/offers");
    expect((await screen.findAllByText(/€85,000/)).length).toBeGreaterThan(0);
    await openSwitch();
    const latam = await screen.findByRole("menuitem", {
      name: "Español (Latinoamérica) (draft)",
      hidden: true,
    });
    expect(latam).toHaveAttribute("lang", "es-419");
    fireEvent.click(await screen.findByRole("menuitem", { name: "Español (España) (draft)", hidden: true }));
    expect(
      await screen.findByRole("button", { name: "Language: Español (España) (draft)" }),
    ).toBeInTheDocument();
    expect(i18n.language).toBe("es");
    expect(document.documentElement.getAttribute("lang")).toBe("es");
    expect(localStorage.getItem(FORMATS_KEY)).toBe("es-ES");
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull(); // a draft language isn't kept
    // The page itself, not just the helper: Spain writes the amount first.
    // (Testing Library turns the no-break space into a plain one before matching.)
    expect((await screen.findAllByText(/85\.000 €/)).length).toBeGreaterThan(0);
    expect(screen.queryByText(/€85,000/)).toBeNull();

    // Back to Latin America's: the same language, other formats, and the page follows.
    await openSwitch("Language: Español (España) (draft)");
    const spain = await screen.findByRole("menuitem", { name: "Español (España) (draft)", hidden: true });
    expect(spain).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("menuitem", { name: "Español (Latinoamérica) (draft)", hidden: true }));
    expect(
      await screen.findByRole("button", { name: "Language: Español (Latinoamérica) (draft)" }),
    ).toBeInTheDocument();
    expect(localStorage.getItem(FORMATS_KEY)).toBe("es-419");
    expect((await screen.findAllByText(/€85,000/)).length).toBeGreaterThan(0);
    expect(screen.queryByText(/85\.000 €/)).toBeNull();
  }, 30_000);

  it("isn't offered in a built app", async () => {
    vi.stubEnv("DEV", false);
    renderApp();
    await openSwitch();
    expect(await screen.findByRole("menuitem", { name: "English", hidden: true })).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: /Español/, hidden: true })).toBeNull();
  });
});

describe("the calendars' first day of the week", () => {
  // The app's providers around a bare calendar, so this checks App.tsx's DatesProvider.
  const calendarRouter = (history: RouterHistory) =>
    createRouter({
      routeTree: createRootRoute({ component: () => <Calendar defaultDate="2026-03-05" /> }),
      history,
    }) as unknown as ReturnType<typeof makeRouter>;
  const firstColumn = () => screen.getAllByRole("columnheader")[0]!.textContent;

  it("is Sunday in Latin American Spanish's formats and Monday in Spain's and in English", async () => {
    render(<App router={calendarRouter(createMemoryHistory())} />);
    expect(await screen.findAllByRole("columnheader")).not.toHaveLength(0);
    expect(firstColumn()).toBe("Mo");
    await act(() => i18n.changeLanguage("es"));
    expect(firstColumn()).toBe("do");
    saveFormats("es-ES");
    await act(() => i18n.changeLanguage("es"));
    expect(firstColumn()).toBe("lu");
  });
});
