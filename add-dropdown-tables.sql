-- ============================================
-- Add Dropdown Options Tables
-- ============================================

-- Create distilleries table
CREATE TABLE IF NOT EXISTS distilleries (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create proof_options table
CREATE TABLE IF NOT EXISTS proof_options (
    id SERIAL PRIMARY KEY,
    value VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create age_options table
CREATE TABLE IF NOT EXISTS age_options (
    id SERIAL PRIMARY KEY,
    value VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert common distilleries
INSERT INTO distilleries (name) VALUES
('Buffalo Trace Distillery'),
('Maker''s Mark Distillery'),
('Woodford Reserve Distillery'),
('Jim Beam Distillery'),
('Wild Turkey Distillery'),
('Four Roses Distillery'),
('Heaven Hill Distillery'),
('Barton 1792 Distillery'),
('Old Forester Distillery'),
('Elijah Craig Distillery'),
('Knob Creek Distillery'),
('Bulleit Distillery'),
('Angel''s Envy Distillery'),
('Pappy Van Winkle Distillery'),
('Other')
ON CONFLICT (name) DO NOTHING;

-- Insert common proof values
INSERT INTO proof_options (value) VALUES
('80'),
('86'),
('90'),
('92'),
('94'),
('95'),
('100'),
('101'),
('107'),
('110'),
('115'),
('120'),
('125'),
('Other')
ON CONFLICT (value) DO NOTHING;

-- Insert common age statements
INSERT INTO age_options (value) VALUES
('NAS'),
('4 years'),
('6 years'),
('7 years'),
('8 years'),
('10 years'),
('12 years'),
('15 years'),
('18 years'),
('20 years'),
('23 years'),
('Other')
ON CONFLICT (value) DO NOTHING;

-- Grant permissions to raybeaver user
GRANT ALL PRIVILEGES ON TABLE distilleries TO raybeaver;
GRANT ALL PRIVILEGES ON TABLE proof_options TO raybeaver;
GRANT ALL PRIVILEGES ON TABLE age_options TO raybeaver;
GRANT USAGE, SELECT ON SEQUENCE distilleries_id_seq TO raybeaver;
GRANT USAGE, SELECT ON SEQUENCE proof_options_id_seq TO raybeaver;
GRANT USAGE, SELECT ON SEQUENCE age_options_id_seq TO raybeaver;

-- Verify data
SELECT 'Distilleries' as table_name, COUNT(*) as count FROM distilleries
UNION ALL
SELECT 'Proof Options', COUNT(*) FROM proof_options
UNION ALL
SELECT 'Age Options', COUNT(*) FROM age_options;
