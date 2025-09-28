#!/bin/bash

echo "🚌 School Bus Tracking System - Setup Script"
echo "============================================"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check MongoDB
if ! command -v mongod &> /dev/null && ! command -v docker &> /dev/null; then
    echo "⚠️  MongoDB not found. You can use Docker for MongoDB:"
    echo "   docker run -d -p 27017:27017 --name mongodb mongo:latest"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm run install:all

# Setup environment
if [ ! -f backend/.env ]; then
    echo "🔧 Creating environment file..."
    cp backend/.env.example backend/.env
    echo "⚠️  Please edit backend/.env with your configuration"
else
    echo "✅ Environment file already exists"
fi

# Create users
echo "👥 Creating demo users..."
cd backend
node create-users.js

echo ""
echo "🎉 Setup completed!"
echo ""
echo "To start the application:"
echo "   npm run dev"
echo ""
echo "Access points:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "Demo accounts:"
echo "   Admin:  admin@school.edu / Admin123!"
echo "   Parent: parent@family.com / Parent123!"
echo "   Driver: driver@school.edu / Driver123!"
