# Quick Start Guide

Get the Oral Cancer AI system running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ OR Docker

## Option 1: Automated Setup (Recommended)

### Windows
```bash
# 1. Start PostgreSQL (if not running)
docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15

# 2. Run the setup script
start-dev.bat
```

### Linux/Mac
```bash
# 1. Start PostgreSQL (if not running)
docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15

# 2. Make script executable and run
chmod +x start-dev.sh
./start-dev.sh
```

## Option 2: Manual Setup

### Step 1: Start PostgreSQL

Using Docker:
```bash
docker run --name oral-cancer-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=oral_cancer_db \
  -p 5432:5432 \
  -d postgres:15
```

Or install PostgreSQL from https://www.postgresql.org/download/

### Step 2: Setup Auth Server

```bash
cd oral-cancer-ai/server
npm install
npx prisma generate
npx prisma migrate deploy
npm start
```

Keep this terminal open. Server runs on http://localhost:3001

### Step 3: Start Frontend

Open a NEW terminal:
```bash
cd oral-cancer-ai
npm install
npm run dev
```

Frontend runs on http://localhost:5173

## Test It Out

1. Open http://localhost:5173 in your browser
2. Click "Sign Up Here"
3. Create an account:
   - Name: Dr. John Doe
   - Email: john@example.com
   - Password: password123
4. Click "Create Account"
5. You'll be redirected to the patient dashboard with sample data!

## Troubleshooting

### "Backend server is not running"
- Make sure you started the auth server (Step 2)
- Check http://localhost:3001/api/health

### "Connection refused"
- PostgreSQL is not running
- Check: `docker ps` or verify PostgreSQL service

### Port already in use
- Stop other services on ports 3001 or 5173
- Or change ports in `.env` files

## What's Running?

```
┌─────────────────────────────────────┐
│  Frontend (React + Vite)            │
│  http://localhost:5173              │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Auth Server (Express + Prisma)     │
│  http://localhost:3001              │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  PostgreSQL Database                │
│  localhost:5432                     │
└─────────────────────────────────────┘
```

## Next Steps

- Read [SETUP_AUTHENTICATION.md](SETUP_AUTHENTICATION.md) for detailed setup
- Check [setup-database.md](setup-database.md) for database management
- Explore the API endpoints in the auth server

## Need Help?

Common commands:
```bash
# View database
cd oral-cancer-ai/server
npx prisma studio

# Reset database (deletes all data)
npx prisma migrate reset

# Check server logs
# Look at the terminal where you ran npm start
```
