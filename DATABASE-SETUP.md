# Database Setup Guide

This guide will help you set up the PostgreSQL database for the Infinity Bottle application.

## Current Setup (Active Configuration)

**Database Status:** ✅ Configured and Running

The database is currently set up with the following configuration:

```
Database: infinity_bottle
User: raybeaver
Password: infinity2024
Host: localhost
Port: 5432
```

**Sample Data:** 3 bottles loaded (Buffalo Trace, Maker's Mark, Woodford Reserve)

If your database is already working, you can skip this guide.

---

## Prerequisites

- PostgreSQL 12+ installed and running
- Terminal access
- sudo access (for automated setup)

## Quick Setup (Automated)

Run the automated setup script:

```bash
./setup-database.sh
```

This script will:
1. Check if PostgreSQL is running
2. Create the `infinity_bottle` database
3. Create the `bottles` table
4. Create indexes
5. Insert sample data

---

## Manual Setup

If you prefer to set up the database manually or the automated script doesn't work, follow these steps:

### Step 1: Connect to PostgreSQL

**Option A: If you have sudo access**
```bash
sudo -u postgres psql
```

**Option B: If you have a PostgreSQL user account**
```bash
psql -U your_username
```

**Option C: Using pgAdmin or another GUI tool**
Open your PostgreSQL GUI tool and connect to your server.

### Step 2: Create User and Database

Once connected, run:
```sql
-- Create user with password
CREATE USER raybeaver WITH PASSWORD 'infinity2024';

-- Create database owned by the user
CREATE DATABASE infinity_bottle OWNER raybeaver;
```

Connect to the new database:
```sql
\c infinity_bottle
```

### Step 3: Run Schema File

You can either:

**Option A: Run the SQL file directly**
```bash
sudo -u postgres psql -d infinity_bottle -f database-setup.sql
```

**Option B: Copy and paste the SQL commands**

Open `database-setup.sql` and copy the commands after the `-- Create bottles table` comment, then paste them into your psql session.

### Step 4: Verify Setup

```sql
-- Check table exists
\dt

-- View table structure
\d bottles

-- Check sample data
SELECT * FROM bottles;

-- Check total count
SELECT COUNT(*) FROM bottles;
```

You should see 3 sample bottles if you included the sample data.

---

## Connection Configuration

### For the Backend (.env file)

After setting up the database, update `backend/.env`:

**If using postgres user:**
```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/infinity_bottle
PORT=3001
```

**If using a different user:**
```env
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/infinity_bottle
PORT=3001
```

Replace:
- `your_username` with your PostgreSQL username
- `your_password` with your PostgreSQL password

---

## Troubleshooting

### PostgreSQL not running

**Ubuntu/Debian:**
```bash
sudo systemctl start postgresql
sudo systemctl status postgresql
```

**macOS (Homebrew):**
```bash
brew services start postgresql
```

**Windows:**
- Start "PostgreSQL" service from Services (services.msc)
- Or use pgAdmin to start the server

### Connection refused

Check if PostgreSQL is listening on port 5432:
```bash
pg_isready
```

### Authentication failed

You may need to edit `pg_hba.conf`:
```bash
# Find the file location
sudo -u postgres psql -c "SHOW hba_file;"

# Edit and change 'peer' to 'md5' for local connections
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Restart PostgreSQL
sudo systemctl restart postgresql
```

### User doesn't exist

Create a PostgreSQL user:
```bash
sudo -u postgres createuser --interactive --pwprompt your_username
```

### Database already exists

If you need to reset:
```sql
DROP DATABASE infinity_bottle;
CREATE DATABASE infinity_bottle;
```

---

## Testing Connection from Backend

After setup, test the connection:

```bash
cd backend
node -e "const {Pool} = require('pg'); const pool = new Pool({connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/infinity_bottle'}); pool.query('SELECT NOW()', (err, res) => { console.log(err ? 'Error: ' + err : 'Connected! Server time: ' + res.rows[0].now); pool.end(); });"
```

---

## Next Steps

Once the database is set up:

1. ✅ Database created and configured
2. Update `backend/.env` with correct credentials
3. Start backend: `cd backend && npm run dev`
4. Start frontend: `cd frontend && npm start`
5. Visit http://localhost:3000
