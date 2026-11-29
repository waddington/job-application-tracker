# RFC: deleting an agency keeps it, marked "(deleted)"

Status: **accepted** (2026-11-29), not built yet. Tasks: `agency-soft-delete-api`, `agency-soft-delete-ui` and
`agency-restore-ui`; the same for people is `person-soft-delete`, planned.

Kai, 2026-11-29, on `fix-company-page-blank-route` (a company's page shows a blank route once the application's agency
is deleted): "if the agency is deleted it should be a soft delete so we can still show the agency name where relevant,
perhaps with a "(deleted)" everywhere after", then "lets not update the name in the db but have a flag to show its
deleted then we need a unified layer for accessing the data to apply the (deleted) suffix". On the questions: people
too, but as a roadmap item of its own; a Restore button, yes; the agency's people stay linked.

## 1. Today

Deleting an agency is a hard delete (`api/crud.py` `delete_item`; the agencies router has no `before_delete`). The
foreign keys from `contacts.agency_id` and `applications.agency_id` are `ON DELETE SET NULL`, and `remove_orphan_links`
(`db/models.py`) deletes its links and detaches its to-dos and files. So the name is gone everywhere: an application
through it says only "Agency" in the list and nothing on its company's page, a role it sent names no agency, and its
recruiters become independent. Agencies deleted before this change are gone for good; nothing brings them back.

## 2. The design

### 2.1 Storage

