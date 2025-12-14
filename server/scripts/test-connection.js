#!/usr/bin/env node

/**
 * Simple database connection test
 * Tests connection with current .env settings
 * 
 * Usage: node server/scripts/test-connection.js
 */

require('dotenv').config();
const { Pool } = require('pg');

console.log('Testing database connection...');
console.log('');

// Show configuration (hide password)
console.log('Configuration:');
console.log(`  Host: ${process.env.DB_HOST || 'from DATABASE_URL'}`);
console.log(`  Port: ${process.env.DB_PORT || 'from DATABASE_URL'}`);
console.log(`  Database: ${process.env.DB_NAME || 'from DATABASE_URL'}`);
console.log(`  User: ${process.env.DB_USER || 'from DATABASE_URL'}`);
console.log(`  SSL: ${process.env.DB_SSL || 'from DATABASE_URL'}`);
console.log('');

// Create pool configuration
let poolConfig;

if (process.env.DATABASE_URL) {
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL.includes('supabase') 
      ? { rejectUnauthorized: false } 
      : false,
    connectionTimeoutMillis: 10000,
  };
  console.log('Using DATABASE_URL connection string');
} else {
  poolConfig = {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'postgres',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === 'true' || process.env.DB_SSL === '1'
      ? { rejectUnauthorized: false, require: true }
      : false,
    connectionTimeoutMillis: 10000,
  };
  console.log('Using individual connection parameters');
}

console.log('');

const pool = new Pool(poolConfig);

async function testConnection() {
  let client;
  try {
    console.log('Attempting to connect...');
    console.log('(This may take up to 10 seconds)');
    console.log('');
    
    client = await pool.connect();
    console.log('✅ Connection established!');
    console.log('');
    
    // Test query
    console.log('Testing query...');
    const result = await client.query('SELECT NOW() as current_time, version() as pg_version');
    console.log('✅ Query successful!');
    console.log('');
    console.log('Database Info:');
    console.log(`  Current Time: ${result.rows[0].current_time}`);
    console.log(`  PostgreSQL: ${result.rows[0].pg_version.split(' ')[0]} ${result.rows[0].pg_version.split(' ')[1]}`);
    console.log('');
    
    // Check if users table exists
    console.log('Checking for users table...');
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Users table exists');
      
      // Count users
      const userCount = await client.query('SELECT COUNT(*) as count FROM users');
      console.log(`   Total users: ${userCount.rows[0].count}`);
    } else {
      console.log('❌ Users table does NOT exist');
      console.log('   Run: npm run init-db');
    }
    
    console.log('');
    console.log('========================================');
    console.log('✅ Database connection test PASSED!');
    console.log('========================================');
    console.log('');
    console.log('Your database is configured correctly.');
    console.log('You can now try registering a user.');
    
    client.release();
    await pool.end();
    process.exit(0);
    
  } catch (error) {
    console.error('');
    console.error('========================================');
    console.error('❌ Database connection test FAILED!');
    console.error('========================================');
    console.error('');
    console.error('Error:', error.message);
    console.error('');
    
    if (error.code === 'ETIMEDOUT' || error.code === 'ECONNREFUSED') {
      console.error('This is a connection timeout or refusal error.');
      console.error('');
      console.error('Possible causes:');
      console.error('1. Wrong database host or port');
      console.error('2. Database server is not running (Supabase project paused?)');
      console.error('3. Network/firewall blocking connection');
      console.error('4. SSL not enabled (set DB_SSL=true for Supabase)');
      console.error('5. Wrong credentials');
      console.error('');
      console.error('Solutions:');
      console.error('1. Verify database host in .env file');
      console.error('2. Check Supabase project is active');
      console.error('3. Verify DB_SSL=true for Supabase');
      console.error('4. Double-check database credentials');
      console.error('5. Check firewall/antivirus settings');
    } else if (error.code === '28P01') {
      console.error('Authentication failed.');
      console.error('Check your database username and password in .env file');
    } else if (error.code === '3D000') {
      console.error('Database does not exist.');
      console.error('Check your database name in .env file');
    } else if (error.code === 'ENOTFOUND') {
      console.error('Host not found.');
      console.error('Check your database host in .env file');
    } else {
      console.error('Error code:', error.code);
      console.error('Error details:', error);
    }
    
    console.error('');
    console.error('Check your server/.env file and verify:');
    console.error('- DB_HOST is correct');
    console.error('- DB_PASSWORD is correct');
    console.error('- DB_SSL=true (for Supabase)');
    console.error('- Database is running (Supabase project is active)');
    
    if (client) {
      client.release();
    }
    await pool.end();
    process.exit(1);
  }
}

testConnection();


