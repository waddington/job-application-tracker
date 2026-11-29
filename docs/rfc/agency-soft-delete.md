# RFC: deleting an agency keeps it, marked "(deleted)"

Status: **accepted** (2026-11-29); PR 1 (`agency-soft-delete-api`) is being built. Tasks: `agency-soft-delete-api`,
`agency-soft-delete-ui` and `agency-restore-ui`; the same for people is `person-soft-delete`, planned. Fact-checked
against main at `4353a3fe` before merging; §6 records Kai's answers to its two questions.

Kai, 2026-11-29, on `fix-company-page-blank-route` (a company's page shows a blank route once the application's agency
is deleted): "if the agency is deleted it should be a soft delete so we can still show the agency name where relevant,
perhaps with a "(deleted)" everywhere after", then "lets not update the name in the db but have a flag to show its
deleted then we need a unified layer for accessing the data to apply the (deleted) suffix". On the questions: people
too, but as a roadmap item of its own; a Restore button, yes; the agency's people stay linked.

## 1. Today

Deleting an agency is a hard delete (`api/crud.py` `delete_item`; the agencies router, `crud_router` at
`api/routers.py:103-115`, has no `before_delete`). The foreign keys from `contacts.agency_id` and
`applications.agency_id` are `ON DELETE SET NULL` (roles have no agency of their own: theirs comes from their person),
and `remove_orphan_links` (`db/models.py`) deletes its links and detaches its to-dos and files. So the name is gone
everywhere: an application through it says only "Agency" in the list and nothing on its company's page, a role it sent
names no agency, and its recruiters become independent. Agencies deleted before this change are gone for good.

## 2. The design

### 2.1 Storage

