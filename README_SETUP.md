# 🏥 Oral Cancer AI - Complete Setup Guide

## What Was Fixed

Your authentication system had several issues that have been resolved:

1. ✅ **Database Migration**: Switched from SQLite to PostgreSQL
2. ✅ **Authentication Endpoints**: Fixed signup and login functionality
3. ✅ **Frontend-Backend Alignment**: Ensured consistent data formats
4. ✅ **Error Handling**: Added proper validation and error messages
5. ✅ **Security**: Implemented bcrypt password hashing and JWT tokens

## 🚀 Quick Start (Choose One)

### Option 1: Automated (Recommended)

**Windows**:
```bash
# Start PostgreSQL with Docker
docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15

# Run the startup script
start-dev.bat
```

**Linux/Mac**:
```bash
# Start PostgreSQL with Docker
docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15

# Make executable and run
chmod +x start-dev.sh
./start-dev.sh
```

### Option 2: Manual Setup

**Step 1: Start PostgreSQL**
```bash
# Using Docker (easiest)
docker run --name oral-cancer-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=oral_cancer_db \
  -p 5432:5432 -d postgres:15

# Or install PostgreSQL from https://www.postgresql.org/download/
```

**Step 2: Setup Auth Server**
```bash
cd oral-cancer-ai/server
npm install
npx prisma generate
npx prisma migrate deploy
npm start
```
✅ Server running on http://localhost:3001

**Step 3: Start Frontend** (new terminal)
```bash
cd oral-cancer-ai
npm install
npm run dev
```
✅ Frontend running on http://localhost:5173

## 🧪 Test It

### Automated Test
```bash
node test-auth.js
```

### Manual Test
1. Open http://localhost:5173
2. Click "Sign Up Here"
3. Create account:
   - Name: Dr. John Doe
   - Email: john@example.com
   - Password: password123
4. Click "Create Account"
5. ✅ You should see the patient dashboard!

## 📁 New Files Created

### Documentation
- `QUICK_START.md` - Quick start guide
- `SETUP_AUTHENTICATION.md` - Detailed setup instructions
- `AUTHENTICATION_FIXES.md` - Summary of all fixes
- `setup-database.md` - Database setup guide
- `README_SETUP.md` - This file
- `oral-cancer-ai/server/README.md` - Server documentation

### Scripts
- `start-dev.bat` - Windows startup script
- `start-dev.sh` - Linux/Mac startup script
- `test-auth.js` - Authentication test script

### Database
- `oral-cancer-ai/server/prisma/migrations/` - PostgreSQL migrations
- `oral-cancer-ai/server/.env.example` - Environment template

## 🏗️ Architecture

```
┌──────────────────────────────────┐
│  React Frontend (Vite)           │
│  http://localhost:5173           │
│  - Login/Signup UI               │
│  - Patient Dashboard             │
│  - Analysis Wizard               │
└────────────┬─────────────────────┘
             │ HTTP/JSON API
             ▼
┌──────────────────────────────────┐
│  Express Auth Server             │
│  http://localhost:3001           │
│  - JWT Authentication            │
│  - User Management               │
│  - Patient Data API              │
└────────────┬─────────────────────┘
             │ Prisma ORM
             ▼
┌──────────────────────────────────┐
│  PostgreSQL Database             │
│  localhost:5432                  │
│  - Doctor credentials            │
│  - Patient records               │
└──────────────────────────────────┘
```

## 🔐 API Endpoints

### Public Endpoints
- `GET /api/health` - Health check
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Protected Endpoints (Requires JWT)
- `GET /api/patients` - Get all patients for logged-in doctor

## 🗄️ Database Schema

### Doctor Table
```sql
id          UUID PRIMARY KEY
email       TEXT UNIQUE
passwordHash TEXT (bcrypt)
name        TEXT
createdAt   TIMESTAMP
```

### Patient Table
```sql
id          UUID PRIMARY KEY
patientId   TEXT (e.g., P-0042)
name        TEXT
age         INTEGER
risk        INTEGER (0-100)
dateStr     TEXT
status      TEXT (Review/Done)
doctorId    UUID → Doctor.id
createdAt   TIMESTAMP
```

