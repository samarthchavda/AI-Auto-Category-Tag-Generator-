#!/bin/bash

# 🎯 Module 1 - Quick Setup & Test Script

echo "🚀 Starting Module 1 Setup..."
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo "📌 Checking MongoDB..."
if pgrep -x "mongod" > /dev/null; then
    echo -e "${GREEN}✅ MongoDB is running${NC}"
else
    echo -e "${RED}❌ MongoDB is NOT running${NC}"
    echo -e "${YELLOW}Start MongoDB with: mongod --dbpath ~/data/db${NC}"
    exit 1
fi

echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  Creating .env from .env.example${NC}"
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please add your OPENAI_API_KEY in backend/.env${NC}"
fi

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

echo -e "${GREEN}✅ Backend setup complete${NC}"
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd ../frontend

if [ ! -f ".env" ]; then
    echo "Creating .env from .env.example"
    cp .env.example .env
fi

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

echo -e "${GREEN}✅ Frontend setup complete${NC}"
echo ""

# Final Instructions
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Next Steps:"
echo ""
echo "1️⃣  Verify OPENAI_API_KEY in backend/.env"
echo "2️⃣  Start Backend:"
echo "    cd backend && npm run dev"
echo ""
echo "3️⃣  Start Frontend (new terminal):"
echo "    cd frontend && npm run dev"
echo ""
echo "4️⃣  Open browser: http://localhost:5173"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📖 Read DEMO_GUIDE.md for complete demo instructions"
echo ""
