"""agencies: deleted_at, so deleting an agency keeps it, marked deleted (docs/rfc/agency-soft-delete.md)

Additive: one empty, nullable column. Nothing existing is rewritten or backfilled: every agency
still here is live, and agencies deleted before this were removed for good.

Revision ID: 0018
Revises: 0017
Create Date: 2026-11-29 12:00:00
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

import jat.db.types

revision: str = "0018"
down_revision: str | None = "0017"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    with op.batch_alter_table("agencies", schema=None) as batch_op:
        batch_op.add_column(sa.Column("deleted_at", jat.db.types.UTCDateTime(length=32), nullable=True))


def downgrade() -> None:
    with op.batch_alter_table("agencies", schema=None) as batch_op:
        batch_op.drop_column("deleted_at")
