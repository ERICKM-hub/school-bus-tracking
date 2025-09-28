#!/bin/bash

echo "Setting up Smart School Bus Tracking System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18 or higher."
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "MongoDB is not installed. Please install MongoDB."
    echo "On Ubuntu: sudo apt-get install mongodb-community-server"
    echo "On macOS: brew install mongodb-community"
    exit 1
fi

echo "Installing dependencies..."
npm run install:all

echo "Setting up environment variables..."
if [ ! -f backend/.env ]; then
    cat > backend/.env << 'ENVEOF'
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school-bus-tracking
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=30d

# Email configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Twilio configuration (for SMS)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Google Maps API
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
ENVEOF
    echo "Created backend/.env file"
else
    echo "backend/.env already exists"
fi

echo "Initializing database..."
cd backend
node ../database/init.js

echo "Setup completed successfully!"
echo ""
echo "To start the application:"
echo "1. Start MongoDB (if not running): sudo systemctl start mongod OR brew services start mongodb-community"
echo "2. Run: npm run dev"
echo ""
echo "Access the application at:"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
