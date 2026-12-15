"""Deleting an agency keeps it, marked deleted, with restore (docs/rfc/agency-soft-delete.md §2)."""

from __future__ import annotations

from datetime import UTC, datetime

from jat.db import agency_ref
from jat.db.models import Agency

from .factories import post

AGENCIES = "/api/v1/agencies"
APPS = "/api/v1/applications"


def _delete(client, agency_id):
    assert client.delete(f"{AGENCIES}/{agency_id}").status_code == 204


def _code(response, status, code):
    assert (response.status_code, response.json().get("code")) == (status, code), response.json()
    return response.json()


def _agency_app(client, seeded, **fields):
    body = {"role_id": seeded["role"]["id"], "route": "agency", "agency_id": seeded["agency"]["id"], **fields}
    return post(client, APPS, body)


# --- the agency itself ------------------------------------------------------------------------------


def test_deleting_keeps_it_out_of_the_list_but_it_can_still_be_got(client, seeded):
    agency = seeded["agency"]["id"]
    post(client, AGENCIES, {"name": "Fabrikam Talent"})
    _delete(client, agency)

    got = client.get(f"{AGENCIES}/{agency}").json()
    assert got["name"] == "Northwind Talent" and got["deleted_at"] is not None
    assert [a["name"] for a in client.get(AGENCIES).json()] == ["Fabrikam Talent"]
    everything = client.get(AGENCIES, params={"include_deleted": 1}).json()
    assert [(a["name"], a["deleted_at"] is not None) for a in everything] == [
        ("Fabrikam Talent", False),
        ("Northwind Talent", True),
    ]
    # `q` and the order still apply, with or without the deleted ones.
    assert [a["name"] for a in client.get(AGENCIES, params={"q": "north", "include_deleted": 1}).json()] == [
        "Northwind Talent"
    ]
    assert client.get(AGENCIES, params={"q": "north"}).json() == []
    # Its page still loads, flagged, with its people still at it.
    summary = client.get(f"{AGENCIES}/{agency}/summary").json()
    assert summary["agency"]["deleted_at"] is not None
    assert [r["id"] for r in summary["recruiters"]] == [seeded["recruiter"]["id"]]


def test_a_live_agency_has_no_deleted_at(client, seeded):
    assert client.get(f"{AGENCIES}/{seeded['agency']['id']}").json()["deleted_at"] is None


def test_a_deleted_agency_cant_be_edited_or_deleted_again_until_restored(client, seeded):
    agency = seeded["agency"]["id"]
    _delete(client, agency)
    refused = _code(client.patch(f"{AGENCIES}/{agency}", json={"name": "Renamed"}), 409, "agency_deleted_no_change")
    assert refused["detail"] == "Northwind Talent was deleted. Restore it before changing it."
    assert refused["params"] == {"name": "Northwind Talent"}
    again = _code(client.delete(f"{AGENCIES}/{agency}"), 409, "agency_already_deleted")
    assert again["detail"] == "Northwind Talent is already deleted."
    assert client.get(f"{AGENCIES}/{agency}").json()["name"] == "Northwind Talent"

    restored = client.post(f"{AGENCIES}/{agency}/restore")
    assert restored.status_code == 200 and restored.json()["deleted_at"] is None
    assert [a["id"] for a in client.get(AGENCIES).json()] == [agency]
    assert client.patch(f"{AGENCIES}/{agency}", json={"name": "Renamed"}).json()["name"] == "Renamed"
    not_deleted = _code(client.post(f"{AGENCIES}/{agency}/restore"), 409, "agency_not_deleted")
    assert not_deleted["detail"] == "Renamed isn't deleted."


def test_an_unknown_agency_is_still_not_found(client, seeded):
    for response in (
        client.get(f"{AGENCIES}/nope"),
        client.patch(f"{AGENCIES}/nope", json={"name": "x"}),
        client.delete(f"{AGENCIES}/nope"),
        client.post(f"{AGENCIES}/nope/restore"),
    ):
        _code(response, 404, "agency_not_found")


