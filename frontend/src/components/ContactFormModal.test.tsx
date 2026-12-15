import { MantineProvider } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { mockApi } from "../test/mockApi";
import { ContactFormModal } from "./ContactFormModal";

afterEach(() => {
  vi.unstubAllGlobals();
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

const made = (id: string, name: string) => ({ id, name, website: null, created_at: "", updated_at: "" });

/**
 * Picks `+ Add "<name>"` in a box, holds its POST until the test lets it go, then clicks Add person the moment the
 * button stops loading: before React has run the effects of that render, as a quick click (or a busy PC) can.
 */
async function addThenSaveAtOnce(kind: "agencies" | "companies", label: string, name: string) {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  const createdList: unknown[] = [];
  let count = 0;
  const calls = mockApi({
    "/api/v1/agencies": () => (kind === "agencies" ? createdList : []),
    "/api/v1/companies": () => (kind === "companies" ? createdList : []),
    "POST /api/v1/contacts": (_url: URL, init: RequestInit | undefined) => ({
      ...JSON.parse(String(init?.body)),
      id: "p1",
      details: [],
      created_at: "",
      updated_at: "",
    }),
  });
  const answer = globalThis.fetch;
  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = input instanceof Request ? input : null;
    const method = (request?.method ?? init?.method ?? "GET").toUpperCase();
    const path = new URL(request ? request.url : String(input), "http://localhost").pathname;
    if (path !== `/api/v1/${kind}`) return answer(input, init);
    // The list's refresh after + Add takes a while to come back, as over a network.
    if (method === "GET" && count > 0) await new Promise((resolve) => setTimeout(resolve, 300));
    if (method === "GET") return answer(input, init);
    count += 1;
    if (count === 1) await held;
    const one = made(`new${count}`, name);
    createdList.push(one);
    calls.push({ method, path, body: { name } });
    return new Response(JSON.stringify(one), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  });
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <MantineProvider>
      <QueryClientProvider client={client}>
        <ContactFormModal opened onClose={() => {}} />
      </QueryClientProvider>
    </MantineProvider>,
  );
  fireEvent.change(await screen.findByLabelText("Name"), { target: { value: "Quick Person" } });
  const box = screen.getAllByLabelText(label)[0]!;
  box.focus();
  fireEvent.change(box, { target: { value: name } });
  fireEvent.click(await screen.findByRole("option", { name: `+ Add "${name}"`, hidden: true }));
  const submit = screen.getByRole("button", { name: "Add person" });
  await waitFor(() => expect(submit).toHaveAttribute("data-loading"));

  // From here React runs as in a browser, so the click can land between a render and its effects.
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false;
  const clicked = new Promise<void>((resolve) => {
    const watch = new MutationObserver(() => {
      if (submit.hasAttribute("data-loading")) return;
      watch.disconnect();
      submit.click();
      resolve();
    });
    watch.observe(submit, { attributes: true });
  });
  release();
  await clicked;
  await waitFor(() =>
    expect(calls.some((c) => c.method === "POST" && c.path === "/api/v1/contacts")).toBe(true),
  );
  return {
    made: calls.filter((c) => c.method === "POST" && c.path === `/api/v1/${kind}`),
    person: calls.find((c) => c.method === "POST" && c.path === "/api/v1/contacts")?.body as Record<
      string,
      unknown
    >,
  };
}

test("saving at once after + Add makes a new company once and keeps the person at it", async () => {
  const { made, person } = await addThenSaveAtOnce("companies", "Company", "Too Quick Co");
  expect(made).toHaveLength(1);
  expect(person.company_id).toBe("new1");
});

test("saving at once after + Add makes a new agency once and keeps the person at it", async () => {
  const { made, person } = await addThenSaveAtOnce("agencies", "Agency", "Too Quick Agency");
  expect(made).toHaveLength(1);
  expect(person.agency_id).toBe("new1");
});
