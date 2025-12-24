#!/bin/bash

# ============================================
# Infinity Bottle Database Setup Script
# ============================================

echo "🗄️  Setting up Infinity Bottle Database..."
echo ""

# Check if PostgreSQL is running
if ! pg_isready > /dev/null 2>&1; then
    echo "❌ PostgreSQL is not running. Please start it first:"
    echo "   sudo systemctl start postgresql"
    exit 1
fi

echo "✅ PostgreSQL is running"
echo ""

# Try to create database as postgres user
echo "Creating database 'infinity_bottle'..."
sudo -u postgres psql -c "CREATE DATABASE infinity_bottle;" 2>&1

# Check if database was created or already exists
if sudo -u postgres psql -lqt | cut -d \| -f 1 | grep -qw infinity_bottle; then
    echo "✅ Database 'infinity_bottle' exists"
else
    echo "❌ Failed to create database"
    exit 1
fi

echo ""
echo "Creating tables and indexes..."

# Run the schema setup
sudo -u postgres psql -d infinity_bottle -f database-setup.sql

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "📊 Current database status:"
    sudo -u postgres psql -d infinity_bottle -c "SELECT COUNT(*) as total_bottles FROM bottles;"
    echo ""
    echo "Next steps:"
    echo "1. Update backend/.env with your PostgreSQL credentials"
    echo "2. Start the backend: cd backend && npm run dev"
    echo "3. Start the frontend: cd frontend && npm start"
else
    echo "❌ Failed to set up database schema"
    exit 1
fi
