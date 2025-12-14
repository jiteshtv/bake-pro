-- Initialize database with sample data (optional)
-- Run this after schema.sql if you want sample data

-- Insert sample ingredients if they don't exist
INSERT INTO ingredients (name, category) VALUES
('All-Purpose Flour', 'Dry'),
('Sugar', 'Dry'),
('Butter', 'Dairy'),
('Eggs', 'Dairy'),
('Vanilla Extract', 'Flavoring'),
('Baking Powder', 'Leavening'),
('Baking Soda', 'Leavening'),
('Salt', 'Seasoning'),
('Milk', 'Dairy'),
('Heavy Cream', 'Dairy'),
('Chocolate Chips', 'Add-ins'),
('Cocoa Powder', 'Dry'),
('Brown Sugar', 'Dry'),
('Powdered Sugar', 'Dry'),
('Yeast', 'Leavening')
ON CONFLICT (name) DO NOTHING;

-- Note: Recipes and users will be created by the application


