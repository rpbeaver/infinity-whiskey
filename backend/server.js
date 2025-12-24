const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// PostgreSQL connection pool
const pool = new Pool({
    user: process.env.DB_USER || 'raybeaver',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'infinity_bottle',
    password: process.env.DB_PASSWORD || 'infinity2024',
    port: process.env.DB_PORT || 5432,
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

// Get dropdown options for distilleries
app.get('/api/options/distilleries', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT name FROM distilleries ORDER BY name ASC'
        );
        res.json(result.rows.map(row => row.name));
    } catch (err) {
        console.error('Error fetching distilleries:', err);
        res.status(500).json({ error: 'Failed to fetch distilleries' });
    }
});

// Get dropdown options for proof values
app.get('/api/options/proof', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT value FROM proof_options ORDER BY CASE WHEN value = \'Other\' THEN 1 ELSE 0 END, CAST(NULLIF(value, \'Other\') AS DECIMAL) ASC'
        );
        res.json(result.rows.map(row => row.value));
    } catch (err) {
        console.error('Error fetching proof options:', err);
        res.status(500).json({ error: 'Failed to fetch proof options' });
    }
});

// Get dropdown options for age statements
app.get('/api/options/age', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT value FROM age_options ORDER BY CASE WHEN value = \'Other\' THEN 1 WHEN value = \'NAS\' THEN 0 ELSE 2 END, value ASC'
        );
        res.json(result.rows.map(row => row.value));
    } catch (err) {
        console.error('Error fetching age options:', err);
        res.status(500).json({ error: 'Failed to fetch age options' });
    }
});

// Add new distillery option
app.post('/api/options/distilleries', async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Distillery name is required' });
        }

        const result = await pool.query(
            'INSERT INTO distilleries (name) VALUES ($1) ON CONFLICT (name) DO NOTHING RETURNING *',
            [name.trim()]
        );

        if (result.rows.length === 0) {
            return res.json({ message: 'Distillery already exists', exists: true });
        }

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding distillery:', err);
        res.status(500).json({ error: 'Failed to add distillery' });
    }
});

// Add new proof option
app.post('/api/options/proof', async (req, res) => {
    try {
        const { value } = req.body;
        if (!value || value.trim() === '') {
            return res.status(400).json({ error: 'Proof value is required' });
        }

        const result = await pool.query(
            'INSERT INTO proof_options (value) VALUES ($1) ON CONFLICT (value) DO NOTHING RETURNING *',
            [value.trim()]
        );

        if (result.rows.length === 0) {
            return res.json({ message: 'Proof value already exists', exists: true });
        }

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding proof option:', err);
        res.status(500).json({ error: 'Failed to add proof option' });
    }
});

// Add new age option
app.post('/api/options/age', async (req, res) => {
    try {
        const { value } = req.body;
        if (!value || value.trim() === '') {
            return res.status(400).json({ error: 'Age value is required' });
        }

        const result = await pool.query(
            'INSERT INTO age_options (value) VALUES ($1) ON CONFLICT (value) DO NOTHING RETURNING *',
            [value.trim()]
        );

        if (result.rows.length === 0) {
            return res.json({ message: 'Age value already exists', exists: true });
        }

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding age option:', err);
        res.status(500).json({ error: 'Failed to add age option' });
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
