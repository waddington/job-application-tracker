"""One way to read an agency (docs/rfc/agency-soft-delete.md §2.2).

Deleting an agency keeps it, with `deleted_at` set. So there are two ways to see agencies:

- **What something is linked to** (an application's agency, a person's, a role's through its
  person): any agency, deleted ones too, with its `deleted` flag beside its name. Responses get
  `agency_name` and `agency_deleted` from `fields()` (a loaded agency) or `columns()` (a join).
- **Lists and lookups of agencies** (pickers, search, find-by-name, the Insights agency lists):
  live ones only, through `live_agencies()` or `is_live()`. Nothing else filters them.
"""

from __future__ import annotations

from dataclasses import dataclass

from sqlalchemy import Select, select
from sqlalchemy.orm import Session

from .models import Agency


@dataclass(frozen=True)
class AgencyRef:
    id: str
    name: str
    deleted: bool


def ref(agency: Agency | None) -> AgencyRef | None:
    if agency is None:
        return None
    return AgencyRef(id=agency.id, name=agency.name, deleted=agency.deleted_at is not None)


def fields(agency: Agency | AgencyRef | None, prefix: str = "agency") -> dict:
    """`{"agency_name": …, "agency_deleted": …}` for a response, from a loaded agency (or none)."""
    if isinstance(agency, Agency):
        agency = ref(agency)
    return {f"{prefix}_name": agency.name if agency else None, f"{prefix}_deleted": bool(agency and agency.deleted)}


def deleted(alias=Agency):
    """The agency's deleted flag as an SQL column, for a query that joins it (`alias`); false with no agency."""
    return alias.deleted_at.is_not(None).label("agency_deleted")


def columns(alias=Agency) -> tuple:
    """The agency's id, name and deleted flag as SQL columns, for a query that joins it (`alias`)."""
    return alias.id, alias.name, deleted(alias)


def refs(session: Session) -> dict[str, AgencyRef]:
    """Every agency by id, deleted ones too: for naming what something is linked to."""
    return {i: AgencyRef(i, n, bool(d)) for i, n, d in session.execute(select(*columns()))}


def is_live(alias=Agency):
    """The condition for a live agency, for a query of agencies that joins or aliases them."""
    return alias.deleted_at.is_(None)


def live_agencies() -> Select:
    """Live agencies: the only way a list or lookup of agencies sees them."""
    return select(Agency).where(is_live())
