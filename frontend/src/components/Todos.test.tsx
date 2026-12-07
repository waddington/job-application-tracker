import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { mockApi, mockApiAnswering, todo } from "../test/mockApi";
import { AddTodo, dueLabel, TodosCard } from "./Todos";

function renderCard() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  // TodoLine links to what a to-do is about, so it needs a router around it.
  const router = createRouter({
    routeTree: createRootRoute({ component: () => <TodosCard entityType="contact" entityId="c1" /> }),
    history: createMemoryHistory(),
  });
  render(
    <MantineProvider>
      <Notifications />
      <QueryClientProvider client={qc}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </MantineProvider>,
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("to-dos", () => {
  it("lists a person's to-dos, ticks one off and adds another", async () => {
    const calls = mockApi({
      "GET /api/v1/todos": [todo(), todo({ id: "t0", text: "Send my CV", done_at: "2026-10-01T09:00:00Z" })],
      "PATCH /api/v1/todos/t1": todo({ done_at: "2026-10-02T09:00:00Z" }),
      "PATCH /api/v1/todos/t2": todo({ id: "t2", done_at: "2026-10-02T09:00:00Z" }),
      "POST /api/v1/todos": todo({ id: "t2", text: "Ask about rates" }),
      "DELETE /api/v1/todos/t0": {},
    });
    renderCard();
    expect(await screen.findByText("Reply to their message")).toBeInTheDocument();
    expect(calls[0]!.path).toMatch(
      /^\/api\/v1\/todos\?entity_type=contact&entity_id=c1&status=all&today=\d{4}-\d\d-\d\d$/,
    );
    // Done ones stay in view, ticked, so you can untick one ticked by mistake.
    expect(screen.getByRole("checkbox", { name: "Send my CV" })).toBeChecked();

    fireEvent.click(screen.getByRole("checkbox", { name: "Reply to their message" }));
    await waitFor(() =>
      expect(calls.find((c) => c.method === "PATCH")).toMatchObject({
        path: "/api/v1/todos/t1",
        body: { done: true },
      }),
    );

    fireEvent.change(screen.getByLabelText("New to-do"), { target: { value: "  Ask about rates " } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    await waitFor(() =>
      expect(calls.find((c) => c.method === "POST")?.body).toEqual({
        text: "Ask about rates",
        due_on: null,
        entity_type: "contact",
        entity_id: "c1",
      }),
    );

    // Ticking off leaves the list, so it offers an Undo.
    expect(await screen.findByText("Ticked off: Reply to their message")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    await waitFor(() =>
      expect(calls.filter((c) => c.method === "PATCH").map((c) => c.body)).toEqual([
        { done: true },
        { done: false },
      ]),
    );

    // fix-deletes-no-confirm: Delete asks first, and Cancel sends nothing.
    const confirm = vi.fn(() => false);
    vi.stubGlobal("confirm", confirm);
    fireEvent.click(screen.getByRole("button", { name: "Delete to-do: Send my CV" }));
    expect(confirm).toHaveBeenCalledWith('Delete the to-do "Send my CV"?');
    expect(calls.some((c) => c.method === "DELETE")).toBe(false);
    confirm.mockReturnValue(true);
    fireEvent.click(screen.getByRole("button", { name: "Delete to-do: Send my CV" }));
    await waitFor(() => expect(calls.some((c) => c.method === "DELETE")).toBe(true));
    // Undo adds it back as it was: same words, same subject, still done.
    fireEvent.click(await screen.findByRole("button", { name: "Undo" }));
    await waitFor(() =>
      expect(calls.filter((c) => c.method === "POST").at(-1)?.body).toEqual({
        text: "Send my CV",
        due_on: null,
        entity_type: "contact",
        entity_id: "c1",
      }),
    );
  });

  it("edits a to-do's words and date", async () => {
    const calls = mockApi({
      "GET /api/v1/todos": [todo({ due_on: "2026-10-05" })],
      "PATCH /api/v1/todos/t1": todo({ text: "Reply to Alex" }),
    });
    renderCard();
    fireEvent.click(await screen.findByRole("button", { name: "Edit to-do: Reply to their message" }));
    fireEvent.change(screen.getByLabelText("What needs doing"), { target: { value: "Reply to Alex" } });
    fireEvent.click(screen.getByRole("button", { name: "Save to-do" }));
    await waitFor(() =>
      expect(calls.find((c) => c.method === "PATCH")?.body).toEqual({
        text: "Reply to Alex",
        due_on: "2026-10-05",
      }),
    );
  });

  it("says when a to-do is due", () => {
    expect(dueLabel("2026-10-01", "2026-10-02").color).toBe("red");
    expect(dueLabel("2026-10-01", "2026-10-02").label).toMatch(/^Overdue/);
    expect(dueLabel("2026-10-02", "2026-10-02").label).toBe("Today");
    expect(dueLabel("2026-10-03", "2026-10-02").label).toBe("Tomorrow");
    expect(dueLabel("2026-10-09", "2026-10-02").label).toMatch(/^By /);
  });
});

describe("to-dos: loading and failed", () => {
  const empty = /^Nothing to do here\./;

  it("shows a skeleton while loading, not the empty text", async () => {
    mockApiAnswering({}, "/api/v1/todos", () => "hang");
    renderCard();
    expect(await screen.findByTestId("query-loading")).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText(empty)).toBeNull();
  });

  it("says a failed load failed, not that there's nothing to do, and Retry loads it", async () => {
    let how: "fail" | "ok" = "fail";
    mockApiAnswering({ "GET /api/v1/todos": [todo()] }, "/api/v1/todos", () => how);
    renderCard();
    expect(await screen.findByText("Couldn't load this.")).toBeInTheDocument();
    expect(screen.queryByText(empty)).toBeNull();
    how = "ok";
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByText("Reply to their message")).toBeInTheDocument();
    expect(screen.queryByText("Couldn't load this.")).toBeNull();
  });
});

describe("what a new to-do is about", () => {
  it("offers live agencies only, and keeps one picked that's deleted meanwhile", async () => {
    let deleted = false;
    mockApi({
      "/api/v1/contacts": [],
      "/api/v1/companies": [],
      "/api/v1/applications": [],
      "/api/v1/role-summaries": [],
      "/api/v1/agencies": () => [
        {
          id: "ag1",
          name: "Northwind Talent",
          website: null,
          deleted_at: deleted ? "2026-11-29T09:00:00Z" : null,
        },
        { id: "ag9", name: "Gone Talent", website: null, deleted_at: "2026-11-28T09:00:00Z" },
      ],
    });
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <MantineProvider>
        <QueryClientProvider client={qc}>
          <AddTodo />
        </QueryClientProvider>
      </MantineProvider>,
    );
    const box = screen.getByLabelText("About", { selector: "input:not([type=hidden])" });
    fireEvent.click(box);
    const option = await screen.findByRole("option", { name: "Northwind Talent", hidden: true });
    expect(screen.queryByRole("option", { name: "Gone Talent", hidden: true })).toBeNull();
    fireEvent.click(option);
    await waitFor(() => expect(box).toHaveValue("Northwind Talent"));
    deleted = true; // deleted in another tab: the box keeps it
    await qc.invalidateQueries({ queryKey: ["agencies"] });
    await waitFor(() => expect(qc.isFetching()).toBe(0));
    expect(box).toHaveValue("Northwind Talent");
    // It's still the box's option (its current value), while the other deleted one still isn't.
    fireEvent.click(box);
    expect(screen.getByRole("option", { name: "Northwind Talent", hidden: true })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Gone Talent", hidden: true })).toBeNull();
  });
});
