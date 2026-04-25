# Database Setup Instructions

## PostgreSQL Installation

### Windows
1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer and set password for 'postgres' user (use 'postgres' for simplicity)
3. Default port is 5432

### Using Docker (Alternative - Recommended)
```bash
docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15
```

## Quick Setup Steps

1. **Install PostgreSQL** (choose one method above)

2. **Create the database** (skip if using Docker with POSTGRES_DB):
```bash
# Windows: Open SQL Shell (psql) from Start Menu
# Login with user: postgres, password: postgres

CREATE DATABASE oral_cancer_db;
\q
```

3. **Install dependencies and setup database**:
```bash
cd oral-cancer-ai/server
npm install
npx prisma generate
npx prisma migrate deploy
```

4. **Start the authentication server**:
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

## Configuration

Update `oral-cancer-ai/server/.env` if needed:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/oral_cancer_db"
PORT=3001
JWT_SECRET="super-secret-key-for-oral-ai-auth"
```

## Verify Setup

The server should start on http://localhost:3001

Test endpoints:
- Health: GET http://localhost:3001/api/health
- Signup: POST http://localhost:3001/api/auth/signup
  ```json
  {
    "name": "Dr. John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- Login: POST http://localhost:3001/api/auth/login
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

## Troubleshooting

### Connection refused
- Ensure PostgreSQL is running
- Check port 5432 is not blocked
- Verify DATABASE_URL in .env

### Prisma errors
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or manually recreate
npx prisma db push
```

### Port 3001 already in use
- Change PORT in .env file
- Update frontend API URL in oral-cancer-ai/src/pages/LoginPage.jsx
