import os
import uuid
from pathlib import Path

from app.core.config import settings


class LocalStorage:
    def __init__(self) -> None:
        self.root = Path(settings.upload_dir)
        self.root.mkdir(parents=True, exist_ok=True)

    def save(self, data: bytes, suffix: str = ".webp") -> str:
        name = f"{uuid.uuid4().hex}{suffix}"
        path = self.root / name
        path.write_bytes(data)
        return f"/uploads/{name}"


class S3Storage:
    def __init__(self) -> None:
        import boto3
        self.client = boto3.client(
            "s3",
            endpoint_url=settings.s3_endpoint,
            aws_access_key_id=settings.s3_access_key,
            aws_secret_access_key=settings.s3_secret_key,
        )
        self.bucket = settings.s3_bucket

    def save(self, data: bytes, suffix: str = ".webp") -> str:
        key = f"uploads/{uuid.uuid4().hex}{suffix}"
        self.client.put_object(Bucket=self.bucket, Key=key, Body=data, ContentType="image/webp")
        return f"{settings.s3_endpoint}/{self.bucket}/{key}"


def get_storage():
    return S3Storage() if settings.storage_backend == "s3" else LocalStorage()