# Development Guide

This guide provides technical details for developers working on the Infinity Bottle application.

---

## Table of Contents

1. [Development Setup](#development-setup)
2. [Architecture Overview](#architecture-overview)
3. [Backend API Reference](#backend-api-reference)
4. [Frontend Components](#frontend-components)
5. [Database Schema](#database-schema)
6. [Development Workflow](#development-workflow)
7. [Testing](#testing)
8. [Troubleshooting](#troubleshooting)
9. [Deployment](#deployment)

---

## Development Setup

### Prerequisites

- Node.js v14 or higher
- PostgreSQL v12 or higher
- npm or yarn
- Git
- Terminal/command line access

### Initial Setup

**1. Install Dependencies**

Backend:
```bash
cd backend
npm install
```

Frontend:
```bash
cd frontend
npm install
```

**2. Configure Environment Variables**

Backend (`backend/.env`):
```env
DB_USER=raybeaver
DB_HOST=localhost
DB_NAME=infinity_bottle
DB_PASSWORD=infinity2024
DB_PORT=5432
PORT=3001
```

Frontend (`frontend/.env`):
```env
REACT_APP_API_URL=http://localhost:3001/api
```

**3. Set Up Database**

See [DATABASE-SETUP.md](DATABASE-SETUP.md) for detailed instructions.

Quick setup:
```bash
sudo -u postgres psql -f database-setup.sql
```

**4. Start Development Servers**

Backend (auto-restart enabled):
```bash
cd backend
npm run dev
```

Frontend (hot reload enabled):
```bash
cd frontend
npm start
```

---

## Architecture Overview

### System Architecture

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│   Browser   │ ◄─────► │   React     │ ◄─────► │   Express    │
│ (Frontend)  │  HTTP   │  Frontend   │   API   │   Backend    │
└─────────────┘         └─────────────┘         └──────┬───────┘
                        localhost:3000                  │
                                                        │ SQL
                                                        ▼
                                                ┌──────────────┐
                                                │ PostgreSQL   │
                                                │   Database   │
                                                └──────────────┘
                                                localhost:5432
```

### Technology Stack

**Backend**
- **Express 5.x**: Web framework
- **pg 8.x**: PostgreSQL client
- **cors**: CORS middleware
- **dotenv**: Environment configuration
- **nodemon** (dev): Auto-restart on changes

**Frontend**
- **React 18.x**: UI library
- **Axios**: HTTP client
- **Create React App**: Build tooling

**Database**
- **PostgreSQL 14.x**: Relational database

---

## Backend API Reference

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-24T01:46:38.301Z"
}
```

#### Get All Bottles
```http
GET /api/bottles
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Buffalo Trace",
    "distillery": "Buffalo Trace Distillery",
    "proof": "90",
    "age": "8 years",
    "volume": "60.00",
    "notes": "Smooth and balanced",
    "created_at": "2025-12-24T01:44:41.307Z"
  }
]
```

#### Get Single Bottle
```http
GET /api/bottles/:id
```

**Parameters:**
- `id` (path): Bottle ID

**Response:**
```json
{
  "id": 1,
  "name": "Buffalo Trace",
  "distillery": "Buffalo Trace Distillery",
  "proof": "90",
  "age": "8 years",
  "volume": "60.00",
  "notes": "Smooth and balanced",
  "created_at": "2025-12-24T01:44:41.307Z"
}
```

**Errors:**
- `404`: Bottle not found

#### Create Bottle
```http
POST /api/bottles
```

**Request Body:**
```json
{
  "name": "Eagle Rare",          // Required
  "distillery": "Buffalo Trace", // Optional
  "proof": "90",                 // Optional
  "age": "10 years",             // Optional
  "volume": 60,                  // Required (number)
  "notes": "Rich and complex"    // Optional
}
```

**Response:**
```json
{
  "id": 4,
  "name": "Eagle Rare",
  "distillery": "Buffalo Trace",
  "proof": "90",
  "age": "10 years",
  "volume": "60.00",
  "notes": "Rich and complex",
  "created_at": "2025-12-24T02:00:00.000Z"
}
```

**Status Codes:**
- `201`: Created successfully
- `400`: Validation error (missing name or volume)
- `500`: Server error

#### Update Bottle
```http
PUT /api/bottles/:id
```

**Parameters:**
- `id` (path): Bottle ID

**Request Body:** Same as Create Bottle

**Response:** Updated bottle object

**Errors:**
- `404`: Bottle not found
- `500`: Server error

#### Delete Bottle
```http
DELETE /api/bottles/:id
```

**Parameters:**
- `id` (path): Bottle ID

**Response:**
```json
{
  "message": "Bottle deleted successfully",
  "bottle": { /* deleted bottle object */ }
}
```

**Errors:**
- `404`: Bottle not found

#### Get Statistics
```http
GET /api/stats
```

**Response:**
```json
{
  "total_bottles": "3",
  "total_volume": "155.00",
  "avg_proof": 90.13333333333333,
  "unique_distilleries": "3"
}
```

**Notes:**
- Average proof only calculates from bottles with numeric proof values
- Uses regex `WHERE proof ~ '^[0-9.]+$'` to filter

---

## Frontend Components

### Main App Component

**Location:** `frontend/src/App.js`

**State Management:**
```javascript
const [bottles, setBottles] = useState([]);       // All bottles
const [stats, setStats] = useState(null);         // Statistics
const [loading, setLoading] = useState(true);     // Loading state
const [error, setError] = useState(null);         // Error messages
const [showCamera, setShowCamera] = useState(false);    // Camera modal
const [showAddManual, setShowAddManual] = useState(false); // Add modal
const [currentView, setCurrentView] = useState('bottle'); // Active tab
```

**Key Functions:**

```javascript
// Fetch all bottles from API
fetchBottles()

// Fetch statistics
fetchStats()

// Add bottle to database
addBottle(bottleData)

// Remove bottle from database
removeBottle(id)
```

### Child Components

#### CameraModal
**Purpose:** Handle image upload for label scanning
**Location:** `App.js:339-422`
**Props:**
- `onClose`: Function to close modal
- `onCapture`: Function called with bottle data

**Current Behavior:**
- Mock implementation
- 2-second delay
- Returns hardcoded Buffalo Trace data

#### ManualAddModal
**Purpose:** Form for manually adding bottles
**Location:** `App.js:424-527`
**Props:**
- `onClose`: Function to close modal
- `onSubmit`: Function called with form data

**Form Fields:**
- name (required)
- distillery
- proof
- age
- volume (required, number)
- notes

### Custom SVG Icons

The app includes inline SVG components to avoid external dependencies:
- `Camera`
- `Plus`
- `Droplet`
- `BarChart3`
- `X`
- `Check`
- `AlertCircle`

**Location:** `App.js:15-63`

### Styling

**Main Stylesheet:** `frontend/src/App.css`

**Key Features:**
- CSS gradients for bourbon color
- Responsive design
- Modal overlays
- Animated liquid fill
- Blend composition bar

---

## Database Schema

### Tables

#### bottles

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

**Indexes:**
```sql
CREATE INDEX idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX idx_bottles_name ON bottles(name);
```

**Column Details:**
- `id`: Auto-incrementing primary key
- `name`: Bourbon name (required)
- `distillery`: Producer name
- `proof`: Alcohol content (stored as string for flexibility)
- `age`: Age statement (e.g., "10 years", "NAS")
- `volume`: Amount added in ml (decimal for precision)
- `notes`: User tasting notes
- `created_at`: Timestamp of when bottle was added

---

## Development Workflow

### Running in Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Changes to `server.js` automatically restart the server (nodemon).

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Changes to React files trigger hot reload in the browser.

### Making Changes

**Backend Changes:**
1. Edit `backend/server.js`
2. Nodemon automatically restarts
3. Test with curl or browser

**Frontend Changes:**
1. Edit files in `frontend/src/`
2. Browser auto-refreshes
3. Check browser console for errors

**Database Changes:**
1. Connect to database: `psql -U raybeaver -d infinity_bottle`
2. Run SQL commands
3. Update `database-setup.sql` to match
4. Test with the application

### Code Style

**JavaScript/React:**
- Use ES6+ features
- Functional components with hooks
- Async/await for promises
- Template literals for strings
- Destructuring where appropriate

**SQL:**
- Use parameterized queries ($1, $2, etc.)
- Never concatenate user input
- Use transactions for multi-query operations
- Include error handling

---

## Testing

### Manual API Testing

**Using curl:**
```bash
# Test health endpoint
curl http://localhost:3001/api/health

# Test get all bottles
curl http://localhost:3001/api/bottles

# Test create bottle
curl -X POST http://localhost:3001/api/bottles \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Bourbon","volume":50}'

# Test get stats
curl http://localhost:3001/api/stats
```

**Using browser:**
- Navigate to http://localhost:3001/api/health
- Use browser DevTools Network tab
- Check console for errors

### Frontend Testing

**Browser DevTools:**
1. Open DevTools (F12)
2. Check Console tab for errors
3. Use Network tab to see API calls
4. Use React DevTools for component inspection

**Test Scenarios:**
- Add a bottle (manual entry)
- Remove a bottle
- Switch between tabs
- Check statistics update
- Verify blend composition bar

### Database Testing

```sql
-- Connect to database
psql -U raybeaver -d infinity_bottle

-- Check data
SELECT * FROM bottles;

-- Verify statistics query
SELECT
  COUNT(*) as total_bottles,
  COALESCE(SUM(volume), 0) as total_volume,
  COALESCE(AVG(CAST(proof AS FLOAT)), 0) as avg_proof,
  COUNT(DISTINCT distillery) as unique_distilleries
FROM bottles
WHERE proof ~ '^[0-9.]+$';

-- Test indexes
EXPLAIN SELECT * FROM bottles ORDER BY created_at DESC;
```

---

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>
```

**Database connection fails:**
```bash
# Check PostgreSQL is running
pg_isready

# Test connection manually
psql -U raybeaver -d infinity_bottle

# Check credentials in backend/.env
cat backend/.env
```

**Module not found:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Issues

**Port 3000 already in use:**
- Kill the process using port 3000
- Or set a different port: `PORT=3001 npm start`

**API connection fails:**
- Check backend is running on port 3001
- Verify `REACT_APP_API_URL` in `frontend/.env`
- Check browser console for CORS errors
- Ensure CORS is enabled in backend

**Build fails:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database Issues

**User doesn't exist:**
```bash
sudo -u postgres psql
CREATE USER raybeaver WITH PASSWORD 'infinity2024';
```

**Database doesn't exist:**
```bash
sudo -u postgres psql
CREATE DATABASE infinity_bottle OWNER raybeaver;
```

**Permission denied:**
```sql
GRANT ALL PRIVILEGES ON DATABASE infinity_bottle TO raybeaver;
GRANT ALL PRIVILEGES ON TABLE bottles TO raybeaver;
GRANT USAGE, SELECT ON SEQUENCE bottles_id_seq TO raybeaver;
```

---

## Deployment

### Production Considerations

**Security:**
- Change default database password
- Use environment-specific `.env` files
- Enable HTTPS
- Implement rate limiting
- Add authentication if needed
- Sanitize all user inputs
- Keep dependencies updated

**Performance:**
- Use connection pooling (already configured)
- Add caching layer (Redis)
- Implement pagination for large datasets
- Optimize database queries
- Minify and bundle frontend assets

**Database:**
- Set up regular backups
- Use managed PostgreSQL service
- Implement migration system
- Monitor performance
- Set up replication

**Hosting Options:**

Backend:
- Heroku
- AWS (EC2, Elastic Beanstalk)
- DigitalOcean
- Railway

Frontend:
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages (with backend proxy)

Database:
- AWS RDS
- Heroku Postgres
- DigitalOcean Managed Databases
- ElephantSQL

---

## Future Development

### Planned Features

1. **AI Label Scanning**
   - Integrate OCR service (Google Vision, AWS Rekognition)
   - Parse label information automatically
   - Confidence scoring

2. **Data Export**
   - CSV export
   - PDF reports
   - JSON backup/restore

3. **Enhanced Statistics**
   - Flavor profile visualization
   - Historical charts
   - Blend evolution timeline

4. **User Authentication**
   - User accounts
   - Multiple infinity bottles per user
   - Social features

5. **Mobile App**
   - React Native version
   - Native camera integration
   - Offline support

---

## Code Reference

### Key Files

| File | Purpose | Lines of Code |
|------|---------|---------------|
| `backend/server.js` | Express API server | ~190 |
| `frontend/src/App.js` | Main React component | ~530 |
| `frontend/src/App.css` | Application styles | ~400 |
| `database-setup.sql` | Database schema | ~50 |

### Important Code Sections

**Database Connection (backend/server.js:10-16):**
```javascript
const pool = new Pool({
    user: process.env.DB_USER || 'raybeaver',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'infinity_bottle',
    password: process.env.DB_PASSWORD || 'infinity2024',
    port: process.env.DB_PORT || 5432,
});
```

**Blend Calculation (frontend/src/App.js:107-111):**
```javascript
const totalVolume = bottles.reduce((sum, b) => sum + parseFloat(b.volume || 0), 0);
const blendData = bottles.map(b => ({
  ...b,
  percentage: totalVolume > 0 ? (parseFloat(b.volume) / totalVolume) * 100 : 0
}));
```

**Bottle Visualization (frontend/src/App.js:219-228):**
```javascript
{totalVolume > 0 && (
  <rect
    x="42"
    y={380 - (totalVolume / 750 * 298)}
    width="116"
    height={totalVolume / 750 * 298}
    rx="8"
    className="bottle-liquid"
  />
)}
```

---

## Contributing Guidelines

1. **Code Quality**
   - Follow existing code style
   - Add comments for complex logic
   - Use meaningful variable names
   - Handle errors gracefully

2. **Git Workflow**
   - Create feature branches
   - Write descriptive commit messages
   - Test before committing
   - Keep commits focused

3. **Documentation**
   - Update relevant docs with changes
   - Add JSDoc comments for functions
   - Document API changes
   - Update README if needed

---

## Resources

- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js pg Library](https://node-postgres.com/)
- [Create React App](https://create-react-app.dev/)

---

**Happy Coding! 🥃💻**
