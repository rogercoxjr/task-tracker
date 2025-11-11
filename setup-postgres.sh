#!/bin/bash

echo "🔍 Checking PostgreSQL installation..."

# Check if PostgreSQL is installed
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL is installed"
else
    echo "❌ PostgreSQL is not installed"
    echo ""
    echo "To install PostgreSQL on macOS:"
    echo "1. Using Homebrew: brew install postgresql@15"
    echo "2. Or download from: https://www.postgresql.org/download/macosx/"
    exit 1
fi

# Check if PostgreSQL is running
if pg_isready &> /dev/null; then
    echo "✅ PostgreSQL is running"
else
    echo "⚠️  PostgreSQL is not running"
    echo ""
    echo "Starting PostgreSQL..."

    # Try to start with Homebrew
    if command -v brew &> /dev/null; then
        brew services start postgresql@15 2>/dev/null || brew services start postgresql 2>/dev/null
        sleep 2

        if pg_isready &> /dev/null; then
            echo "✅ PostgreSQL started successfully"
        else
            echo "❌ Failed to start PostgreSQL with Homebrew"
            echo "Try: postgres -D /usr/local/var/postgres"
        fi
    else
        echo "Try starting PostgreSQL manually:"
        echo "  postgres -D /usr/local/var/postgres"
        echo "Or if using Postgres.app, start it from Applications"
    fi
fi

echo ""
echo "🔍 Checking database and user..."

# Check if we can connect as postgres user
if psql -U postgres -h localhost -c '\q' 2>/dev/null; then
    echo "✅ Can connect as postgres user (no password)"
elif PGPASSWORD=postgres psql -U postgres -h localhost -c '\q' 2>/dev/null; then
    echo "✅ Can connect as postgres user with password 'postgres'"
else
    echo "⚠️  Cannot connect as postgres user"
    echo ""
    echo "Creating postgres user..."

    # Try to create user (might need sudo)
    createuser -s postgres 2>/dev/null || sudo createuser -s postgres 2>/dev/null

    if [ $? -eq 0 ]; then
        echo "✅ Created postgres user"
    else
        echo "❌ Could not create postgres user"
        echo "You may need to run: sudo -u $USER createuser -s postgres"
    fi
fi

echo ""
echo "🔍 Checking cox_house_cup database..."

# Check if database exists
if PGPASSWORD=postgres psql -U postgres -h localhost -lqt | cut -d \| -f 1 | grep -qw cox_house_cup; then
    echo "✅ Database 'cox_house_cup' exists"
else
    echo "📝 Creating database 'cox_house_cup'..."
    PGPASSWORD=postgres createdb -U postgres -h localhost cox_house_cup

    if [ $? -eq 0 ]; then
        echo "✅ Created database 'cox_house_cup'"
    else
        echo "❌ Failed to create database"
        echo "Try manually: PGPASSWORD=postgres createdb -U postgres -h localhost cox_house_cup"
    fi
fi

echo ""
echo "🔍 Testing connection with Prisma..."

# Test with Node.js
node -e "
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
prisma.\$connect()
  .then(() => {
    console.log('✅ Prisma can connect to database');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Prisma connection failed:', err.message);
    process.exit(1);
  });
"

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Database setup complete!"
    echo ""
    echo "Next steps:"
    echo "1. Run database migrations: npm run db:push"
    echo "2. Seed the database: npm run db:seed"
    echo "3. Start the app: npm run dev"
else
    echo ""
    echo "⚠️  Database setup incomplete"
    echo ""
    echo "Troubleshooting:"
    echo "1. Make sure PostgreSQL is running"
    echo "2. Check .env file has correct DATABASE_URL"
    echo "3. Try connecting manually: PGPASSWORD=postgres psql -U postgres -h localhost -d cox_house_cup"
fi