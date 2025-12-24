# Infinity Bottle - Full Stack Application
## PostgreSQL + Express + React

Complete setup guide for the Infinity Bottle bourbon tracking application with PostgreSQL database.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager

---

## 🗄️ Part 1: Database Setup

### Step 1: Install PostgreSQL
Download and install PostgreSQL for your operating system from the official website.

### Step 2: Create Database

Open PostgreSQL command line (psql) or use a GUI tool like pgAdmin:

```bash
# Connect to PostgreSQL
psql -U postgres

# Or on Mac/Linux:
sudo -u postgres psql
```

Then run these commands:

```sql
-- Create the database
CREATE DATABASE infinity_bottle;

-- Connect to the database
\c infinity_bottle;

-- Create bottles table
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

-- Create indexes for better performance
CREATE INDEX idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX idx_bottles_name ON bottles(name);

-- Optional: Insert sample data
INSERT INTO bottles (name, distillery, proof, age, volume, notes) VALUES
('Buffalo Trace', 'Buffalo Trace Distillery', '90', '8 years', 60.0, 'Smooth and balanced'),
('Maker''s Mark', 'Maker''s Mark Distillery', '90', 'NAS', 45.0, 'Sweet with vanilla notes'),
('Woodford Reserve', 'Woodford Reserve Distillery', '90.4', 'NAS', 50.0, 'Rich and full-bodied');
```

### Step 3: Verify Database

```sql
-- Check that the table was created
\dt

-- View the bottles table structure
\d bottles

-- See all bottles
SELECT * FROM bottles;
```

---

## 🖥️ Part 2: Backend Setup (Express API)

### Step 1: Create Backend Directory

```bash
mkdir infinity-bottle-backend
cd infinity-bottle-backend
npm init -y
```

### Step 2: Install Dependencies

```bash
npm install express pg cors dotenv
npm install --save-dev nodemon
```

### Step 3: Create Environment File

Create a file named `.env` in the backend directory:

```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/infinity_bottle
PORT=3001
```

Replace `your_password` with your PostgreSQL password.

### Step 4: Create Server File

Create `server.js` and paste the backend code from `infinity-bottle-fullstack-part1.js`

### Step 5: Update package.json

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Step 6: Start the Backend Server

```bash
npm run dev
```

You should see:
```
Server running on http://localhost:3001
Successfully connected to PostgreSQL database
```

### Step 7: Test the API

Open your browser or use curl:

```bash
# Get all bottles
curl http://localhost:3001/api/bottles

# Get statistics
curl http://localhost:3001/api/stats

# Health check
curl http://localhost:3001/api/health
```

---

## ⚛️ Part 3: Frontend Setup (React)

### Step 1: Create React App

```bash
# In a different directory/terminal
npx create-react-app infinity-bottle-frontend
cd infinity-bottle-frontend
```

### Step 2: Install Dependencies

```bash
npm install axios
```

### Step 3: Add Environment Variable

Create `.env` file in the React app root:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

### Step 4: Replace App Files

1. Replace `src/App.js` with the code from `infinity-bottle-react-frontend.jsx`
2. Replace `src/App.css` with the code from `infinity-bottle-app.css`

### Step 5: Start the Frontend

```bash
npm start
```

The app should open at `http://localhost:3000`

---

## 🚀 Full Application Structure

```
infinity-bottle-project/
│
├── backend/                    # Express API Server
│   ├── server.js              # Main server file
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── node_modules/
│
├── frontend/                   # React Application
│   ├── public/
│   ├── src/
│   │   ├── App.js            # Main React component
│   │   ├── App.css           # Styles
│   │   └── index.js
│   ├── .env                   # Frontend environment variables
│   ├── package.json
│   └── node_modules/
│
└── database/
    └── schema.sql             # Database schema
```

---

## 🔌 API Endpoints

### Bottles

- **GET** `/api/bottles` - Get all bottles
- **GET** `/api/bottles/:id` - Get single bottle
- **POST** `/api/bottles` - Create new bottle
- **PUT** `/api/bottles/:id` - Update bottle
- **DELETE** `/api/bottles/:id` - Delete bottle

### Statistics

- **GET** `/api/stats` - Get aggregate statistics

### Health

- **GET** `/api/health` - Check server status

---

## 📊 API Request Examples

### Create Bottle (POST)

```bash
curl -X POST http://localhost:3001/api/bottles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Eagle Rare",
    "distillery": "Buffalo Trace Distillery",
    "proof": "90",
    "age": "10 years",
    "volume": 75,
    "notes": "Rich and complex"
  }'
```

### Update Bottle (PUT)

```bash
curl -X PUT http://localhost:3001/api/bottles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Eagle Rare 10 Year",
    "distillery": "Buffalo Trace Distillery",
    "proof": "90",
    "age": "10 years",
    "volume": 50,
    "notes": "Updated notes"
  }'
```

### Delete Bottle (DELETE)

```bash
curl -X DELETE http://localhost:3001/api/bottles/1
```

---

## 🔒 Production Considerations

### Security

1. **Environment Variables**: Never commit `.env` files
2. **CORS**: Configure CORS properly for production
3. **SQL Injection**: Using parameterized queries (already implemented)
4. **Rate Limiting**: Add rate limiting middleware
5. **Authentication**: Add user authentication if needed

### Database

1. **Connection Pooling**: Already configured with `pg` Pool
2. **Indexes**: Created for common queries
3. **Backups**: Set up regular database backups
4. **Migrations**: Consider using a migration tool like `node-pg-migrate`

### Deployment

1. **Backend**: Deploy to Heroku, AWS, or DigitalOcean
2. **Frontend**: Deploy to Netlify, Vercel, or AWS S3
3. **Database**: Use managed PostgreSQL (AWS RDS, Heroku Postgres, etc.)

---

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
sudo service postgresql status

# Restart PostgreSQL
sudo service postgresql restart
```

### Port Already in Use

```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>
```

### CORS Errors

Make sure your backend has CORS enabled:
```javascript
app.use(cors());
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Additional Features to Add

- User authentication (JWT)
- Image upload for bottle labels
- Export data to CSV/PDF
- Sharing bottle collections
- Mobile app version (React Native)
- Tasting notes with ratings
- Bourbon recommendations based on collection

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure PostgreSQL is running
4. Check console for error messages

---

## 📄 License

This project is open source and available for personal use.

---

**Happy Bourbon Tracking! 🥃**