## 🛠️ Useful Commands

### Database Management
```bash
cd oral-cancer-ai/server

# View database in GUI
npx prisma studio

# Reset database (deletes all data)
npx prisma migrate reset

# Generate Prisma client
npx prisma generate
```

### Server Management
```bash
cd oral-cancer-ai/server

# Start server
npm start

# Start with auto-reload
npm run dev

# Check if running
curl http://localhost:3001/api/health
```

### Docker Management
```bash
# Start PostgreSQL
docker start oral-cancer-postgres

# Stop PostgreSQL
docker stop oral-cancer-postgres

# View logs
docker logs oral-cancer-postgres

# Remove container
docker rm oral-cancer-postgres
```

## ❗ Troubleshooting

### "Backend server is not running on port 3001"
**Solution**:
```bash
cd oral-cancer-ai/server
npm start
```
Check http://localhost:3001/api/health

### "Connection refused" / Database errors
**Solution**:
1. Check PostgreSQL is running:
   ```bash
   docker ps
   # or
   pg_isready -h localhost -p 5432
   ```
2. Verify DATABASE_URL in `oral-cancer-ai/server/.env`
3. Run migrations:
   ```bash
   cd oral-cancer-ai/server
   npx prisma migrate deploy
   ```

### "Email already in use"
**Solution**: Use a different email or reset the database:
```bash
cd oral-cancer-ai/server
npx prisma migrate reset
```

### Port already in use
**Solution**:
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3001 | xargs kill -9
```

### Frontend can't connect to backend
**Solution**:
1. Ensure auth server is running on port 3001
2. Check CORS settings in `oral-cancer-ai/server/index.js`
3. Verify API URL in frontend code (should be `http://localhost:3001`)

## 🔒 Security Features

- ✅ Bcrypt password hashing (10 rounds)
- ✅ JWT token authentication (7-day expiration)
- ✅ Email format validation
- ✅ Password length requirements (min 8 chars)
- ✅ SQL injection prevention (Prisma ORM)
- ✅ CORS configuration
- ✅ Error message sanitization

## 📊 What Happens on Signup

1. User fills signup form
2. Frontend sends POST to `/api/auth/signup`
3. Server validates email format and password length
4. Server checks if email already exists
5. Password is hashed with bcrypt
6. Doctor record created in database
7. 5 sample patients automatically created for the doctor
8. JWT token generated and returned
9. Frontend stores token and user data
10. User redirected to patient dashboard

## 🎯 Next Steps

Now that authentication is working:

1. ✅ Test signup and login
2. ✅ Verify patient data shows up
3. 🔄 Integrate with ML prediction backend (if needed)
4. 🔄 Add more patient management features
5. 🔄 Implement password reset
6. 🔄 Add email verification
7. 🔄 Deploy to production

## 📚 Additional Resources

- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Prisma Docs**: https://www.prisma.io/docs/
- **Express.js Docs**: https://expressjs.com/
- **JWT.io**: https://jwt.io/

## 💡 Tips

1. **Development**: Use `npm run dev` for auto-reload
2. **Database GUI**: Use `npx prisma studio` to view/edit data
3. **Testing**: Run `node test-auth.js` after changes
4. **Logs**: Check terminal where server is running for errors
5. **Reset**: Use `npx prisma migrate reset` to start fresh

## 🆘 Still Having Issues?

1. Check all services are running:
   - PostgreSQL on port 5432
   - Auth server on port 3001
   - Frontend on port 5173

2. Verify environment variables in `.env`

3. Check server logs for errors

4. Run the test script: `node test-auth.js`

5. Try resetting the database: `npx prisma migrate reset`

## ✅ Success Checklist

- [ ] PostgreSQL is running
- [ ] Auth server starts without errors
- [ ] Frontend loads at http://localhost:5173
- [ ] Can create a new account
- [ ] Can login with created account
- [ ] Patient dashboard shows sample data
- [ ] `node test-auth.js` passes all tests

---

**You're all set!** 🎉

Your authentication system is now working with PostgreSQL. Users can sign up, login, and view their patient data securely.
