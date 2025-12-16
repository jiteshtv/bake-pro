#!/usr/bin/env node

/**
 * Database initialization script
 * Run this to set up the database schema
 * 
 * Usage: node server/scripts/init-db.js
 */

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,

  // Supabase requires SSL
  ssl: {
    rejectUnauthorized: false,
  },

  // 🔥 REQUIRED for Render
  family: 4,
});

module.exports = pool;


//const pool = new Pool({
//  host: process.env.DB_HOST,
//  port: process.env.DB_PORT || 5432,
//  database: process.env.DB_NAME || 'postgres',
//  user: process.env.DB_USER,
//  password: process.env.DB_PASSWORD,
//  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
//  family: 4, // 🔥 FORCE IPv4 (this fixes ENETUNREACH)
//});

async function initDatabase() {
  try {
    console.log('Connecting to database...');
    
    // Read schema file
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Running schema...');
    await pool.query(schema);
    
    console.log('✅ Database initialized successfully!');
    console.log('✅ Tables created: users, ingredients, recipes, recipe_ingredients');
    console.log('✅ Sample ingredients inserted');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    process.exit(1);
  }
}

initDatabase();


