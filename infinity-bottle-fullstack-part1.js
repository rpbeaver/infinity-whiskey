// ============================================
// INFINITY BOTTLE - FULL STACK APPLICATION
// Backend: Node.js + Express + PostgreSQL
// Frontend: React
// ============================================

// ============================================
// PART 1: DATABASE SETUP (SQL)
// Save this as: database/schema.sql
// ============================================

/*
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

-- Create index for faster queries
CREATE INDEX idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX idx_bottles_name ON bottles(name);

-- Sample data (optional)
INSERT INTO bottles (name, distillery, proof, age, volume, notes) VALUES
('Buffalo Trace', 'Buffalo Trace Distillery', '90', '8 years', 60.0, 'Smooth and balanced'),
('Maker''s Mark', 'Maker''s Mark Distillery', '90', 'NAS', 45.0, 'Sweet with vanilla notes'),
('Woodford Reserve', 'Woodford Reserve Distillery', '90.4', 'NAS', 50.0, 'Rich and full-bodied');
*/

// ============================================
// PART 2: BACKEND API (Node.js + Express)
// Save this as: server/server.js
// ============================================

/*
First, initialize the project and install dependencies:

npm init -y
npm install express pg cors dotenv
npm install --save-dev nodemon

Create .env file with:
DATABASE_URL=postgresql://username:password@localhost:5432/infinity_bottle
PORT=3001
*/

const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// PostgreSQL connection pool
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // For local development:
    // user: 'your_username',
    // host: 'localhost',
    // database: 'infinity_bottle',
    // password: 'your_password',
    // port: 5432,
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error connecting to the database:', err.stack);
    } else {
        console.log('Successfully connected to PostgreSQL database');
        release();
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// API ROUTES
// ============================================

// Get all bottles
app.get('/api/bottles', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM bottles ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching bottles:', err);
        res.status(500).json({ error: 'Failed to fetch bottles' });
    }
});

// Get single bottle by ID
app.get('/api/bottles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM bottles WHERE id = $1',
            [id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Bottle not found' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error fetching bottle:', err);
        res.status(500).json({ error: 'Failed to fetch bottle' });
    }
});

// Create new bottle
app.post('/api/bottles', async (req, res) => {
    try {
        const { name, distillery, proof, age, volume, notes } = req.body;
        
        // Validation
        if (!name || !volume) {
            return res.status(400).json({ 
                error: 'Name and volume are required' 
            });
        }
        
        const result = await pool.query(
            `INSERT INTO bottles (name, distillery, proof, age, volume, notes) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [name, distillery, proof, age, parseFloat(volume), notes]
        );
        
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error creating bottle:', err);
        res.status(500).json({ error: 'Failed to create bottle' });
    }
});

// Update bottle
app.put('/api/bottles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, distillery, proof, age, volume, notes } = req.body;
        
        const result = await pool.query(
            `UPDATE bottles 
             SET name = $1, distillery = $2, proof = $3, age = $4, 
                 volume = $5, notes = $6 
             WHERE id = $7 
             RETURNING *`,
            [name, distillery, proof, age, parseFloat(volume), notes, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Bottle not found' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error updating bottle:', err);
        res.status(500).json({ error: 'Failed to update bottle' });
    }
});

// Delete bottle
app.delete('/api/bottles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const result = await pool.query(
            'DELETE FROM bottles WHERE id = $1 RETURNING *',
            [id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Bottle not found' });
        }
        
        res.json({ message: 'Bottle deleted successfully', bottle: result.rows[0] });
    } catch (err) {
        console.error('Error deleting bottle:', err);
        res.status(500).json({ error: 'Failed to delete bottle' });
    }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
    try {
        const stats = await pool.query(`
            SELECT 
                COUNT(*) as total_bottles,
                COALESCE(SUM(volume), 0) as total_volume,
                COALESCE(AVG(CAST(proof AS FLOAT)), 0) as avg_proof,
                COUNT(DISTINCT distillery) as unique_distilleries
            FROM bottles
            WHERE proof ~ '^[0-9.]+$'
        `);
        
        res.json(stats.rows[0]);
    } catch (err) {
        console.error('Error fetching stats:', err);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    pool.end(() => {
        console.log('Database pool closed');
    });
});

// ============================================
// PART 3: FRONTEND (React with API Integration)
// Save this as: client/src/App.jsx
// ============================================

/*
Create React app:
npx create-react-app client
cd client
npm install axios

Then replace src/App.js with the code below
*/

