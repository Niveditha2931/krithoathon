#!/bin/bash

# Development startup script for Oral Cancer AI

echo "🚀 Starting Oral Cancer AI Development Environment"
echo ""

# Check if PostgreSQL is running
echo "📊 Checking PostgreSQL connection..."
if ! pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "❌ PostgreSQL is not running on port 5432"
    echo "   Please start PostgreSQL or run: docker run --name oral-cancer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=oral_cancer_db -p 5432:5432 -d postgres:15"
    exit 1
fi
echo "✅ PostgreSQL is running"
echo ""

# Setup backend auth server
echo "🔐 Setting up authentication server..."
cd oral-cancer-ai/server

if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🗄️  Running database migrations..."
npx prisma generate > /dev/null 2>&1
npx prisma migrate deploy > /dev/null 2>&1

echo "✅ Auth server ready"
echo ""

# Start auth server in background
echo "🚀 Starting auth server on port 3001..."
npm start &
AUTH_PID=$!
cd ../..

# Wait for auth server to be ready
echo "⏳ Waiting for auth server..."
for i in {1..30}; do
    if curl -s http://localhost:3001/api/health > /dev/null 2>&1; then
        echo "✅ Auth server is ready"
        break
    fi
    sleep 1
done

# Start frontend
echo ""
echo "🎨 Starting frontend on port 5173..."
cd oral-cancer-ai

if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

npm run dev

# Cleanup on exit
trap "kill $AUTH_PID 2>/dev/null" EXIT