def test_what_its_linked_to_stays(client, seeded):
    agency = seeded["agency"]["id"]
    app = _agency_app(client, seeded, recruiter_id=seeded["recruiter"]["id"])
    link = post(client, "/api/v1/links", {"entity_type": "agency", "entity_id": agency, "url": "https://example.com"})
    todo = post(client, "/api/v1/todos", {"text": "Ask about rates", "entity_type": "agency", "entity_id": agency})
    upload = client.post(
        "/api/v1/attachments",
        files={"file": ("terms.pdf", b"%PDF-1.4 x", "application/pdf")},
        data={"entity_type": "agency", "entity_id": agency},
    )
    assert upload.status_code == 201, upload.text
    _delete(client, agency)
    files = client.get("/api/v1/attachments", params={"entity_type": "agency", "entity_id": agency}).json()
    assert [f["id"] for f in files] == [upload.json()["id"]]

    assert client.get(f"{APPS}/{app['id']}").json()["agency_id"] == agency
    assert client.get(f"/api/v1/contacts/{seeded['recruiter']['id']}").json()["agency_id"] == agency
    links = client.get("/api/v1/links", params={"entity_type": "agency", "entity_id": agency}).json()
    assert [x["id"] for x in links] == [link["id"]]
    [kept] = [t for t in client.get("/api/v1/todos").json() if t["id"] == todo["id"]]
    assert (kept["entity_id"], kept["about"], kept["about_deleted"]) == (agency, "Northwind Talent", True)


# --- choosing a deleted agency ----------------------------------------------------------------------


def test_a_deleted_agency_cant_be_chosen_for_someone_new_to_it(client, seeded):
    agency = seeded["agency"]["id"]
    _delete(client, agency)
    refused = _code(
        client.post("/api/v1/contacts", json={"name": "Sam Example", "agency_id": agency}), 422, "agency_id_deleted"
    )
    assert refused["detail"] == "Northwind Talent was deleted. Restore it first, or choose another agency."
    assert refused["params"] == {"id": agency, "name": "Northwind Talent"}
    other = post(client, "/api/v1/contacts", {"name": "Sam Example"})
    _code(client.patch(f"/api/v1/contacts/{other['id']}", json={"agency_id": agency}), 422, "agency_id_deleted")


def test_someone_already_at_a_deleted_agency_saves_as_before(client, seeded):
    agency, who = seeded["agency"]["id"], seeded["recruiter"]["id"]
    _delete(client, agency)
    # The person form sends the agency back with every save.
    saved = client.patch(f"/api/v1/contacts/{who}", json={"title": "Director", "agency_id": agency})
    assert saved.status_code == 200 and saved.json()["agency_id"] == agency
    # Moving them off it is fine; moving them back isn't.
    assert client.patch(f"/api/v1/contacts/{who}", json={"agency_id": None}).status_code == 200
    _code(client.patch(f"/api/v1/contacts/{who}", json={"agency_id": agency}), 422, "agency_id_deleted")


def test_a_deleted_agency_cant_be_chosen_for_an_application_that_didnt_have_it(client, seeded):
    agency = seeded["agency"]["id"]
    _delete(client, agency)
    body = {"role_id": seeded["role"]["id"], "route": "agency", "agency_id": agency}
    _code(client.post(APPS, json=body), 422, "agency_id_deleted")
    other = post(client, AGENCIES, {"name": "Fabrikam Talent"})["id"]
    app = post(client, APPS, {**body, "agency_id": other})
    _code(client.patch(f"{APPS}/{app['id']}", json={"agency_id": agency}), 422, "agency_id_deleted")


def test_an_application_keeps_its_deleted_agency_through_saves(client, seeded):
    agency = seeded["agency"]["id"]
    app = _agency_app(client, seeded)
    _delete(client, agency)
    url = f"{APPS}/{app['id']}"
    for body in ({"route": "agency", "agency_id": agency}, {"tags": ["kept"]}, {"agency_id": agency}):
        response = client.patch(url, json=body)
        assert response.status_code == 200, (body, response.json())
    after = client.get(url).json()
    assert (after["agency_id"], after["agency_name"], after["agency_deleted"]) == (agency, "Northwind Talent", True)


