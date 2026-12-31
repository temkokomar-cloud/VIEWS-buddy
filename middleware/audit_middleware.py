import time
from typing import Any, Callable, Awaitable
from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware

from models.db_models import AuditLog
from app.core.database import AsyncSessionLocal

SENSITIVE_KEYS = {
    'password',
    'access_token',
    'refresh_token',
    'authorization',
    'otp',
    'otp_code',
    'secret',
    'api_key',
    'cookie',
}

SKIP_PATHS = {'/health', '/docs', '/openapi.json', '/redoc', '/favicon.ico'}


def redact_sensitive(data: Any) -> Any:
    if isinstance(data, dict):
        return {
            k: ('[REDACTED]' if k.lower() in SENSITIVE_KEYS else redact_sensitive(v))
            for k, v in data.items()
        }
    if isinstance(data, list):
        return [redact_sensitive(item) for item in data]
    return data


class AuditMiddleware(BaseHTTPMiddleware):
    def __init__(self, app) -> None:
        super().__init__(app)

    async def dispatch(
        self,
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]]
    ) -> Response:
        path = request.url.path
        if path in SKIP_PATHS:
            return await call_next(request)

        start_time = time.time()
        response = await call_next(request)
        process_time = round((time.time() - start_time) * 1000, 2)

        try:
            async with AsyncSessionLocal() as session:
                audit_entry = AuditLog(
                    path=path,
                    method=request.method,
                    status_code=response.status_code,
                    process_time=process_time,
                )
                session.add(audit_entry)
                await session.commit()
        except Exception:
            pass

        return response