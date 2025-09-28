#!/bin/bash

echo "=== Comprehensive Fix for School Bus Tracking System ==="

echo "1. Checking directories..."
echo "Current directory: $(pwd)"
echo "Backend directory exists: $(ls -d backend 2>/dev/null && echo 'YES' || echo 'NO')"
echo "Frontend directory exists: $(ls -d frontend 2>/dev/null && echo 'YES' || echo 'NO')"

echo ""
echo "2. Fixing backend dependencies..."
cd backend
echo "Backend directory: $(pwd)"
echo "Backend package.json exists: $(ls package.json 2>/dev/null && echo 'YES' || echo 'NO')"

# Remove existing node_modules and reinstall
rm -rf node_modules package-lock.json
echo "Installing backend dependencies..."
npm install

echo ""
echo "3. Testing backend installation..."
node -e "console.log('Testing backend dependencies...'); try { const m = require('mongoose'); console.log('SUCCESS: Mongoose loaded'); } catch(e) { console.log('FAILED:', e.message); }"

echo ""
echo "4. Fixing frontend dependencies..."
cd ../frontend
echo "Frontend directory: $(pwd)"
echo "Frontend package.json exists: $(ls package.json 2>/dev/null && echo 'YES' || echo 'NO')"

# Remove existing node_modules and reinstall
rm -rf node_modules package-lock.json .next
echo "Installing frontend dependencies..."
npm install

echo ""
echo "5. Testing frontend installation..."
node -e "console.log('Testing frontend dependencies...'); try { const n = require('next'); console.log('SUCCESS: Next.js loaded'); } catch(e) { console.log('FAILED:', e.message); }"

echo ""
echo "=== Fix completed ==="
cd ..