def test_an_agency_that_comes_with_its_person_is_taken(client, seeded):
    """Kai's call (RFC §6, question 2): the recruiter is still at it in your data."""
    agency, who, role = seeded["agency"]["id"], seeded["recruiter"]["id"], seeded["role"]["id"]
    _delete(client, agency)
    # The route filled in from the recruiter.
    filled = post(client, APPS, {"role_id": role, "route": "agency", "recruiter_id": who})
    assert (filled["agency_id"], filled["agency_deleted"]) == (agency, True)
    # Applying from a role sends the role's person and their agency together.
    sent = post(client, APPS, {"role_id": role, "route": "agency", "recruiter_id": who, "agency_id": agency})
    assert sent["agency_id"] == agency
    # Quick-add: by the recruiter, or the agency's id with that recruiter.
    quick = {"company_id": seeded["company"]["id"], "role_title": "Platform Engineer", "route": "agency"}
    assert post(client, f"{APPS}/quick", {**quick, "recruiter_id": who})["agency_id"] == agency
    both = post(client, f"{APPS}/quick", {**quick, "recruiter_id": who, "agency_id": agency})
    assert both["agency_id"] == agency


def test_quick_add_refuses_a_deleted_agency_by_id_and_makes_a_new_one_by_name(client, seeded):
    agency = seeded["agency"]["id"]
    _delete(client, agency)
    quick = {"company_id": seeded["company"]["id"], "role_title": "Platform Engineer", "route": "agency"}
    _code(client.post(f"{APPS}/quick", json={**quick, "agency_id": agency}), 422, "agency_id_deleted")
    # A recruiter who isn't at it doesn't bring it: one at another agency, or an independent.
    other = post(client, AGENCIES, {"name": "Fabrikam Talent"})["id"]
    elsewhere = post(client, "/api/v1/contacts", {"name": "Sam Elsewhere", "agency_id": other})["id"]
    alone = post(client, "/api/v1/contacts", {"name": "Robin Freelance"})["id"]
    for who in (elsewhere, alone):
        body = {**quick, "agency_id": agency, "recruiter_id": who}
        _code(client.post(f"{APPS}/quick", json=body), 422, "agency_id_deleted")
    client.delete(f"{AGENCIES}/{other}").raise_for_status()  # out of the way of the list check below
    # By name, a deleted agency isn't found: a new one of the same name is made.
    made = post(client, f"{APPS}/quick", {**quick, "agency_name": "northwind talent"})
    assert made["agency_id"] != agency and made["agency_deleted"] is False
    assert [a["name"] for a in client.get(AGENCIES).json()] == ["northwind talent"]


def test_a_roles_new_person_brings_their_deleted_agency(client, seeded):
    agency, role = seeded["agency"]["id"], seeded["role"]["id"]
    freelance = post(client, "/api/v1/contacts", {"name": "Robin Freelance"})["id"]
    client.patch(f"/api/v1/roles/{role}", json={"contact_id": freelance}).raise_for_status()
    app = post(client, APPS, {"role_id": role, "route": "agency", "recruiter_id": freelance})
    assert app["agency_id"] is None
    _delete(client, agency)
    client.patch(f"/api/v1/roles/{role}", json={"contact_id": seeded["recruiter"]["id"]}).raise_for_status()
    after = client.get(f"{APPS}/{app['id']}").json()
    assert (after["recruiter_id"], after["agency_id"]) == (seeded["recruiter"]["id"], agency)


def test_merging_people_keeps_a_deleted_agency(client, seeded):
    agency = seeded["agency"]["id"]
    keep = post(client, "/api/v1/contacts", {"name": "Alex R."})["id"]
    _delete(client, agency)
    merged = client.post(f"/api/v1/contacts/{keep}/merge", json={"from_id": seeded["recruiter"]["id"]})
    assert merged.status_code == 200 and merged.json()["agency_id"] == agency


# --- what names it ----------------------------------------------------------------------------------


