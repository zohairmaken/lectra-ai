@echo off
setlocal
cd /d %~dp0

echo =================================================
echo  Lectra AI — startup
echo =================================================

REM ── 1. Create venv if it doesn't exist yet ────────────────────────────────
if not exist "venv\Scripts\activate.bat" (
    echo [1/4] Creating Python virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ERROR: Python not found. Install Python 3.10+ and retry.
        pause & exit /b 1
    )
)

REM ── 2. Ensure .env exists ─────────────────────────────────────────────────
if not exist ".env" (
    echo [2/4] No .env found — copying .env.example ...
    copy ".env.example" ".env"
    echo       Edit .env and fill in HF_TOKEN and OPENROUTER_API_KEY before first use.
)

REM ── 3. Backend ─────────────────────────────────────────────────────────────
echo [3/4] Starting backend (FastAPI on :8000)...
start "Lectra AI — Backend" cmd /k "call .\venv\Scripts\activate.bat && pip install -r requirements.txt -q && python backend.py"

REM Give the backend a few seconds to bind before the frontend tries to proxy it
timeout /t 4 /nobreak >nul

REM ── 4. Frontend ────────────────────────────────────────────────────────────
echo [4/4] Starting frontend (Vite on :3000)...
start "Lectra AI — Frontend" cmd /k "cd frontend && npm install --silent && npm run dev"

echo.
echo  Backend  →  http://localhost:8000
echo  Docs     →  http://localhost:8000/docs
echo  Frontend →  http://localhost:3000
echo.
echo Both servers starting in separate windows. Press any key to close this launcher.
pause >nul
