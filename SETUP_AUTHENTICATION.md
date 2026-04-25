# Authentication Setup Guide

This guide will help you set up the authentication system with PostgreSQL database.

## Overview

The application uses:
- **Frontend**: React (Vite) on port 5173
- **Auth Server**: Node.js/Express on port 3001
- **Database**: PostgreSQL
- **ORM**: Prisma

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ installed OR Docker

## Step-by-Step Setup

### 1. Install PostgreSQL

#### Option A: Windows Installer
1. Download from https://www.postgresql.org/download/windows/
2. Run installer, set password to `postgres` (or remember your password)
3. Keep default port 5432

#### Option B: Docker (Recommended)
```bash
docker run --name oral-cancer-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=oral_cancer_db \
  -p 5432:5432 \
  -d postgres:15
```

### 2. Create Database (Skip if using Docker Option B)

Open SQL Shell (psql) or pgAdmin:
```sql
CREATE DATABASE oral_cancer_db;
```

### 3. Configure Environment

Check `oral-cancer-ai/server/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/oral_cancer_db"
PORT=3001
JWT_SECRET="super-secret-key-for-oral-ai-auth"
```

**Important**: If you used a different password, update `postgres:postgres` to `postgres:YOUR_PASSWORD`

### 4. Install Dependencies

```bash
cd oral-cancer-ai/server
npm install
```

### 5. Setup Database Schema

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate deploy
```

### 6. Start the Server

```bash
# Production mode
npm start

# Development mode (auto-reload)
npm run dev
```

You should see: `🚀 Server running on http://localhost:3001`

### 7. Start the Frontend

In a new terminal:
```bash
cd oral-cancer-ai
npm install
npm run dev
```

Frontend will be available at http://localhost:5173

## Testing Authentication

### Test Signup
```bash
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Sarah Johnson",
    "email": "sarah@hospital.com",
    "password": "password123"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "sarah@hospital.com",
    "password": "password123"
  }'
```

### Test in Browser
1. Go to http://localhost:5173
2. Click "Sign Up Here"
3. Fill in the form:
   - Name: Dr. John Doe
   - Email: john@example.com
   - Password: password123
4. Click "Create Account"
5. You should be redirected to the patient history page

## Troubleshooting

### "Backend server is not running on port 3001"
- Ensure you ran `npm start` in `oral-cancer-ai/server`
- Check if port 3001 is available: `netstat -ano | findstr :3001`

### "Connection refused" or Prisma errors
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Try: `npx prisma db push` to force schema sync

### "Email already in use"
- This email is already registered
- Try a different email or use login instead

### Reset Database
```bash
cd oral-cancer-ai/server
npx prisma migrate reset
# This will delete all data and recreate tables
```

### View Database
```bash
cd oral-cancer-ai/server
npx prisma studio
# Opens GUI at http://localhost:5555
```

## Architecture

```
┌─────────────────┐
│   React App     │  Port 5173
│  (Frontend)     │
└────────┬────────┘
         │ HTTP Requests
         ▼
┌─────────────────┐
│  Express Server │  Port 3001
│  (Auth API)     │
└────────┬────────┘
         │ Prisma ORM
         ▼
┌─────────────────┐
│   PostgreSQL    │  Port 5432
│   (Database)    │
└─────────────────┘
```

## Database Schema

### Doctor Table
- id (UUID, Primary Key)
- email (Unique)
- passwordHash (bcrypt)
- name
- createdAt

### Patient Table
- id (UUID, Primary Key)
- patientId (e.g., P-0042)
- name
- age
- risk (0-100)
- dateStr (display string)
- status (Review/Done)
- doctorId (Foreign Key → Doctor)
- createdAt

## Security Notes

- Passwords are hashed with bcrypt (10 rounds)
- JWT tokens expire after 7 days
- Change JWT_SECRET in production
- Use HTTPS in production
- Enable rate limiting for production

## Next Steps

After authentication is working:
1. Test creating multiple accounts
2. Verify patient data isolation (each doctor sees only their patients)
3. Test logout functionality
4. Integrate with the ML prediction backend (port 8000)