def test_everything_that_names_it_says_its_deleted(client, seeded):
    agency, who, role = seeded["agency"]["id"], seeded["recruiter"]["id"], seeded["role"]["id"]
    client.patch(f"/api/v1/roles/{role}", json={"contact_id": who}).raise_for_status()
    app = _agency_app(client, seeded, recruiter_id=who)
    post(client, "/api/v1/meetings", {"contact_id": who, "kind": "call", "starts_at": "2026-10-02T10:00:00Z"})

    def flags():
        [row] = client.get(APPS).json()
        [summary] = client.get("/api/v1/role-summaries").json()
        [meeting] = client.get("/api/v1/meetings").json()
        person = client.get(f"/api/v1/contacts/{who}/summary").json()
        timeline = client.get("/api/v1/timeline").json()["items"]
        on_app = [i for i in timeline if i.get("application_id") == app["id"]]
        added = [i for i in timeline if i["id"] == f"agency:{agency}"]
        return {
            "row": (row["agency_name"], row["agency_deleted"]),
            "detail": client.get(f"{APPS}/{app['id']}").json()["agency_deleted"],
            "role": (summary["agency_name"], summary["agency_deleted"]),
            "meeting": (meeting["agency_name"], meeting["agency_deleted"]),
            "person": (person["agency_name"], person["agency_deleted"]),
            "person's applications": [a["agency_deleted"] for a in person["applications"]],
            "timeline": {(i["agency_name"], i["agency_deleted"]) for i in on_app + added},
        }

    name = "Northwind Talent"
    assert flags() == {
        "row": (name, False),
        "detail": False,
        "role": (name, False),
        "meeting": (name, False),
        "person": (name, False),
        "person's applications": [False],
        "timeline": {(name, False)},
    }
    _delete(client, agency)
    assert flags() == {
        "row": (name, True),
        "detail": True,
        "role": (name, True),
        "meeting": (name, True),
        "person": (name, True),
        "person's applications": [True],
        "timeline": {(name, True)},
    }


def test_insights_name_a_recruiters_deleted_agency_but_leave_it_off_the_agency_lists(client, seeded):
    agency, who = seeded["agency"]["id"], seeded["recruiter"]["id"]
    _agency_app(client, seeded, recruiter_id=who)
    post(client, "/api/v1/meetings", {"contact_id": who, "kind": "call", "starts_at": "2026-10-02T10:00:00Z"})
    _delete(client, agency)

    scorecard = client.get("/api/v1/insights/scorecard").json()
    [alex] = scorecard["recruiters"]
    assert (alex["agency_id"], alex["agency_name"], alex["agency_deleted"]) == (agency, "Northwind Talent", True)
    assert scorecard["agencies"] == []

    conversations = client.get("/api/v1/insights/conversations").json()
    [person] = conversations["people"]
    assert (person["agency_name"], person["agency_deleted"]) == ("Northwind Talent", True)
    assert conversations["agencies"] == []

    client.post(f"{AGENCIES}/{agency}/restore").raise_for_status()
    assert [a["id"] for a in client.get("/api/v1/insights/scorecard").json()["agencies"]] == [agency]
    assert [a["id"] for a in client.get("/api/v1/insights/conversations").json()["agencies"]] == [agency]


def test_search_doesnt_find_a_deleted_agency_but_its_applications_say_so(client, seeded):
    agency = seeded["agency"]["id"]
    app = _agency_app(client, seeded)

    def hits():
        return {h["kind"]: h for h in client.get("/api/v1/search", params={"q": "Northwind"}).json()}

    assert hits()["agency"]["id"] == agency and hits()["application"]["agency_deleted"] is False
    _delete(client, agency)
    found = hits()
    assert "agency" not in found
    assert (found["application"]["id"], found["application"]["agency_deleted"]) == (app["id"], True)
    assert found["application"]["subtitle"].startswith("Northwind Talent")


# --- the helper -------------------------------------------------------------------------------------


def test_the_helper_names_an_agency_with_its_flag():
    live = Agency(id="a1", name="Northwind Talent")
    gone = Agency(id="a2", name="Fabrikam Talent", deleted_at=datetime(2026, 11, 29, tzinfo=UTC))
    assert agency_ref.fields(None) == {"agency_name": None, "agency_deleted": False}
    assert agency_ref.fields(live) == {"agency_name": "Northwind Talent", "agency_deleted": False}
    assert agency_ref.fields(gone) == {"agency_name": "Fabrikam Talent", "agency_deleted": True}
    assert agency_ref.ref(gone) == agency_ref.AgencyRef("a2", "Fabrikam Talent", True)
    assert agency_ref.fields(agency_ref.ref(gone), prefix="about") == {
        "about_name": "Fabrikam Talent",
        "about_deleted": True,
    }


def test_the_helpers_queries_split_live_from_deleted(client, seeded, app):
    _delete(client, seeded["agency"]["id"])
    live = post(client, AGENCIES, {"name": "Fabrikam Talent"})["id"]
    with app.state.sessions() as session:
        assert [a.id for a in session.scalars(agency_ref.live_agencies())] == [live]
        refs = agency_ref.refs(session)
        assert {i: r.deleted for i, r in refs.items()} == {seeded["agency"]["id"]: True, live: False}
