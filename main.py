import os
import time
from typing import Optional
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="VIEWS Buddy AI Backend")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Admin Security Credentials ---
HEAD_ADMIN_EMAIL = os.getenv("HEAD_ADMIN_EMAIL", "temkokomar@gmail.com").lower()
HEAD_ADMIN_PASSWORD = os.getenv("HEAD_ADMIN_PASSWORD", "A7978man")

# Temporary in-memory user store (testing ke liye)
users_db = {
    HEAD_ADMIN_EMAIL: {
        "name": "Aman Kumar Bharati",
        "email": HEAD_ADMIN_EMAIL,
        "password": HEAD_ADMIN_PASSWORD,
        "role": "head_admin",
    }
}

# Simple In-Memory Rate Limiter
RATE_LIMIT = 20
requests = {}

def check_rate_limit(client_ip: str):
    now = time.time()
    user_requests = requests.get(client_ip, [])
    user_requests = [req_time for req_time in user_requests if now - req_time < 60]
    if len(user_requests) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="Rate limit exceeded. Please try again later.")
    user_requests.append(now)
    requests[client_ip] = user_requests

@app.middleware("http")
async def security_ingress_middleware(request: Request, call_next):
    client_ip = request.client.host if request.client else "unknown"
    if request.url.path.startswith("/api/"):
        check_rate_limit(client_ip)

    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    return response

# --- Request & Response Models ---
class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str = "creator"

class LoginRequest(BaseModel):
    email: str
    password: str
    role: str = "creator"

class QueryRequest(BaseModel):
    query: str
    channel_id: Optional[str] = None
    user_id: str

class QueryResponse(BaseModel):
    answer: str
    sources: list
    confidence: float
    guardrails_passed: bool

@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": time.time(), "service": "VIEWS Buddy AI"}

# --- Auth Endpoints ---
@app.post("/api/v1/auth/register")
async def register_user(payload: RegisterRequest):
    email = payload.email.strip().lower()
    requested_role = payload.role.strip().lower()

    if requested_role == "head_admin":
        raise HTTPException(
            status_code=403,
            detail="Admin Control registration is restricted. Only the authorized owner can access Admin Control.",
        )

    if email in users_db:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    assigned_role = requested_role if requested_role in ["creator", "member"] else "creator"

    users_db[email] = {
        "name": payload.name.strip(),
        "email": email,
        "password": payload.password,
        "role": assigned_role,
    }

    return {
        "message": "Account created successfully",
        "name": payload.name.strip(),
        "email": email,
        "role": assigned_role,
    }

@app.post("/api/v1/auth/login")
async def login_user(payload: LoginRequest):
    email = payload.email.strip().lower()
    requested_role = payload.role.strip().lower()

    if requested_role == "head_admin":
        if email != HEAD_ADMIN_EMAIL or payload.password != HEAD_ADMIN_PASSWORD:
            raise HTTPException(
                status_code=403,
                detail="Access Denied: Invalid Admin credentials.",
            )
        return {
            "message": "Admin login successful",
            "name": users_db[HEAD_ADMIN_EMAIL]["name"],
            "email": HEAD_ADMIN_EMAIL,
            "role": "head_admin",
        }

    user = users_db.get(email)
    if not user or user["password"] != payload.password:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return {
        "message": "Login successful",
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
    }

@app.post("/api/v1/query", response_model=QueryResponse)
async def handle_query(payload: QueryRequest):
    from rag_agent import rag_agent

    user_id = payload.user_id.strip()
    if not user_id:
        raise HTTPException(status_code=400, detail="User ID is required")

    result = await rag_agent.process_query(payload.query, user_id, payload.channel_id)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)