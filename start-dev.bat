@echo off
REM Development startup script for Oral Cancer AI (Windows)

echo.
echo ========================================
echo   Oral Cancer AI - Development Setup
echo ========================================
echo.

REM Check if PostgreSQL is running
echo [1/5] Checking PostgreSQL...
pg_isready -h localhost -p 5432 >nul 2>&1
if errorlevel 1 (
    echo [ERROR] PostgreSQL is not running on port 5432
    echo.
    echo Please start PostgreSQL or run Docker:
    echo docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15
    echo.
    pause
    exit /b 1
)
echo [OK] PostgreSQL is running
echo.

REM Setup auth server
echo [2/5] Setting up authentication server...
cd oral-cancer-ai\server

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
)

echo Running database migrations...
call npx prisma generate >nul 2>&1
call npx prisma migrate deploy >nul 2>&1
echo [OK] Database ready
echo.

REM Start auth server
echo [3/5] Starting auth server on port 3001...
start "Auth Server" cmd /k "npm start"

REM Wait for auth server
echo [4/5] Waiting for auth server to be ready...
timeout /t 5 /nobreak >nul

REM Start frontend
echo [5/5] Starting frontend on port 5173...
cd ..\
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Auth API: http://localhost:3001
echo.
echo Press Ctrl+C to stop all servers
echo.

call npm run dev
