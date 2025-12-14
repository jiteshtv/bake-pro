#!/usr/bin/env node

/**
 * Test database connection
 * Run this to verify database connectivity
 * 
 * Usage: node server/scripts/test-db.js
 */

require('dotenv').config();
const pool = require('../config/database');

async function testConnection() {
  console.log('Testing database connection...');
  console.log('');
  
  try {
    // Test basic connection
    console.log('1. Testing basic connection...');
    const result = await pool.query('SELECT NOW()');
    console.log('   ✅ Database connected successfully');
    console.log('   Current time:', result.rows[0].now);
    console.log('');
    
    // Test users table exists
    console.log('2. Checking if users table exists...');
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('   ✅ Users table exists');
    } else {
      console.log('   ❌ Users table does NOT exist');
      console.log('   💡 Run: npm run init-db');
      process.exit(1);
    }
    console.log('');
    
    // Test other tables
    const tables = ['ingredients', 'recipes', 'recipe_ingredients'];
    for (const table of tables) {
      const check = await pool.query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_name = $1
        );
      `, [table]);
      
      if (check.rows[0].exists) {
        console.log(`   ✅ ${table} table exists`);
      } else {
        console.log(`   ❌ ${table} table does NOT exist`);
      }
    }
    console.log('');
    
    // Test inserting a user (then delete it)
    console.log('3. Testing user insertion...');
    const testUser = await pool.query(`
      INSERT INTO users (username, email, password) 
      VALUES ($1, $2, $3) 
      RETURNING id, username, email
    `, ['test_user_' + Date.now(), 'test@example.com', 'test_password']);
    
    console.log('   ✅ User insertion works');
    console.log('   Test user created:', testUser.rows[0]);
    
    // Delete test user
    await pool.query('DELETE FROM users WHERE id = $1', [testUser.rows[0].id]);
    console.log('   ✅ Test user deleted');
    console.log('');
    
    console.log('========================================');
    console.log('✅ All database tests passed!');
    console.log('========================================');
    console.log('');
    console.log('Database is ready for use.');
    console.log('You can now try registering a user.');
    
    process.exit(0);
  } catch (error) {
    console.error('');
    console.error('========================================');
    console.error('❌ Database connection failed!');
    console.error('========================================');
    console.error('');
    console.error('Error:', error.message);
    console.error('');
    console.error('Common issues:');
    console.error('1. Check server/.env file exists');
    console.error('2. Verify database credentials are correct');
    console.error('3. Check database is running (Supabase project is active)');
    console.error('4. Verify SSL is enabled (DB_SSL=true for Supabase)');
    console.error('5. Check network connection');
    console.error('');
    process.exit(1);
  }
}

testConnection();


