from app.models.audit_log import AuditLog
from sqlalchemy.orm import Session


def log(db: Session, actor_id: int | None, action: str, entity: str,
        entity_id: str | None = None, detail: str | None = None) -> None:
    db.add(AuditLog(actor_id=actor_id, action=action, entity=entity,
                    entity_id=entity_id, detail=detail))
    db.commit()
