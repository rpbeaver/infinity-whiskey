-- Add more popular bourbon distilleries

INSERT INTO distilleries (name) VALUES
-- Major Bourbon Brands
('Evan Williams Distillery'),
('Larceny Distillery'),
('1792 Distillery'),
('Basil Hayden''s Distillery'),
('Booker''s Distillery'),
('Old Grand-Dad Distillery'),
('Russell''s Reserve Distillery'),
('Jefferson''s Distillery'),
('Michter''s Distillery'),
('Weller Distillery'),
('Blanton''s Distillery'),
('Eagle Rare Distillery'),

-- Kentucky Distilleries
('Town Branch Distillery'),
('Willett Distillery'),
('Yellowstone Distillery'),
('Smooth Ambler Distillery'),
('New Riff Distillery'),
('Wilderness Trail Distillery'),
('Castle & Key Distillery'),
('Rabbit Hole Distillery'),

-- Premium/Craft Distilleries
('Widow Jane Distillery'),
('High West Distillery'),
('Redemption Whiskey'),
('Templeton Rye Distillery'),
('Kings County Distillery'),
('FEW Spirits'),
('Westland Distillery'),
('Balcones Distillery'),

-- Tennessee Whiskey (often considered alongside bourbon)
('Jack Daniel''s Distillery'),
('George Dickel Distillery'),
('Uncle Nearest Distillery'),
('Cascade Hollow Distillery'),

-- Other Notable Producers
('Early Times Distillery'),
('I.W. Harper Distillery'),
('Old Crow Distillery'),
('Very Old Barton Distillery'),
('Rebel Yell Distillery'),
('Fighting Cock Distillery'),
('Ancient Age Distillery'),
('Kentucky Gentleman Distillery')

ON CONFLICT (name) DO NOTHING;

-- Show updated count
SELECT COUNT(*) as total_distilleries FROM distilleries;

-- Show all distilleries alphabetically
SELECT name FROM distilleries ORDER BY name ASC;
