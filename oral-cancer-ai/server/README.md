# Oral Cancer AI - Authentication Server

Express.js authentication server with PostgreSQL database for the Oral Cancer AI platform.

## Features

- 🔐 JWT-based authentication
- 👨‍⚕️ Doctor account management
- 👥 Patient data management
- 🗄️ PostgreSQL database with Prisma ORM
- 🔒 Bcrypt password hashing
- ✅ Input validation

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+ (or Docker)

### Setup

1. **Start PostgreSQL**:
   ```bash
   docker run --name oral-cancer-postgres \
     -e POSTGRES_PASSWORD=postgres \
     -e POSTGRES_DB=oral_cancer_db \
     -p 5432:5432 -d postgres:15
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Setup database**:
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

4. **Start server**:
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

Server runs on http://localhost:3001

## Environment Variables

Create or update `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/oral_cancer_db"
PORT=3001
JWT_SECRET="your-secret-key-change-in-production"
```

## API Endpoints

### Health Check
```http
GET /api/health
```

### Authentication

#### Signup
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "Dr. John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "john@example.com",
    "name": "Dr. John Doe"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Patients (Protected)

#### Get All Patients
```http
GET /api/patients
Authorization: Bearer <token>
```

Response:
```json
[
  {
    "id": "uuid",
    "patientId": "P-0042",
    "name": "Rahul Mehta",
    "age": 52,
    "risk": 82,
    "dateStr": "2 hrs ago",
    "status": "Review",
    "doctorId": "uuid",
    "createdAt": "2026-04-25T10:00:00.000Z"
  }
]
```

## Database Schema

### Doctor
- `id` (UUID, Primary Key)
- `email` (Unique)
- `passwordHash` (Bcrypt)
- `name`
- `createdAt`

### Patient
- `id` (UUID, Primary Key)
- `patientId` (e.g., P-0042)
- `name`
- `age`
- `risk` (0-100)
- `dateStr` (display string)
- `status` (Review/Done)
- `doctorId` (Foreign Key)
- `createdAt`

## Development

### View Database
```bash
npx prisma studio
```
Opens GUI at http://localhost:5555

### Reset Database
```bash
npx prisma migrate reset
```
⚠️ This deletes all data!

### Create Migration
```bash
npx prisma migrate dev --name migration_name
```

### Generate Prisma Client
```bash
npx prisma generate
```

## Testing

Test the API:
```bash
# From project root
node test-auth.js
```

Or use curl:
```bash
# Health check
curl http://localhost:3001/api/health

# Signup
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Dr. Test","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Security

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens expire after 7 days
- Input validation on all endpoints
- SQL injection prevention via Prisma
- CORS enabled for frontend

## Troubleshooting

### Cannot connect to database
- Check PostgreSQL is running: `pg_isready -h localhost -p 5432`
- Verify DATABASE_URL in .env
- Check PostgreSQL logs

### Prisma errors
```bash
# Regenerate client
npx prisma generate

# Push schema without migration
npx prisma db push
```

### Port already in use
- Change PORT in .env
- Or kill process: `npx kill-port 3001`

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start with auto-reload (nodemon)
- `npx prisma studio` - Open database GUI
- `npx prisma migrate deploy` - Run migrations
- `npx prisma migrate reset` - Reset database

## Dependencies

- **express** - Web framework
- **@prisma/client** - Database ORM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT tokens
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **pg** - PostgreSQL driver

## Project Structure

```
server/
├── index.js              # Main server file
├── package.json          # Dependencies
├── .env                  # Environment variables
├── .env.example          # Example env file
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── migrations/       # Migration files
└── README.md            # This file
```

## License

MIT
