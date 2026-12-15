import { MantineProvider } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Contact } from "../api/client";
import { mockApi } from "../test/mockApi";
import { PossibleDuplicates } from "./MergePerson";

const person = (id: string, agency_id: string | null) =>
  ({
    id,
    name: "Alex Morgan",
    title: null,
    agency_id,
    company_id: null,
    details: [],
    created_at: "",
    updated_at: "",
  }) as unknown as Contact;

afterEach(() => vi.unstubAllGlobals());

describe("possible duplicates", () => {
  it("names where the other one is, a deleted agency too", async () => {
    const calls = mockApi({
      "/api/v1/contacts": [person("c1", null), person("c2", "ag9")],
      "/api/v1/companies": [],
      // Only the lookup (include_deleted) has it: the live list leaves it out.
      "/api/v1/agencies": (url: URL) =>
        url.searchParams.get("include_deleted")
          ? [{ id: "ag9", name: "Gone Talent", website: null, deleted_at: "2026-11-29T09:00:00Z" }]
          : [],
    });
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <MantineProvider>
        <QueryClientProvider client={qc}>
          <PossibleDuplicates person={person("c1", null)} />
        </QueryClientProvider>
      </MantineProvider>,
    );
    expect(
      await screen.findByRole("button", { name: "Merge Alex Morgan (Gone Talent) into this one" }),
    ).toBeInTheDocument();
    expect(calls.some((c) => c.path === "/api/v1/agencies?include_deleted=true")).toBe(true);
  });
});
