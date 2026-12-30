from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://memorial:memorial@localhost:5432/memorial"
    jwt_secret: str = "dev-secret-change-me"
    jwt_expire_minutes: int = 60 * 24 * 14

    cors_origins: str = "http://localhost:5173"

    storage_backend: str = "local"          # local | s3
    upload_dir: str = "./uploads"
    s3_endpoint: str | None = None
    s3_bucket: str | None = None
    s3_access_key: str | None = None
    s3_secret_key: str | None = None

    admin_bootstrap_code: str = "AUNTY-BEE-ADMIN-2027"
    vapid_private_key: str = ""
    vapid_public_key: str = ""

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    resend_api_key: str = ""
    email_from: str = "Aunty Bee Memorial <noreply@auntybee.memorial>"
    frontend_url: str = "http://localhost:5173"


settings = Settings()