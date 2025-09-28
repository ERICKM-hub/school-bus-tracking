#!/bin/bash

echo "Starting Smart School Bus Tracking System..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork
fi

echo "Starting backend and frontend..."
npm run dev
