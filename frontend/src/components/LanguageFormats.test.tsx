import { createMemoryHistory } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { App } from "../App";
import { i18n } from "../i18n";
import { FORMATS_KEY, STORAGE_KEY } from "../i18n/language";
import { makeRouter } from "../router";
import { mockApi } from "../test/mockApi";
import { formatNumber } from "../utils/format";

// Spanish's two entries in the language switch (docs/rfc/es.md): one translation, with Latin
// America's formats or Spain's. While Spanish is a draft, only a dev server offers them.

const HEALTH = { status: "ok", version: "1.1.3", schema: "0014", schema_head: "0014", git_repo: true };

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

function renderApp() {
  mockApi({ "/api/v1/health": HEALTH });
  render(<App router={makeRouter(createMemoryHistory({ initialEntries: ["/no-such-page"] }))} />);
}

describe("Spanish in the language switch", () => {
  it("offers Latin America's and Spain's formats, and keeps the formats chosen", async () => {
    renderApp();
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
    expect(formatNumber(85000, i18n.language)).toBe("85.000");

    // Back to Latin America's: the same language, other formats.
    await openSwitch("Language: Español (España) (draft)");
    const spain = await screen.findByRole("menuitem", { name: "Español (España) (draft)", hidden: true });
    expect(spain).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("menuitem", { name: "Español (Latinoamérica) (draft)", hidden: true }));
    expect(
      await screen.findByRole("button", { name: "Language: Español (Latinoamérica) (draft)" }),
    ).toBeInTheDocument();
    expect(localStorage.getItem(FORMATS_KEY)).toBe("es-419");
    expect(formatNumber(85000, i18n.language)).toBe("85,000");
  });

  it("isn't offered in a built app", async () => {
    vi.stubEnv("DEV", false);
    renderApp();
    await openSwitch();
    expect(await screen.findByRole("menuitem", { name: "English", hidden: true })).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: /Español/, hidden: true })).toBeNull();
  });
});
