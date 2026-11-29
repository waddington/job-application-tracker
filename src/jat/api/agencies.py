"""Agencies: deleting one keeps it, marked deleted, until it's restored (docs/rfc/agency-soft-delete.md).

Lists leave deleted agencies out (`include_deleted` adds them, for looking a name up by id); getting
one by id answers for a deleted one too, for its page. A deleted agency can't be edited or deleted
again: restore it first.
"""

from __future__ import annotations

from fastapi import APIRouter, Response
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..db.agency_ref import is_live
from ..db.models import Agency
from ..db.types import utcnow
from ..textfold import folded_contains
from . import schemas as S
from .crud import values
from .deps import SessionDep, get_or_404
from .errors import CodedError

router = APIRouter(prefix="/agencies", tags=["agencies"])


def check_chosen(session: Session, agency_id: str | None, had: str | None = None) -> None:
    """Choosing a deleted agency for something that didn't have it is refused (422); keeping the
    one it has is fine. The caller has already checked the agency exists."""
    if agency_id is None or agency_id == had:
        return
    agency = session.get(Agency, agency_id)
    if agency is not None and agency.deleted_at is not None:
        raise CodedError(
            422,
            f"agency_id: {agency.name} was deleted. Restore it first, or choose another agency.",
            "agency_id_deleted",
            {"id": agency.id, "name": agency.name},
        )


def _live_or_409(session: Session, agency_id: str) -> Agency:
    agency = get_or_404(session, Agency, agency_id)
    if agency.deleted_at is not None:
        raise CodedError(
            409,
            f"{agency.name} was deleted. Restore it before changing it.",
            "agency_deleted_no_change",
            {"name": agency.name},
        )
    return agency


@router.get("", response_model=list[S.AgencyOut])
def list_agencies(
    session: SessionDep, q: str | None = None, include_deleted: bool = False, limit: int = 500, offset: int = 0
):
    """Live agencies, by name. `include_deleted` adds deleted ones (with `deleted_at`), for naming
    what something is linked to; pickers leave it off."""
    stmt = select(Agency)
    if not include_deleted:
        stmt = stmt.where(is_live())
    if q:
        stmt = stmt.where(folded_contains(Agency.name, q))
    return session.scalars(stmt.order_by(func.lower(Agency.name)).limit(min(limit, 1000)).offset(offset)).all()


@router.get("/{item_id}", response_model=S.AgencyOut)
def get_agency(item_id: str, session: SessionDep):
    """An agency, deleted or not: a deleted one has `deleted_at`."""
    return get_or_404(session, Agency, item_id)


@router.post("", response_model=S.AgencyOut, status_code=201)
def create_agency(body: S.AgencyIn, session: SessionDep):
    agency = Agency(**values(body, partial=False))
    session.add(agency)
    session.flush()
    return agency


@router.patch("/{item_id}", response_model=S.AgencyOut)
def update_agency(item_id: str, body: S.AgencyPatch, session: SessionDep):
    """Refused (409) for a deleted agency: restore it first."""
    agency = _live_or_409(session, item_id)
    for key, value in values(body, partial=True).items():
        setattr(agency, key, value)
    session.flush()
    return agency


@router.delete("/{item_id}", status_code=204)
def delete_agency(item_id: str, session: SessionDep):
    """Marks it deleted. Everything linked to it keeps it (applications, people, notes, links, files
    and to-dos), and it leaves every list of agencies. Refused (409) if it's already deleted."""
    agency = get_or_404(session, Agency, item_id)
    if agency.deleted_at is not None:
        raise CodedError(409, f"{agency.name} is already deleted.", "agency_already_deleted", {"name": agency.name})
    agency.deleted_at = utcnow()
    session.flush()
    return Response(status_code=204)


@router.post("/{item_id}/restore", response_model=S.AgencyOut)
def restore_agency(item_id: str, session: SessionDep):
    """Undoes a delete: the agency is live again, back in lists. Refused (409) if it isn't deleted."""
    agency = get_or_404(session, Agency, item_id)
    if agency.deleted_at is None:
        raise CodedError(409, f"{agency.name} isn't deleted.", "agency_not_deleted", {"name": agency.name})
    agency.deleted_at = None
    session.flush()
    return agency
