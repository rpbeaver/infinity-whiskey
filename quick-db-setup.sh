#!/bin/bash

echo "🔧 Quick Database Setup for Infinity Bottle"
echo "==========================================="
echo ""

# Create PostgreSQL user and database
echo "Creating PostgreSQL user 'raybeaver' and database 'infinity_bottle'..."
sudo -u postgres psql << EOF
-- Create user (if doesn't exist)
DO \$\$
BEGIN
   IF NOT EXISTS (SELECT FROM pg_user WHERE usename = 'raybeaver') THEN
      CREATE USER raybeaver WITH PASSWORD 'infinity2024';
   END IF;
END
\$\$;

-- Create database (if doesn't exist)
SELECT 'CREATE DATABASE infinity_bottle OWNER raybeaver'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'infinity_bottle')\gexec

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE infinity_bottle TO raybeaver;
EOF

echo ""
echo "Creating tables and sample data..."
sudo -u postgres psql -d infinity_bottle << EOF
-- Create bottles table
CREATE TABLE IF NOT EXISTS bottles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    distillery VARCHAR(255),
    proof VARCHAR(50),
    age VARCHAR(100),
    volume DECIMAL(10, 2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Grant table permissions
GRANT ALL PRIVILEGES ON TABLE bottles TO raybeaver;
GRANT USAGE, SELECT ON SEQUENCE bottles_id_seq TO raybeaver;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bottles_name ON bottles(name);

-- Insert sample data
INSERT INTO bottles (name, distillery, proof, age, volume, notes)
SELECT * FROM (VALUES
    ('Buffalo Trace', 'Buffalo Trace Distillery', '90', '8 years', 60.0, 'Smooth and balanced'),
    ('Maker''s Mark', 'Maker''s Mark Distillery', '90', 'NAS', 45.0, 'Sweet with vanilla notes'),
    ('Woodford Reserve', 'Woodford Reserve Distillery', '90.4', 'NAS', 50.0, 'Rich and full-bodied')
) AS v(name, distillery, proof, age, volume, notes)
WHERE NOT EXISTS (SELECT 1 FROM bottles LIMIT 1);

-- Show results
SELECT COUNT(*) as total_bottles FROM bottles;
EOF

echo ""
echo "✅ Database setup complete!"
echo ""
echo "Connection details:"
echo "  User: raybeaver"
echo "  Password: infinity2024"
echo "  Database: infinity_bottle"
echo ""
echo "This password is also saved in backend/.env"