- `agencies.deleted_at` (a datetime, null while it's live), migration 0018 (the newest is 0017). The name is never
  changed.
- Deleting sets `deleted_at`; nothing else changes: links, to-dos, files and every `agency_id` stay.
  `remove_orphan_links` only runs on a real delete, so it doesn't fire.
- Export and restore are generic (every table to JSON Lines, `snapshot/export.py`), so the column needs nothing more,
  and a deleted agency survives a restore.

### 2.2 The server's layer: one way to read an agency

- **Its own router.** The agencies routes leave the shared `crud_router` (which companies and roles keep) for an
  agencies router, since list, get, patch and delete all behave differently now.
- **One read helper,** `db/agency_ref.py`: the agency's id, name and `deleted` flag as SQL columns for a join, and as an
  object for code that loads one. Every response that names an agency gets them from it, and gains `agency_deleted:
  bool` beside `agency_name` (additive). The responses, from the map in §5: `AgencyOut` (gains `deleted_at`, for the
  page's date), `ApplicationRow` (and so `ApplicationDetail`, `DuplicateOut`, `PersonApplication` and Today's lists in
  `api/next_actions.py`), `RoleSummary`, `ContactSummary`, `MeetingOut`, `TimelineItem`, `ScoreOut`,
  `ConversationPerson`, the application search hit's subtitle and `TodoOut.about` (as `about_deleted`).
- **One filter,** `live_agencies()`: the only way a *list or lookup of agencies* sees them. GET `/agencies` (pickers),
  search's agency hits, quick-add's find-by-name (`_by_name`), and the Insights agency lists. The scorecard
  (`domain/scorecard.py`) and conversations (`domain/conversations.py`) use one map of agencies for both their agency
  list and their recruiters' agency names: the list takes live agencies, the names all of them, so a recruiter at a
  deleted agency still shows it, marked. Conversations builds its agency list from people's `agency_id`, so it filters
  explicitly.
- **GET `/agencies?include_deleted=1`** returns deleted ones too, with their flag, for code that looks a name up by id.
  GET `/agencies/{id}` and its summary return a deleted agency, flagged, for its page.
- **POST `/agencies/{id}/restore`** clears `deleted_at`.
- **What's refused** (new error codes, translated like the others):
  - choosing a deleted agency for something that didn't have it: a person's agency, an application's agency, quick-add
    by id (`get_or_404(Agency, …)` at `routers.py:731`). Checked in `_check_refs` and `_validate_contact`, which today
    only check the row exists (`deps.py` `require`);
  - editing or deleting a deleted agency (restore it first).
- **What's allowed:**
  - **an unchanged agency**: a person or application that already has the deleted agency saves as before, as the
    forms send it back with every save (`ContactFormModal`);
  - **an agency that comes with its person** (§6, question 2: Kai chose "take it"): `_check_route` fills an
    application's agency from
    its recruiter's (`routers.py:~668`), quick-add copies the recruiter's (`:752`), `_role_recruiter_changed` sets it
    from the role's new person (`:599-600`), applying from a role sends the role's agency (`Roles.tsx:437-438`), and merging people copies the merged-away
    person's agency (`domain/people.py:147-148`);
  - notes, links, files and to-dos about a deleted agency, through the API (the app's page is read-only, §2.4).
- **History stays as written:** event summaries froze the agency's name when they were saved (the event's params), so
  past timeline lines keep their words. New event lines written after the delete also use the bare name
  (`_route_words`, `_person_kept_message`): a small gap, left as is. The Timeline's own "Added agency" item is a live
  row and is marked.

### 2.3 The app's layer: one way to show an agency

- **`agencyLabel({ name, deleted })`** in `frontend/src/utils/`: the name, or "Northwind Talent (deleted)" through one
  translated pattern (`common:deletedName`; zh-CN "Northwind Talent（已删除）"). Nothing else adds the mark.
- **`routeText(row)`**: the one route line ("Alex Morgan · Northwind Talent (deleted)", "Agency", "Referral",
  "Direct"), replacing the five copies in the Applications list (`routeLabel`), the company page (inline, the
  blank-route bug), the quick view and application page (`RouteLine`), the board card and the duplicate warning.
- **`useAgencies()`** is the pickers' list, live agencies only. **`useAgencyLookup()`** (with `include_deleted`) answers
  name-by-id: the Recruiters page's chips, merge-people, and the Timeline's About filter (`TimelinePage.tsx:558-560`
  drops a value it can't find, so a deleted agency's Timeline button would show everything).
- **A form keeps a deleted value it already has:** the person form's agency box and a to-do's About box show the
  current deleted agency, marked, as their value; it isn't offered for anything else. A note's links are left as
  they are: `NoteEditorModal` keeps a link it can't find as a hidden one, so a note about a deleted agency keeps the
  link but shows no chip for it.
- Every render site in §5 goes through `agencyLabel` or `routeText`.

### 2.4 What you see

- Linked places show "Northwind Talent (deleted)": applications (list, board, quick view, the application's and
  company's pages), roles, a person's page (they stay linked), meetings, the Timeline, Insights' recruiter tables,
  duplicate warnings and to-dos. Links to it still open its page.
- Gone from: the Recruiters page's agency list, every picker and filter ("Any agency" included; it's component state,
  so nothing saved points at it), and search.
- **Its page:** "This agency was deleted on 29 Nov 2026." with **Restore**; read-only until restored: no Edit or
  Delete, and its notes, links, files and to-dos can be read but not added to. Its Timeline button works.
- **The delete confirmation:** "Delete Northwind Talent? It stays on the applications, roles and people it's linked to,
  marked (deleted)." From PR 3, when Restore exists, it adds "You can restore it from its page."
- A new agency may reuse a deleted one's name; it's a separate agency. Restoring one whose name a live agency now has
  is allowed today, as two live agencies can already share a name; when `fix-duplicate-agency-name` adds a check, it
  covers restore too.

## 3. The PRs

| PR | Task | What | Version |
|---|---|---|---|
| 1 | `agency-soft-delete-api` | §2.1 and §2.2, plus what the app needs so nothing breaks: `useAgencies` live only, `useAgencyLookup` where names are looked up by id, forms keeping a deleted value, the Timeline's About filter, a deleted agency's page without Edit or Delete (which the server now refuses), and the
new delete confirmation without the restore clause (English and Chinese). Tests that assert a hard delete are rewritten here: the backend ones (`test_delete.py`, `test_api.py`, `test_error_codes_applications.py`, `test_validation_text.py`) and the browser ones, `companies.spec.ts`'s "deleting an agency" and "agencies, as companies" describes (the confirmation, recruiters made independent, `agency_id: null`, "Agency" in the list, the 404s on a second delete and on a patch, "the role it sent stays, with no agency named") and `insights.spec.ts` "a deleted agency leaves the scorecard". OpenAPI and types. Over 500 lines: the API and the tests that pin the old behaviour can't land apart. | minor (§6, question 1) |
| 2 | `agency-soft-delete-ui` | §2.3's mark: `agencyLabel` and `routeText` at every render site, English and Chinese; `fix-company-page-blank-route`'s `test.fail` is rewritten: the row now reads "Label Firm (deleted)", and a second
case with no agency at all reads "Agency"; the guide | patch |
| 3 | `agency-restore-ui` | the deleted agency's page: the date, Restore, and no adding notes, links, files or to-dos; the confirmation's restore clause; browser tests; the guide | minor (Restore is new) |

After PR 1, a deleted agency's name shows everywhere it's linked, unmarked, until PR 2; until PR 3 its page can still
take notes, links, files and to-dos (the API allows them, §2.2). PR 1 says in its body that an
agent would want restore over MCP, with delete, once `mcp-write` exists.

## 4. Later

- `person-soft-delete` (planned): the same for people: their calls and name stay, marked, with Restore. It reverses a
  decision (deleting a person deletes their calls), so it's planned for Kai to OK.
- Companies and roles can't be deleted while applications use them. Deleting a company still drops its in-house
  people's company (`contacts.company_id` is SET NULL); if that matters, it's the same pattern again.

## 5. Where agencies are read and shown (the map, 2026-11-29, main at `4353a3fe`)

**Server responses:** `schemas.py` `AgencyOut` (`:93`) and `AgencySummary.agency` (`:1425`, `routers.py:1059-1069`);
`ContactOut.agency_id` (`:153`); `ApplicationOut.agency_id` (`:290`) and `ApplicationRow.agency_name` (`:732`, filled
by `_row`/`_rows_query`, `routers.py:368-389`, feeding the list, duplicates, detail, a person's applications and
`api/next_actions.py`); `RoleSummary` (`:245-246`, `api/roles.py:23-29,112-113`); `ContactSummary.agency_name`
(`:1438`, `routers.py:1098-1102`); `MeetingOut` (`:1565-1566`, `api/meetings.py:36-38,72-73`); `TimelineItem`
(`api/timeline.py:133-134`, the "Added agency" items at `:490-500`); `ScoreOut` and the scorecard's agencies
(`api/insights.py:340-357`, `domain/scorecard.py:105-126`); `ConversationPerson` and `ConversationAgency`
(`api/insights.py:545-574,658-665`, `domain/conversations.py`); `TodoOut.about` (`api/todos.py:28-39`); search
(`domain/search.py:250-262,281-282`).

**Where an agency is set or inherited:** `_validate_contact` (`routers.py:202-204`), `_check_refs` (`:532-535`),
`_role_recruiter_changed` (`:582,599-600`), `_check_route` (`:657-678`), quick-add (`:727-756`), merging people
(`domain/people.py:147-148`).

**Name lookups:** `_by_name` (`routers.py:694-700`, quick-add `:732-756`); in the app `ContactFormModal`
`chosenOrTyped` and `NewApplicationModal` `findByName`.

**App render sites:** `AgencyPage.tsx`; `ApplicationDrawer.tsx` `RouteLine`; `Board.tsx` `CardBody`;
`ApplicationsPage.tsx` `routeLabel`; `CompanyPage.tsx`; `PersonPage.tsx`; `RolePage.tsx`; `Roles.tsx`; `Meetings.tsx`;
`Conversations.tsx`; `Scorecard.tsx`; `TimelinePage.tsx` and `timelineTitle.ts`; `DuplicateWarning.tsx`;
`MergePerson.tsx`; `RecruitersPage.tsx`; `SearchPage.tsx`; `api/todoHooks.tsx`. **Pickers** (`useAgencies`):
`ApplicationsPage.tsx` (Any agency), `TimelinePage.tsx`, `Todos.tsx`, `NoteEditorModal.tsx`, `ContactFormModal.tsx`,
`NewApplicationModal.tsx`, `RecruitersPage.tsx`, `MergePerson.tsx`.

## 6. Kai's calls

1. **PR 1's version.** For someone using the app, deleting an agency still takes it out of every list, and old data
   folders keep working: a minor. For something calling the API, it changes meaning: DELETE no longer removes the
   row, a second DELETE or a PATCH of a deleted agency is refused (409) where it was 404, GET `/agencies/{id}` answers
   for a deleted agency, and GET `/agencies` leaves deleted ones out. CLAUDE.md counts an endpoint "changed in
   meaning" as major and says to ask when unclear. Recommended: **major (2.0.0)**, as nothing outside the app calls the
   API yet (no MCP server) but the rule is clear; or minor with a note in the changelog, if Kai prefers.
   **Answered (Kai, 2026-11-29): minor**, "not major, minor. its not breaking change".
2. **An agency that comes with its person.** A recruiter whose agency was deleted is still at it in your data. When
   they're picked for a new application or a role, the application can take the deleted agency (shown marked), or be
   refused until the agency is restored or the person moved. Recommended: **take it**, as that's what your data says,
   and it's marked wherever it shows. **Answered (Kai, 2026-11-29): take it.** `_check_route`, quick-add copying the
   recruiter's agency, `_role_recruiter_changed`, applying from a role and merging people all accept a deleted agency
   that comes with the person; choosing it on its own is refused (`agency_id_deleted`).
