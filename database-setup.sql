-- ============================================
-- INFINITY BOTTLE DATABASE SETUP
-- ============================================

-- Create the database (run this first as postgres user)
-- This line should be run separately before the rest
-- CREATE DATABASE infinity_bottle;

-- Connect to infinity_bottle database before running the rest
-- \c infinity_bottle;

-- ============================================
-- Create bottles table
-- ============================================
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

-- ============================================
-- Create indexes for better performance
-- ============================================
CREATE INDEX IF NOT EXISTS idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bottles_name ON bottles(name);

-- ============================================
-- Insert sample data (optional)
-- ============================================
INSERT INTO bottles (name, distillery, proof, age, volume, notes) VALUES
('Buffalo Trace', 'Buffalo Trace Distillery', '90', '8 years', 60.0, 'Smooth and balanced'),
('Maker''s Mark', 'Maker''s Mark Distillery', '90', 'NAS', 45.0, 'Sweet with vanilla notes'),
('Woodford Reserve', 'Woodford Reserve Distillery', '90.4', 'NAS', 50.0, 'Rich and full-bodied');

-- ============================================
-- Verify setup
-- ============================================
SELECT COUNT(*) as total_bottles FROM bottles;
