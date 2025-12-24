# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Infinity Bottle is a full-stack bourbon tracking application for managing an "infinity bottle" - a continuous blend created by adding small amounts from different bourbon bottles over time. The current repository contains template/starter code that needs to be structured into proper backend and frontend projects.

**Tech Stack:**
- Backend: Node.js + Express + PostgreSQL
- Frontend: React with inline SVG components
- Database: PostgreSQL with parameterized queries

## Repository State

This is a **fully configured full-stack application** with the following structure:
- `backend/` - Express API server (fully configured and running)
- `frontend/` - React application (fully configured and running)
- Template files preserved: `infinity-bottle-fullstack-part1.js`, `infinity-bottle-react-frontend.jsx`, `infinity-bottle-app.css`
- Documentation: `SETUP-GUIDE.md`, `DATABASE-SETUP.md`, `USER-GUIDE.md`, `DEVELOPMENT.md`

The application is **ready to run** - both backend and frontend are set up with all dependencies installed.

## Database Schema

PostgreSQL database named `infinity_bottle` with a single `bottles` table:

```sql
CREATE TABLE bottles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    distillery VARCHAR(255),
    proof VARCHAR(50),
    age VARCHAR(100),
    volume DECIMAL(10, 2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Indexes on `created_at DESC` and `name` for query performance.

## Backend Architecture

**Location:** `backend/server.js`

**Key Components:**
- PostgreSQL connection pool configuration
- RESTful API endpoints for CRUD operations
- Statistics aggregation endpoint
- Graceful shutdown handling

**API Endpoints:**
- `GET /api/bottles` - Fetch all bottles (ordered by created_at DESC)
- `GET /api/bottles/:id` - Fetch single bottle
- `POST /api/bottles` - Create bottle (requires: name, volume)
- `PUT /api/bottles/:id` - Update bottle
- `DELETE /api/bottles/:id` - Delete bottle
- `GET /api/stats` - Aggregate statistics (count, volume, avg proof, distilleries)
- `GET /api/health` - Health check

**Environment Variables (backend/.env):**
```
DB_USER=raybeaver
DB_HOST=localhost
DB_NAME=infinity_bottle
DB_PASSWORD=infinity2024
DB_PORT=5432
PORT=3001
```

The backend uses individual environment variables instead of a single DATABASE_URL for better flexibility.

**Dependencies:**
```bash
npm install express pg cors dotenv
npm install --save-dev nodemon
```

**Running Backend:**
```bash
cd backend
npm run dev  # Uses nodemon for development
npm start    # Production mode
```

## Frontend Architecture

**Location:** `frontend/src/App.js` (React component created with create-react-app)

**Key Features:**
- Three main views: Bottle (visual), History (list), Stats (analytics)
- Real-time volume tracking with SVG bottle visualization
- Blend composition percentage calculation and display
- Camera/upload modal for label scanning (mock implementation)
- Manual entry form for bourbon details

**State Management:**
- React hooks (useState, useEffect)
- Axios for HTTP requests
- No external state management library

**Environment Variables (.env in React app root):**
```
REACT_APP_API_URL=http://localhost:3001/api
```

**Custom SVG Icon Components:**
Inline icon components (Camera, Plus, Droplet, BarChart3, X, Check, AlertCircle) replace external icon libraries to minimize dependencies.

**Dependencies:**
```bash
npm install axios
```

**Running Frontend:**
```bash
cd frontend
npm start  # Runs on http://localhost:3000
```

## Development Workflow

1. **Database First:** Ensure PostgreSQL is running and `infinity_bottle` database exists with schema
2. **Backend Second:** Start Express server (port 3001)
3. **Frontend Last:** Start React dev server (port 3000)

**Testing Backend API:**
```bash
# Health check
curl http://localhost:3001/api/health

# Get all bottles
curl http://localhost:3001/api/bottles

# Get stats
curl http://localhost:3001/api/stats

# Create bottle
curl -X POST http://localhost:3001/api/bottles \
  -H "Content-Type: application/json" \
  -d '{"name": "Buffalo Trace", "distillery": "Buffalo Trace Distillery", "proof": "90", "age": "8 years", "volume": 60, "notes": "Smooth"}'
```

## Key Implementation Details

**Volume Calculation:**
The frontend calculates blend percentages by dividing each bottle's volume by total volume. The SVG bottle visualization scales liquid height based on `totalVolume / 750 * 298` (assuming 750ml max capacity).

**Proof Statistics:**
Backend uses regex `WHERE proof ~ '^[0-9.]+$'` to filter numeric proof values before calculating average, preventing type conversion errors.

**Security:**
- Parameterized queries ($1, $2, etc.) prevent SQL injection
- CORS enabled for local development
- Input validation on required fields (name, volume)

**Error Handling:**
- Try-catch blocks on all async operations
- User-friendly error messages on frontend
- Console logging for debugging
- Database connection test on server startup

## Project Structure (Current)

```
infinity-whiskey/
├── backend/
│   ├── server.js              # Express API server
│   ├── .env                   # Database credentials (git-ignored)
│   ├── package.json
│   ├── package-lock.json
│   └── node_modules/
├── frontend/
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── App.css            # Styling
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   ├── .env                   # API URL config (git-ignored)
│   ├── package.json
│   ├── package-lock.json
│   └── node_modules/
├── infinity-bottle-fullstack-part1.js    # Template (preserved)
├── infinity-bottle-react-frontend.jsx     # Template (preserved)
├── infinity-bottle-app.css                # Template (preserved)
├── SETUP-GUIDE.md             # Complete deployment instructions
├── DATABASE-SETUP.md          # Database setup guide
├── USER-GUIDE.md              # User guide for the application
├── DEVELOPMENT.md             # Developer guide
├── CLAUDE.md                  # This file
├── database-setup.sql         # SQL schema file
├── setup-database.sh          # Automated DB setup script
└── quick-db-setup.sh          # Quick DB setup script
```

## Common Operations

**Start Both Servers:**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

**Database Setup (if needed):**
```bash
sudo -u postgres psql
CREATE USER raybeaver WITH PASSWORD 'infinity2024';
CREATE DATABASE infinity_bottle OWNER raybeaver;
# Then run the SQL from database-setup.sql
```

**Test API:**
```bash
curl http://localhost:3001/api/health
curl http://localhost:3001/api/bottles
curl http://localhost:3001/api/stats
```

**Quick Database Reset:**
```bash
sudo -u postgres psql -d infinity_bottle -c "TRUNCATE bottles RESTART IDENTITY;"
```

## Notes for AI Assistants

- **Application is fully set up and running** - backend on :3001, frontend on :3000
- Database credentials: user=raybeaver, password=infinity2024, db=infinity_bottle
- All database queries use parameterized statements ($1, $2, etc.) - maintain this pattern
- The camera scan feature is a mock implementation (2-second timeout with hardcoded data at frontend/src/App.js:353-364)
- Frontend assumes 750ml bottle capacity for visualization scaling (see App.js:222)
- Backend runs on port 3001, frontend on 3000 - CORS is configured for this setup
- Statistics calculation filters non-numeric proof values with regex `WHERE proof ~ '^[0-9.]+$'` before AVG()
- Connection uses individual env vars (DB_USER, DB_HOST, etc.) not DATABASE_URL
- Sample data includes 3 bottles: Buffalo Trace (60ml), Maker's Mark (45ml), Woodford Reserve (50ml)