- `agencies.deleted_at` (a datetime, null while it's live), migration 0018. The name is never changed.
- Deleting sets `deleted_at`; nothing else changes: links, to-dos, files and every `agency_id` stay.
- Export and restore are generic (every table to JSON Lines), so the column needs nothing more there, and a deleted
  agency survives a restore.

### 2.2 The server's layer: one way to read an agency

- **One read helper,** `db/agency_ref.py`: the agency's id, name and `deleted` flag as SQL columns for a join, and as
  an object for code that loads one. Every response that names an agency gets them from it, and gains
  `agency_deleted: bool` beside `agency_name` (additive: nothing existing changes). The responses, from the map in §5:
  `AgencyOut` (`deleted`), `ApplicationRow` (and so `ApplicationDetail`, `DuplicateOut`, `PersonApplication` and Today's
  lists), `RoleSummary`, `ContactSummary`, `MeetingOut`, `TimelineItem`, `ScoreOut`, `ConversationPerson`, the
  application search hit's subtitle and `TodoOut.about` (as `about_deleted`).
- **One filter,** `live_agencies()`: the only way a list or lookup sees agencies. Used by GET `/agencies` (pickers),
  search's agency hits, quick-add's find-by-name (`_by_name`), the duplicate-name check when `fix-duplicate-agency-name`
  lands, and the Insights agency lists (the scorecard's and conversations', which today build theirs differently: the
  conversations list from people's `agency_id`, so a deleted agency would otherwise come back there).
- **GET `/agencies?include_deleted=1`** returns deleted ones too, with their flag, for code that looks a name up by id.
  GET `/agencies/{id}` and its summary return a deleted agency, flagged, for its page.
- **POST `/agencies/{id}/restore`** clears `deleted_at`.
- **Refused:** linking anything new to a deleted agency (a new or edited person or application, quick-add), and
  editing or deleting a deleted agency; restore it first. New error codes, translated like the others.
- **History stays as written:** event summaries froze the agency's name when they were saved, so past timeline lines
  keep their words without the mark. The Timeline's own "Added agency" item is a live row and is marked.

### 2.3 The app's layer: one way to show an agency

- **`agencyLabel({ name, deleted })`** in `frontend/src/utils/`: the name, or "Northwind Talent (deleted)" through one
  translated pattern (`common:deletedName`; zh-CN "Northwind Talent（已删除）"). Nothing else adds the mark.
- **`routeText(row)`**: the one route line ("Alex Morgan · Northwind Talent (deleted)", "Agency", "Referral",
  "Direct"), replacing the five copies in the Applications list (`routeLabel`), the company page (inline, the blank-route
  bug), the quick view and application page (`RouteLine`), the board card and the duplicate warning.
- **`useAgencies()`** stays the pickers' list, live agencies only. **`useAgencyLookup()`** (with `include_deleted`)
  answers name-by-id, for the Recruiters page's chips and merge-people, which today read the picker list and would
  lose a deleted agency.
- Every render site in §5 goes through `agencyLabel` or `routeText`.

### 2.4 What you see

- Linked places show "Northwind Talent (deleted)": applications (list, board, quick view, the application's and
  company's pages), roles, a person's page (they stay linked), meetings, the Timeline, Insights' recruiter tables,
  duplicate warnings and to-dos. Links to it still open its page.
- Gone from: the Recruiters page's agency list, every picker and filter ("Any agency" included), and search.
- **Its page:** "This agency was deleted on 29 Nov 2026." with **Restore**; no Edit or Delete.
- **The delete confirmation:** "Delete Northwind Talent? It stays on the applications, roles and people it's linked to,
  marked (deleted), and you can restore it from its page."
- A new agency may reuse a deleted one's name; it's a separate agency.

## 3. The PRs

| PR | Task | What | Version |
|---|---|---|---|
| 1 | `agency-soft-delete-api` | §2.1 and §2.2: the migration, soft delete, restore, the helper and filter, the flags, the refusals; backend tests (the hard-delete ones in `test_delete.py`, `test_api.py`, `test_error_codes_applications.py` and `test_validation_text.py` rewritten); OpenAPI and types | minor (a new endpoint) |
| 2 | `agency-soft-delete-ui` | §2.3: `agencyLabel`, `routeText`, `useAgencyLookup` and every site; English and Chinese; the new confirmation; the browser tests that assert a hard delete (`companies.spec.ts` "deleting an agency", `insights.spec.ts` "a deleted agency leaves the scorecard") rewritten, and `fix-company-page-blank-route`'s `test.fail` made a test; the guide | patch |
| 3 | `agency-restore-ui` | the deleted agency's page: the note, Restore, no Edit or Delete; browser tests; the guide | minor |

Each works by itself: after PR 1 a deleted agency's name still shows, unmarked, until PR 2. PR 1 says in its body
whether an agent would want restore over MCP (yes, with delete, once `mcp-write` exists).

## 4. Later

- `person-soft-delete` (planned): the same for people: their calls and name stay, marked, with Restore. It reverses a
  decision (deleting a person deletes their calls), so it's planned for Kai to OK.
- Companies and roles can't be deleted while applications use them, so they don't need it now.

## 5. Where agencies are read and shown (the map, 2026-11-29, main at `4353a3fe`)

**Server responses:** `schemas.py` `AgencyOut` (`:93`) and `AgencySummary.agency` (`:1424`, `routers.py:1059-1069`);
`ContactOut.agency_id` (`:153`); `ApplicationOut.agency_id` (`:290`) and `ApplicationRow.agency_name` (`:732`, filled
by `_row`/`_rows_query`, `routers.py:368-389`, feeding the list, duplicates, detail, a person's applications and
`domain/next_actions.py`); `RoleSummary` (`:245-246`, `api/roles.py:23-29,112-113`); `ContactSummary.agency_name`
(`:1438`, `routers.py:1098-1102`); `MeetingOut` (`:1565-1566`, `api/meetings.py:36-38,72-73`); `TimelineItem`
(`api/timeline.py:133-134`, the "Added agency" items at `:490-500`); `ScoreOut` and the scorecard's agencies
(`api/insights.py:340-357`, `domain/scorecard.py:105-126`); `ConversationPerson` and `ConversationAgency`
(`api/insights.py:545-574,658-665`, `domain/conversations.py`); `TodoOut.about` (`api/todos.py:28-39`); search
(`domain/search.py:250-262,281-282`).

**Name lookups:** `_by_name` (`routers.py:694-700`, quick-add `:732-756`); in the app `ContactFormModal`
`chosenOrTyped` and `NewApplicationModal` `findByName`.

**App render sites:** `AgencyPage.tsx`; `ApplicationDrawer.tsx` `RouteLine`; `Board.tsx` `CardBody`;
`ApplicationsPage.tsx` `routeLabel`; `CompanyPage.tsx`; `PersonPage.tsx`; `RolePage.tsx`; `Roles.tsx`; `Meetings.tsx`;
`Conversations.tsx`; `Scorecard.tsx`; `TimelinePage.tsx` and `timelineTitle.ts`; `DuplicateWarning.tsx`;
`MergePerson.tsx`; `RecruitersPage.tsx`; `SearchPage.tsx`; `api/todoHooks.tsx`. **Pickers** (`useAgencies`):
`ApplicationsPage.tsx` (Any agency), `TimelinePage.tsx`, `Todos.tsx`, `NoteEditorModal.tsx`, `ContactFormModal.tsx`,
`NewApplicationModal.tsx`, `RecruitersPage.tsx`, `MergePerson.tsx`.
